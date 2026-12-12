"use client";

import Modal from "@/components/dashboard/Modal";
import { avatars } from "@/components/dashboard/interviewer/avatars";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Slider } from "@/components/ui/slider";
import { useInterviewers } from "@/contexts/interviewers.context";
import { WavMicRecorder } from "@/lib/audio-recorder";
import { GNANI_LANGUAGES, GNANI_TIMBRE_VOICES } from "@/lib/gnani-config";
import type { VoiceCloneEmbedding } from "@/types/interviewer";
import { useClerk } from "@clerk/nextjs";
import { Image as LucideImage, Mic, Plus, Square, Upload, Volume2 } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";
import { toast } from "sonner";

const CreateInterviewerCard = () => {
  const [open, setOpen] = useState(false);
  const [gallery, setGallery] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [empathy, setEmpathy] = useState(0.7);
  const [rapport, setRapport] = useState(0.7);
  const [exploration, setExploration] = useState(0.8);
  const [speed, setSpeed] = useState(0.5);
  const [image, setImage] = useState("");
  const [voiceId, setVoiceId] = useState<string>("Shivani");
  const [languageCode, setLanguageCode] = useState<string>("en-IN");
  const [voiceMode, setVoiceMode] = useState<"preset" | "clone">("preset");
  const [isRecordingSample, setIsRecordingSample] = useState(false);
  const [isCloning, setIsCloning] = useState(false);
  const [cloneEmbedding, setCloneEmbedding] = useState<VoiceCloneEmbedding | null>(null);
  const [previewingVoice, setPreviewingVoice] = useState(false);

  const recorderRef = useRef<WavMicRecorder | null>(null);
  const { createInterviewer } = useInterviewers();
  const { user } = useClerk();
  const [isClicked, setIsClicked] = useState(false);

  useEffect(() => {
    if (!open) {
      setName("");
      setDescription("");
      setEmpathy(0.7);
      setRapport(0.7);
      setExploration(0.8);
      setSpeed(0.5);
      setImage("");
      setVoiceId("Shivani");
      setLanguageCode("en-IN");
      setVoiceMode("preset");
      setCloneEmbedding(null);
      setIsRecordingSample(false);
      setIsCloning(false);
      setIsClicked(false);
    }
  }, [open]);

  const generateCloneEmbedding = async (fileOrBlob: Blob, filename: string) => {
    setIsCloning(true);
    try {
      const formData = new FormData();
      formData.append("audio_file", fileOrBlob, filename);

      const res = await fetch("/api/gnani/voice-clone", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || "Voice cloning failed");
      }

      const data = await res.json();
      setCloneEmbedding(data.voice_clone_embedding);
      toast.success("Gnani voice clone ready!");
    } catch (error) {
      console.error("Voice clone error:", error);
      toast.error(
        error instanceof Error
          ? error.message
          : "Voice cloning failed. Use a clean 5-30s WAV/MP3 sample.",
      );
    } finally {
      setIsCloning(false);
    }
  };

  const toggleRecordClone = async () => {
    if (isRecordingSample && recorderRef.current) {
      const wavBlob = recorderRef.current.stop();
      setIsRecordingSample(false);
      if (wavBlob) {
        await generateCloneEmbedding(wavBlob, "voice_sample.wav");
      }

      return;
    }

    try {
      if (!recorderRef.current) {
        recorderRef.current = new WavMicRecorder();
      }
      await recorderRef.current.start();
      setIsRecordingSample(true);
    } catch {
      toast.error("Please allow microphone access to record a 5-15s voice sample.");
    }
  };

  const previewPresetVoice = async () => {
    setPreviewingVoice(true);
    try {
      const res = await fetch("/api/gnani/tts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          text: `Hello, I am ${name || voiceId}, your Gnani AI interviewer.`,
          voice: voiceId,
          languageCode,
        }),
      });
      if (!res.ok) {
        throw new Error("Preview failed");
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const audio = new Audio(url);
      audio.onended = () => URL.revokeObjectURL(url);
      await audio.play();
    } catch {
      toast.error("Unable to preview Gnani voice.");
    } finally {
      setPreviewingVoice(false);
    }
  };

  const onSave = async () => {
    await createInterviewer({
      name,
      description:
        description ||
        `Custom Gnani Voice AI interviewer (${voiceMode === "clone" ? "Cloned Voice" : voiceId}).`,
      empathy: Math.round(empathy * 10),
      rapport: Math.round(rapport * 10),
      exploration: Math.round(exploration * 10),
      speed: Math.round(speed * 10),
      user_id: user?.id,
      image,
      voice_id: voiceId,
      language_code: languageCode,
      voice_clone_embedding: voiceMode === "clone" ? cloneEmbedding : null,
      agent_id:
        voiceMode === "clone" ? "gnani-voice-clone" : `gnani-timbre-${voiceId.toLowerCase()}`,
    });
    toast.success("Custom interviewer created!");
    setIsClicked(false);
    setOpen(false);
  };

  return (
    <>
      <Card
        className="p-0 inline-block cursor-pointer hover:scale-105 ease-in-out duration-300 h-40 w-36 ml-1 mr-3 rounded-xl shrink-0 overflow-hidden shadow-sm border-dashed border-2 border-[#635bff]/45 bg-[#f6f9fc]/70 hover:border-[#635bff]"
        onClick={() => setOpen(true)}
      >
        <CardContent className="p-2 flex flex-col items-center justify-center h-full whitespace-normal">
          <div className="w-10 h-10 rounded-full bg-[#635bff] text-white flex items-center justify-center mb-2 shrink-0">
            <Plus size={22} />
          </div>
          <p className="text-xs font-medium text-center text-wrap leading-snug text-[#0a2540]">
            Create / Clone Voice Interviewer
          </p>
        </CardContent>
      </Card>

      <Modal
        open={open}
        closeOnOutsideClick={true}
        onClose={() => {
          setOpen(false);
        }}
      >
        <div className="text-center w-full max-w-[42rem] max-h-[85vh] overflow-y-auto px-1">
          <CardTitle className="text-2xl mt-0 mb-3 p-0 font-semibold">
            Create Gnani AI Interviewer
          </CardTitle>
          <div className="mt-2 p-2 flex flex-col md:flex-row justify-center items-center md:items-start md:space-x-8 gap-4 md:gap-0">
            <button
              type="button"
              className="flex flex-col items-center justify-center overflow-hidden border-4 border-gray-400 rounded-xl h-52 w-44 shrink-0"
              onClick={() => setGallery(true)}
            >
              {image ? (
                <Image
                  src={image}
                  alt="Picture of the interviewer"
                  width={200}
                  height={200}
                  className="w-full h-full object-cover object-center"
                />
              ) : (
                <div>
                  <LucideImage className="mt-3 text-gray-300 mx-auto" size={80} strokeWidth={0.7} />
                  <h4 className="text-xs text-center font-medium text-gray-400 mt-2">
                    Choose an Avatar
                  </h4>
                </div>
              )}
            </button>

            <div className="flex flex-col justify-center items-start w-full">
              <div className="flex flex-row items-center w-full mb-3">
                <h3 className="text-sm font-medium w-24 text-left">Name</h3>
                <input
                  type="text"
                  className="border-b-2 focus:outline-none border-gray-500 px-2 py-0.5 flex-1 text-sm"
                  placeholder="e.g. Priya Tech Lead"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="flex flex-row items-center w-full mb-3">
                <h3 className="text-sm font-medium w-24 text-left">Language</h3>
                <select
                  value={languageCode}
                  onChange={(e) => setLanguageCode(e.target.value)}
                  className="border rounded-md px-2 py-1 text-sm flex-1 border-gray-300"
                >
                  {GNANI_LANGUAGES.filter((l) => l.code !== "indic-auto").map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="w-full mb-3 text-left">
                <div className="flex items-center gap-2 mb-2">
                  <button
                    type="button"
                    className={`px-3 py-1 rounded-md text-xs font-medium border ${
                      voiceMode === "preset"
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-white text-gray-700 border-gray-300"
                    }`}
                    onClick={() => setVoiceMode("preset")}
                  >
                    Gnani Timbre Voice
                  </button>
                  <button
                    type="button"
                    className={`px-3 py-1 rounded-md text-xs font-medium border ${
                      voiceMode === "clone"
                        ? "bg-indigo-600 text-white border-indigo-600"
                        : "bg-white text-gray-700 border-gray-300"
                    }`}
                    onClick={() => setVoiceMode("clone")}
                  >
                    Clone Your Voice
                  </button>
                </div>

                {voiceMode === "preset" ? (
                  <div className="flex items-center gap-2">
                    <select
                      value={voiceId}
                      onChange={(e) => setVoiceId(e.target.value)}
                      className="border rounded-md px-2 py-1 text-sm flex-1 border-gray-300"
                    >
                      {GNANI_TIMBRE_VOICES.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.label}
                        </option>
                      ))}
                    </select>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      disabled={previewingVoice}
                      onClick={previewPresetVoice}
                    >
                      <Volume2 className="h-4 w-4 mr-1" />
                      {previewingVoice ? "..." : "Test"}
                    </Button>
                  </div>
                ) : (
                  <div className="border rounded-md p-2.5 bg-slate-50 space-y-2">
                    <p className="text-xs text-gray-600">
                      Record 5–15 seconds or upload a clean WAV/MP3 sample to clone a recruiter
                      voice with Gnani AI.
                    </p>
                    <div className="flex items-center gap-2">
                      <Button
                        type="button"
                        size="sm"
                        variant={isRecordingSample ? "destructive" : "outline"}
                        disabled={isCloning}
                        onClick={toggleRecordClone}
                      >
                        {isRecordingSample ? (
                          <>
                            <Square className="h-3.5 w-3.5 mr-1" /> Stop & Clone
                          </>
                        ) : (
                          <>
                            <Mic className="h-3.5 w-3.5 mr-1" /> Record Sample
                          </>
                        )}
                      </Button>
                      <label className="cursor-pointer inline-flex items-center px-3 py-1.5 text-xs font-medium border rounded-md bg-white hover:bg-gray-100">
                        <Upload className="h-3.5 w-3.5 mr-1" /> Upload WAV/MP3
                        <input
                          type="file"
                          accept=".wav,.mp3,audio/*"
                          className="hidden"
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) {
                              generateCloneEmbedding(file, file.name);
                            }
                          }}
                        />
                      </label>
                    </div>
                    {isCloning && (
                      <p className="text-xs text-indigo-600 font-medium">
                        Generating Gnani speaker embedding...
                      </p>
                    )}
                    {cloneEmbedding && !isCloning && (
                      <p className="text-xs text-emerald-700 font-medium">
                        Voice clone embedding ready!
                      </p>
                    )}
                  </div>
                )}
              </div>

              <h3 className="text-sm font-medium mt-1">Personality Settings</h3>
              <div className="mt-2 w-full space-y-2">
                <div className="flex flex-row justify-between items-center">
                  <h4 className="w-24 text-left text-xs">Empathy</h4>
                  <div className="flex-1 space-x-3 flex items-center">
                    <Slider
                      value={[empathy]}
                      max={1}
                      step={0.1}
                      onValueChange={(value) => setEmpathy(value[0])}
                    />
                    <span className="w-8 text-left text-xs">{empathy}</span>
                  </div>
                </div>
                <div className="flex flex-row justify-between items-center">
                  <h4 className="w-24 text-left text-xs">Rapport</h4>
                  <div className="flex-1 space-x-3 flex items-center">
                    <Slider
                      value={[rapport]}
                      max={1}
                      step={0.1}
                      onValueChange={(value) => setRapport(value[0])}
                    />
                    <span className="w-8 text-left text-xs">{rapport}</span>
                  </div>
                </div>
                <div className="flex flex-row justify-between items-center">
                  <h4 className="w-24 text-left text-xs">Exploration</h4>
                  <div className="flex-1 space-x-3 flex items-center">
                    <Slider
                      value={[exploration]}
                      max={1}
                      step={0.1}
                      onValueChange={(value) => setExploration(value[0])}
                    />
                    <span className="w-8 text-left text-xs">{exploration}</span>
                  </div>
                </div>
                <div className="flex flex-row justify-between items-center">
                  <h4 className="w-24 text-left text-xs">Speed</h4>
                  <div className="flex-1 space-x-3 flex items-center">
                    <Slider
                      value={[speed]}
                      max={1}
                      step={0.1}
                      onValueChange={(value) => setSpeed(value[0])}
                    />
                    <span className="w-8 text-left text-xs">{speed}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="flex flex-row justify-end mt-4 mr-2">
            <Button
              disabled={
                !(name && image) ||
                isClicked ||
                isCloning ||
                (voiceMode === "clone" && !cloneEmbedding)
              }
              className="bg-indigo-600 hover:bg-indigo-800"
              onClick={() => {
                setIsClicked(true);
                onSave();
              }}
            >
              Save Interviewer
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        open={gallery}
        closeOnOutsideClick={true}
        onClose={() => {
          setGallery(false);
        }}
      >
        <div className="text-left w-[20rem]">
          <CardTitle className="text-xl mt-0 p-0 font-semibold">Select an Avatar</CardTitle>
          <ScrollArea className="mt-3 h-96">
            <div className="flex flex-row flex-wrap justify-center items-center">
              {avatars.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  className="flex flex-col items-center justify-center border-2 border-gray-500 rounded-xl overflow-hidden m-2 cursor-pointer"
                  onClick={() => {
                    setImage(item.img);
                    setGallery(false);
                  }}
                >
                  <Image alt="avatar" width={125} height={100} src={item.img} />
                </button>
              ))}
            </div>
          </ScrollArea>
        </div>
      </Modal>
    </>
  );
};

export default CreateInterviewerCard;
