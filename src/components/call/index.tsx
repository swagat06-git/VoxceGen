"use client";

import { FeedbackForm } from "@/components/call/feedbackForm";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { useResponses } from "@/contexts/responses.context";
import { WavMicRecorder } from "@/lib/audio-recorder";
import { isLightColor, testEmail } from "@/lib/utils";
import { FeedbackService } from "@/services/feedback.service";
import { InterviewerService } from "@/services/interviewers.service";
import { ResponseService } from "@/services/responses.service";
import type { Interview } from "@/types/interview";
import type { FeedbackData } from "@/types/response";
import axios from "axios";
import {
  AlarmClockIcon,
  ArrowUpRightSquareIcon,
  CheckCircleIcon,
  Mic,
  Send,
  Volume2,
  XCircleIcon,
} from "lucide-react";
import Image from "next/image";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { toast } from "sonner";
import MiniLoader from "../loaders/mini-loader/miniLoader";
import { Button } from "../ui/button";
import { Card, CardHeader, CardTitle } from "../ui/card";
import { TabSwitchWarning, useTabSwitchPrevention } from "./tabSwitchPrevention";

type InterviewProps = {
  interview: Interview;
};

type TranscriptEntry = {
  role: "agent" | "user";
  content: string;
};

type TurnPhase = "idle" | "speaking" | "listening" | "processing";

function Call({ interview }: InterviewProps) {
  const { createResponse } = useResponses();
  const [lastInterviewerResponse, setLastInterviewerResponse] = useState<string>("");
  const [lastUserResponse, setLastUserResponse] = useState<string>("");
  const [activeTurn, setActiveTurn] = useState<string>("");
  const [turnPhase, setTurnPhase] = useState<TurnPhase>("idle");
  const [micLevel, setMicLevel] = useState<number>(0);
  const [detectedLanguage, setDetectedLanguage] = useState<string>(
    interview.language_code || "indic-auto",
  );
  const [Loading, setLoading] = useState(false);
  const [isStarted, setIsStarted] = useState(false);
  const [isEnded, setIsEnded] = useState(false);
  const [isCalling, setIsCalling] = useState(false);
  const [email, setEmail] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [isValidEmail, setIsValidEmail] = useState<boolean>(false);
  const [isOldUser, setIsOldUser] = useState<boolean>(false);
  const [callId, setCallId] = useState<string>("");
  const { tabSwitchCount } = useTabSwitchPrevention();
  const [isFeedbackSubmitted, setIsFeedbackSubmitted] = useState(false);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [interviewerImg, setInterviewerImg] = useState("");
  const [interviewTimeDuration, setInterviewTimeDuration] = useState<string>("1");
  const [time, setTime] = useState(0);
  const [currentTimeDuration, setCurrentTimeDuration] = useState<string>("0");

  const lastUserResponseRef = useRef<HTMLDivElement | null>(null);
  const recorderRef = useRef<WavMicRecorder | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const historyRef = useRef<TranscriptEntry[]>([]);
  const callIdRef = useRef<string>("");
  const isEndedRef = useRef<boolean>(false);
  const timeSecondsRef = useRef<number>(0);

  useEffect(() => {
    callIdRef.current = callId;
  }, [callId]);

  useEffect(() => {
    isEndedRef.current = isEnded;
  }, [isEnded]);

  const stopMediaPlaybackAndRecorder = useCallback(() => {
    if (recorderRef.current) {
      recorderRef.current.stop();
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current = null;
    }
    setMicLevel(0);
  }, []);

  const beginListening = useCallback(async () => {
    if (isEndedRef.current) {
      return;
    }
    try {
      if (!recorderRef.current) {
        recorderRef.current = new WavMicRecorder();
      }
      setActiveTurn("user");
      setTurnPhase("listening");
      await recorderRef.current.start((level) => {
        setMicLevel(level);
      });
    } catch (error) {
      console.error("Microphone permission or start error:", error);
      toast.error("Please allow microphone access to continue the voice interview.");
      setTurnPhase("idle");
    }
  }, []);

  const playInterviewerSpeech = useCallback(
    async (text: string, langCode: string, endAfterSpeech = false) => {
      if (isEndedRef.current && !endAfterSpeech) {
        return;
      }
      setActiveTurn("agent");
      setTurnPhase("speaking");
      setLastInterviewerResponse(text);

      try {
        const res = await fetch("/api/gnani/tts", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            text,
            interviewerId: interview.interviewer_id ? Number(interview.interviewer_id) : undefined,
            languageCode: langCode,
          }),
        });

        if (!res.ok) {
          throw new Error(`TTS failed with status ${res.status}`);
        }

        const blob = await res.blob();
        const objectUrl = URL.createObjectURL(blob);
        const audio = new Audio(objectUrl);
        audioRef.current = audio;

        await new Promise<void>((resolve) => {
          audio.onended = () => {
            URL.revokeObjectURL(objectUrl);
            resolve();
          };
          audio.onerror = () => {
            URL.revokeObjectURL(objectUrl);
            resolve();
          };
          audio.play().catch(() => {
            URL.revokeObjectURL(objectUrl);
            resolve();
          });
        });
      } catch (error) {
        console.error("Gnani TTS playback failed:", error);
        toast.error("Audio playback unavailable; continuing with text.");
      }

      if (endAfterSpeech) {
        setIsCalling(false);
        setIsEnded(true);
        setTurnPhase("idle");
      } else if (!isEndedRef.current) {
        await beginListening();
      }
    },
    [beginListening, interview.interviewer_id],
  );

  const handleSubmitAnswer = async () => {
    if (turnPhase !== "listening" || !recorderRef.current) {
      return;
    }
    const wavChunks = recorderRef.current.stopChunks(25);
    setMicLevel(0);

    if (wavChunks.length === 0 || (wavChunks.length === 1 && wavChunks[0].size < 1000)) {
      toast.warning("No speech detected. Please speak and try again.");
      await beginListening();

      return;
    }

    setTurnPhase("processing");

    try {
      const transcriptParts: string[] = [];
      let langCode = detectedLanguage;

      for (const chunk of wavChunks) {
        const formData = new FormData();
        formData.append("audio_file", chunk, "answer.wav");
        formData.append("language_code", interview.language_code || "indic-auto");

        const sttRes = await fetch("/api/gnani/stt", {
          method: "POST",
          body: formData,
        });

        if (!sttRes.ok) {
          const errPayload = await sttRes.json().catch(() => ({}));
          throw new Error(errPayload?.error || "Speech transcription failed");
        }

        const sttData = await sttRes.json();
        const part = (sttData?.transcript || "").trim();
        if (part) {
          transcriptParts.push(part);
        }
        if (sttData?.detectedLanguageCode) {
          langCode = sttData.detectedLanguageCode;
        }
      }

      const userTranscript = transcriptParts.join(" ").trim();
      setDetectedLanguage(langCode);

      if (!userTranscript) {
        toast.warning("Could not hear clearly. Please try answering again.");
        await beginListening();

        return;
      }

      setLastUserResponse(userTranscript);

      const turnRes = await axios.post("/api/gnani/interview-turn", {
        callId: callIdRef.current,
        interviewId: interview.id,
        candidateName: name || "Candidate",
        history: historyRef.current,
        userMessage: userTranscript,
        detectedLanguageCode: langCode,
        duration: timeSecondsRef.current,
      });

      const { reply, shouldEnd, updatedHistory } = turnRes.data;
      historyRef.current = updatedHistory;

      await playInterviewerSpeech(reply, langCode, Boolean(shouldEnd));
    } catch (error) {
      console.error("Turn processing error:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Failed to process your response. Please try speaking again.",
      );
      if (!isEndedRef.current) {
        await beginListening();
      }
    }
  };

  const handleFeedbackSubmit = async (formData: Omit<FeedbackData, "interview_id">) => {
    try {
      const result = await FeedbackService.submitFeedback({
        ...formData,
        interview_id: interview.id,
      });

      if (result) {
        toast.success("Thank you for your feedback!");
        setIsFeedbackSubmitted(true);
        setIsDialogOpen(false);
      } else {
        toast.error("Failed to submit feedback. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting feedback:", error);
      toast.error("An error occurred. Please try again later.");
    }
  };

  // biome-ignore lint/correctness/useExhaustiveDependencies: scroll on update
  useEffect(() => {
    if (lastUserResponseRef.current) {
      const { current } = lastUserResponseRef;
      current.scrollTop = current.scrollHeight;
    }
  }, [lastUserResponse]);

  useEffect(() => {
    let intervalId: ReturnType<typeof setInterval> | undefined;
    if (isCalling && !isEnded) {
      intervalId = setInterval(() => {
        setTime((prev) => {
          const next = prev + 1;
          const secs = Math.floor(next / 100);
          timeSecondsRef.current = secs;
          setCurrentTimeDuration(String(secs));
          if (secs >= Number(interviewTimeDuration) * 60) {
            stopMediaPlaybackAndRecorder();
            setIsCalling(false);
            setIsEnded(true);
          }

          return next;
        });
      }, 10);
    }

    return () => {
      if (intervalId) {
        clearInterval(intervalId);
      }
    };
  }, [isCalling, isEnded, interviewTimeDuration, stopMediaPlaybackAndRecorder]);

  useEffect(() => {
    if (testEmail(email)) {
      setIsValidEmail(true);
    } else {
      setIsValidEmail(false);
    }
  }, [email]);

  useEffect(() => {
    return () => {
      stopMediaPlaybackAndRecorder();
    };
  }, [stopMediaPlaybackAndRecorder]);

  const onEndCallClick = async () => {
    if (isStarted) {
      setLoading(true);
      stopMediaPlaybackAndRecorder();
      if (callIdRef.current && historyRef.current.length > 0) {
        try {
          await axios.post("/api/gnani/interview-turn", {
            callId: callIdRef.current,
            interviewId: interview.id,
            candidateName: name || "Candidate",
            history: historyRef.current,
            detectedLanguageCode: detectedLanguage,
            finalizeOnly: true,
            duration: timeSecondsRef.current,
          });
        } catch (err) {
          console.error("Error finalizing transcript:", err);
        }
      }
      setIsCalling(false);
      setIsEnded(true);
      setTurnPhase("idle");
      setLoading(false);
    } else {
      setIsEnded(true);
    }
  };

  const startConversation = async () => {
    const data = {
      mins: interview?.time_duration,
      objective: interview?.objective,
      questions: interview?.questions.map((q) => q.question).join(", "),
      name: name || "not provided",
    };
    setLoading(true);

    try {
      const oldUserEmails: string[] = (await ResponseService.getAllEmails(interview.id)).map(
        (item: { email: string }) => item.email,
      );
      const OldUser =
        (!interview?.is_anonymous && oldUserEmails.includes(email)) ||
        (interview?.respondents &&
          interview.respondents.length > 0 &&
          !interview.respondents.includes(email));

      if (OldUser) {
        setIsOldUser(true);
        setLoading(false);

        return;
      }

      const registerRes = await axios.post("/api/register-call", {
        dynamic_data: data,
        interviewer_id: interview?.interviewer_id ? Number(interview.interviewer_id) : null,
        interview_id: interview.id,
      });

      const session = registerRes.data?.registerCallResponse;
      if (!session?.call_id) {
        toast.error("Failed to start Gnani voice session.");
        setLoading(false);

        return;
      }

      setCallId(session.call_id);
      callIdRef.current = session.call_id;

      await createResponse({
        interview_id: interview.id,
        call_id: session.call_id,
        email: email || null,
        name: name || "Anonymous",
      });

      const greeting = session.greeting as string;
      const langCode = (session.language_code as string) || interview.language_code || "en-IN";
      setDetectedLanguage(langCode);
      historyRef.current = [{ role: "agent", content: greeting }];

      setIsStarted(true);
      setIsCalling(true);
      setLoading(false);

      await playInterviewerSpeech(greeting, langCode, false);
    } catch (error) {
      console.error("Error starting Gnani interview:", error);
      toast.error("Could not start interview. Please check microphone & API config.");
      setLoading(false);
    }
  };

  useEffect(() => {
    if (interview?.time_duration) {
      setInterviewTimeDuration(interview?.time_duration);
    }
  }, [interview]);

  useEffect(() => {
    const fetchInterviewer = async () => {
      if (!interview.interviewer_id) {
        setInterviewerImg("/interviewers/Lisa.png");

        return;
      }
      const interviewer = await InterviewerService.getInterviewer(interview.interviewer_id);
      setInterviewerImg(interviewer?.image || "/interviewers/Lisa.png");
    };
    fetchInterviewer();
  }, [interview.interviewer_id]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: save end state once
  useEffect(() => {
    if (isEnded && callIdRef.current) {
      const updateInterview = async () => {
        await ResponseService.saveResponse(
          {
            is_ended: true,
            tab_switch_count: tabSwitchCount,
            duration: timeSecondsRef.current,
          },
          callIdRef.current,
        );
        // Trigger Gnani Evon post-interview scoring immediately in the background
        await axios.post("/api/get-call", { id: callIdRef.current }).catch(() => {});
      };

      updateInterview();
    }
  }, [isEnded]);

  const themeColor = interview.theme_color || "#635bff";

  return (
    <div className="flex justify-center items-center min-h-screen bg-[#f6f9fc]">
      {isStarted && !isEnded && <TabSwitchWarning />}
      <div className="bg-white rounded-md md:w-[80%] w-[90%]">
        <Card className="h-[88vh] rounded-lg border-2 border-b-4 border-r-4 border-black text-xl font-bold transition-all md:block dark:border-white flex flex-col justify-between">
          <div>
            <div className="m-4 h-[15px] rounded-lg border-[1px] border-black">
              <div
                className="bg-indigo-600 h-[15px] rounded-lg transition-all"
                style={{
                  backgroundColor: themeColor,
                  width: isEnded
                    ? "100%"
                    : `${Math.min(
                        100,
                        (Number(currentTimeDuration) / (Number(interviewTimeDuration) * 60)) * 100,
                      )}%`,
                }}
              />
            </div>
            <CardHeader className="items-center p-1">
              {!isEnded && (
                <CardTitle className="flex flex-row items-center text-lg md:text-xl font-bold mb-2">
                  {interview?.name}
                </CardTitle>
              )}
              {!isEnded && (
                <div className="flex mt-2 flex-row items-center gap-3">
                  <div className="flex flex-row items-center">
                    <AlarmClockIcon
                      className="text-indigo-600 h-[1rem] w-[1rem] mr-2 font-bold"
                      style={{ color: themeColor }}
                    />
                    <div className="text-sm font-normal">
                      Expected duration:{" "}
                      <span className="font-bold" style={{ color: themeColor }}>
                        {interviewTimeDuration} mins{" "}
                      </span>
                      or less
                    </div>
                  </div>
                  <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-indigo-50 text-indigo-700 border border-indigo-200">
                    Gnani Voice AI ({detectedLanguage})
                  </span>
                </div>
              )}
            </CardHeader>

            {!isStarted && !isEnded && !isOldUser && (
              <div className="w-[92%] sm:w-fit sm:min-w-[400px] max-w-[420px] mx-auto mt-2 border border-indigo-200 rounded-md p-2 m-2 bg-slate-50">
                <div>
                  {interview?.logo_url && (
                    <div className="p-1 flex justify-center">
                      <Image
                        src={interview?.logo_url}
                        alt="Logo"
                        className="h-10 w-auto"
                        width={100}
                        height={100}
                      />
                    </div>
                  )}
                  <div className="p-2 font-normal text-sm mb-4 whitespace-pre-line">
                    {interview?.description}
                    <p className="font-bold text-sm">
                      {"\n"}Ensure your volume is up and grant microphone access when prompted.
                      Additionally, please make sure you are in a quiet environment.
                      {"\n\n"}Note: Tab switching will be recorded.
                    </p>
                  </div>
                  {!interview?.is_anonymous && (
                    <div className="flex flex-col gap-2 justify-center">
                      <div className="flex justify-center">
                        <input
                          value={email}
                          className="h-fit mx-auto py-2 border-2 rounded-md w-[75%] self-center px-2 border-gray-400 text-sm font-normal"
                          placeholder="Enter your email address"
                          onChange={(e) => setEmail(e.target.value)}
                        />
                      </div>
                      <div className="flex justify-center">
                        <input
                          value={name}
                          className="h-fit mb-4 mx-auto py-2 border-2 rounded-md w-[75%] self-center px-2 border-gray-400 text-sm font-normal"
                          placeholder="Enter your first name"
                          onChange={(e) => setName(e.target.value)}
                        />
                      </div>
                    </div>
                  )}
                </div>
                <div className="w-[80%] flex flex-row mx-auto justify-center items-center align-middle">
                  <Button
                    className="min-w-20 h-10 rounded-lg flex flex-row justify-center mb-8"
                    style={{
                      backgroundColor: themeColor,
                      color: isLightColor(themeColor) ? "black" : "white",
                    }}
                    disabled={Loading || (!interview?.is_anonymous && (!isValidEmail || !name))}
                    onClick={startConversation}
                  >
                    {!Loading ? "Start Interview" : <MiniLoader />}
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        className="bg-white border ml-2 text-black min-w-15 h-10 rounded-lg flex flex-row justify-center mb-8"
                        style={{ borderColor: themeColor }}
                        disabled={Loading}
                      >
                        Exit
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          className="bg-indigo-600 hover:bg-indigo-800"
                          onClick={async () => {
                            await onEndCallClick();
                          }}
                        >
                          Continue
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            )}

            {isStarted && !isEnded && !isOldUser && (
              <div className="flex flex-col md:flex-row p-2 grow">
                <div className="border-b-2 md:border-b-0 md:border-r-2 border-grey w-full md:w-[50%] my-auto md:min-h-[70%] pb-4 md:pb-0">
                  <div className="flex flex-col justify-evenly">
                    <div className="text-[18px] md:text-[22px] w-[92%] md:w-[85%] mt-4 min-h-[140px] md:min-h-[220px] max-h-[240px] overflow-y-auto px-3 md:px-6 mx-auto font-medium">
                      {lastInterviewerResponse}
                    </div>
                    <div className="flex flex-col mx-auto justify-center items-center align-middle mt-4">
                      {interviewerImg && (
                        <Image
                          src={interviewerImg}
                          alt="Image of the interviewer"
                          width={120}
                          height={120}
                          className="object-cover object-center mx-auto my-auto rounded-full"
                          style={
                            activeTurn === "agent"
                              ? { border: `4px solid ${themeColor}` }
                              : undefined
                          }
                        />
                      )}
                      <div className="font-semibold mt-2 flex items-center gap-1.5">
                        {turnPhase === "speaking" && (
                          <Volume2 className="h-4 w-4 text-indigo-600 animate-pulse" />
                        )}
                        Interviewer
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col justify-evenly w-full md:w-[50%] pt-4 md:pt-0">
                  <div
                    ref={lastUserResponseRef}
                    className="text-[18px] md:text-[22px] w-[92%] md:w-[85%] mt-4 mx-auto h-[140px] md:h-[220px] px-3 md:px-6 overflow-y-auto font-normal text-gray-800"
                  >
                    {turnPhase === "listening" && !lastUserResponse ? (
                      <span className="text-gray-400 italic text-base">
                        Listening via Gnani Prisma... Speak your answer, then click &quot;Send
                        Answer&quot;.
                      </span>
                    ) : (
                      lastUserResponse
                    )}
                  </div>
                  <div className="flex flex-col mx-auto justify-center items-center align-middle mt-4">
                    <Image
                      src="/user-icon.png"
                      alt="Picture of the user"
                      width={120}
                      height={120}
                      className="object-cover object-center mx-auto my-auto rounded-full"
                      style={
                        activeTurn === "user" ? { border: `4px solid ${themeColor}` } : undefined
                      }
                    />
                    <div className="font-semibold mt-2 flex items-center gap-2">
                      {turnPhase === "listening" && (
                        <Mic className="h-4 w-4 text-emerald-600 animate-pulse" />
                      )}
                      You
                    </div>
                    {turnPhase === "listening" && (
                      <div className="w-36 h-2 bg-gray-200 rounded-full mt-2 overflow-hidden">
                        <div
                          className="h-full bg-emerald-500 transition-all duration-75"
                          style={{ width: `${Math.round(micLevel * 100)}%` }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {isStarted && !isEnded && !isOldUser && (
              <div className="flex flex-row items-center justify-center gap-4 p-2 mt-2">
                <Button
                  className="bg-indigo-600 hover:bg-indigo-700 text-white h-10 px-6 flex items-center gap-2"
                  style={{
                    backgroundColor: themeColor,
                    color: isLightColor(themeColor) ? "black" : "white",
                  }}
                  disabled={turnPhase !== "listening" || Loading}
                  onClick={handleSubmitAnswer}
                >
                  {turnPhase === "processing" ? (
                    <>
                      <MiniLoader /> Processing...
                    </>
                  ) : turnPhase === "speaking" ? (
                    "Interviewer Speaking..."
                  ) : (
                    <>
                      <Send className="h-4 w-4" /> Send Answer
                    </>
                  )}
                </Button>

                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      className="bg-white text-black border border-indigo-600 h-10 flex flex-row justify-center"
                      disabled={Loading}
                    >
                      End Interview{" "}
                      <XCircleIcon className="h-[1.5rem] ml-2 w-[1.5rem] text-red-500" />
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This action cannot be undone. This action will end the interview.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction
                        className="bg-indigo-600 hover:bg-indigo-800"
                        onClick={async () => {
                          await onEndCallClick();
                        }}
                      >
                        Continue
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            )}

            {isEnded && !isOldUser && (
              <div className="w-[90%] sm:w-fit sm:min-w-[400px] max-w-[400px] mx-auto mt-2 border border-indigo-200 rounded-md p-2 m-2 bg-slate-50 absolute -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">
                <div>
                  <div className="p-2 font-normal text-base mb-4 whitespace-pre-line">
                    <CheckCircleIcon className="h-[2rem] w-[2rem] mx-auto my-4 text-indigo-500" />
                    <p className="text-lg font-semibold text-center">
                      {isStarted
                        ? "Thank you for taking the time to participate in this interview"
                        : "Thank you very much for considering."}
                    </p>
                    <p className="text-center">
                      {"\n"}
                      You can close this tab now.
                    </p>
                  </div>

                  {!isFeedbackSubmitted && (
                    <AlertDialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                      <div className="w-full flex justify-center">
                        <AlertDialogTrigger asChild>
                          <Button
                            className="bg-indigo-600 text-white h-10 mt-4 mb-4"
                            onClick={() => setIsDialogOpen(true)}
                          >
                            Provide Feedback
                          </Button>
                        </AlertDialogTrigger>
                      </div>
                      <AlertDialogContent>
                        <FeedbackForm email={email} onSubmit={handleFeedbackSubmit} />
                      </AlertDialogContent>
                    </AlertDialog>
                  )}
                </div>
              </div>
            )}

            {isOldUser && (
              <div className="w-[90%] sm:w-fit sm:min-w-[400px] max-w-[400px] mx-auto mt-2 border border-indigo-200 rounded-md p-2 m-2 bg-slate-50 absolute -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">
                <div>
                  <div className="p-2 font-normal text-base mb-4 whitespace-pre-line">
                    <CheckCircleIcon className="h-[2rem] w-[2rem] mx-auto my-4 text-indigo-500" />
                    <p className="text-lg font-semibold text-center">
                      You have already responded in this interview or you are not eligible to
                      respond. Thank you!
                    </p>
                    <p className="text-center">
                      {"\n"}
                      You can close this tab now.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </Card>
        <a
          className="flex flex-row justify-center align-middle mt-3"
          href="https://www.gnani.ai/"
          target="_blank"
          rel="noreferrer"
        >
          <div className="text-center text-md font-semibold mr-2">
            Powered by{" "}
            <span className="font-bold">
              Voxce<span className="text-indigo-600">Gen</span> Gnani.ai
            </span>
          </div>
          <ArrowUpRightSquareIcon className="h-[1.5rem] w-[1.5rem] text-indigo-500" />
        </a>
      </div>
    </div>
  );
}

export default Call;
