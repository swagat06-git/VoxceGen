import { dbInterviewers, dbInterviews, dbResponses } from "@/lib/db";
import { gnaniChatCompletion } from "@/lib/gnani";
import { logger } from "@/lib/logger";
import { NextResponse } from "next/server";

interface TranscriptEntry {
  role: "agent" | "user";
  content: string;
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      callId,
      interviewId,
      candidateName,
      history = [],
      userMessage,
      detectedLanguageCode,
      finalizeOnly = false,
      duration = 0,
    } = body as {
      callId: string;
      interviewId: string;
      candidateName?: string;
      history: TranscriptEntry[];
      userMessage?: string;
      detectedLanguageCode?: string;
      finalizeOnly?: boolean;
      duration?: number;
    };

    if (!interviewId || typeof interviewId !== "string") {
      return NextResponse.json({ error: "interviewId is required" }, { status: 400 });
    }

    const interview = await dbInterviews.getInterviewById(interviewId);
    if (!interview) {
      return NextResponse.json({ error: "Interview not found" }, { status: 404 });
    }

    const interviewer = interview.interviewer_id
      ? await dbInterviewers.getInterviewer(interview.interviewer_id)
      : null;

    const updatedHistory: TranscriptEntry[] = [...history];
    if (userMessage?.trim()) {
      updatedHistory.push({ role: "user", content: userMessage.trim() });
    }

    const questions = (interview.questions || []) as Array<{
      question: string;
      follow_up_count?: number;
    }>;

    const formattedQuestions = questions
      .map((q, i) => `${i + 1}. ${q.question} (max follow-ups: ${q.follow_up_count ?? 1})`)
      .join("\n");

    const conversationText = updatedHistory
      .map((item) => `${item.role === "agent" ? "Agent" : "User"}: ${item.content}`)
      .join("\n");

    const systemPrompt = `You are ${interviewer?.name || "an AI interviewer"} conducting a spoken voice interview.
Personality settings (1-10): Empathy ${interviewer?.empathy ?? 7}, Exploration ${interviewer?.exploration ?? 8}, Rapport ${interviewer?.rapport ?? 7}.
Interview Title: ${interview.name || "Interview"}
Objective: ${interview.objective || "Evaluate the candidate"}
Candidate Name: ${candidateName || "Candidate"}
Target Language: ${interview.language_code === "indic-auto" ? detectedLanguageCode || "en-IN" : interview.language_code || "en-IN"}

Main Questions to cover in order:
${formattedQuestions}

Rules:
- Keep every spoken reply concise (under 40 words), natural, and conversational for Text-to-Speech.
- Ask at most the specified follow-ups per main question before moving to the next question.
- Never repeat an already-answered question.
- If the candidate appears finished with all main questions or says goodbye (or if finalizeOnly=${finalizeOnly}), thank them warmly, set "shouldEnd": true, and summarize the call.
- Respond in the same language the candidate is speaking (${detectedLanguageCode || interview.language_code || "en-IN"}).

Output strictly valid JSON:
{
  "reply": "string (your next spoken sentence/question, or closing statement if shouldEnd is true)",
  "shouldEnd": boolean,
  "userSentiment": "Positive" | "Neutral" | "Negative",
  "callSummary": "string (1-2 sentence summary of candidate performance so far)",
  "completionRating": "Complete" | "Partial" | "Incomplete"
}`;

    const raw = await gnaniChatCompletion({
      messages: [
        { role: "system", content: systemPrompt },
        {
          role: "user",
          content: finalizeOnly
            ? `The interview has ended. Summarize this transcript:\n${conversationText}`
            : `Conversation so far:\n${conversationText}\n\nGenerate the next interviewer response.`,
        },
      ],
      jsonMode: true,
      maxTokens: 1200,
      temperature: 0.4,
    });

    const parsed = JSON.parse(raw);
    const reply = (parsed.reply || "Thank you for sharing that.").trim();
    const shouldEnd = Boolean(parsed.shouldEnd) || finalizeOnly;

    if (!finalizeOnly) {
      updatedHistory.push({ role: "agent", content: reply });
    }

    const fullTranscript = updatedHistory
      .map((item) => `${item.role === "agent" ? "Agent" : "User"}: ${item.content}`)
      .join("\n");

    const detailsPayload = {
      call_id: callId,
      transcript: fullTranscript,
      transcript_object: updatedHistory,
      detected_language_code: detectedLanguageCode || interview.language_code || "en-IN",
      call_analysis: {
        call_summary: parsed.callSummary || "Interview conducted using Gnani Voice AI.",
        user_sentiment: parsed.userSentiment || "Neutral",
        agent_sentiment: "Positive",
        call_completion_rating: parsed.completionRating || (shouldEnd ? "Complete" : "Partial"),
        agent_task_completion_rating:
          parsed.completionRating || (shouldEnd ? "Complete" : "Partial"),
      },
    };

    if (callId) {
      await dbResponses.saveResponse(
        {
          details: detailsPayload,
          duration: duration || undefined,
          ...(shouldEnd ? { is_ended: true } : {}),
        },
        callId,
      );
    }

    return NextResponse.json(
      {
        reply,
        shouldEnd,
        updatedHistory,
        detectedLanguageCode: detectedLanguageCode || interview.language_code || "en-IN",
      },
      { status: 200 },
    );
  } catch (error) {
    logger.error("Gnani interview-turn error:", error);

    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Turn failed" },
      { status: 500 },
    );
  }
}
