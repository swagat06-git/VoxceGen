import { dbInterviewers } from "@/lib/db";
import { gnaniTextToSpeech } from "@/lib/gnani";
import { logger } from "@/lib/logger";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { text, interviewerId, voice, languageCode } = body;

    if (!text || typeof text !== "string" || !text.trim()) {
      return NextResponse.json({ error: "text is required" }, { status: 400 });
    }

    const interviewer = interviewerId ? await dbInterviewers.getInterviewer(interviewerId) : null;

    const { audioBuffer, contentType } = await gnaniTextToSpeech({
      text: text.trim(),
      voice: voice || interviewer?.voice_id || "Shivani",
      languageCode: languageCode || interviewer?.language_code || "en-IN",
      speakerEmbedding: interviewer?.voice_clone_embedding || null,
    });

    return new NextResponse(audioBuffer, {
      status: 200,
      headers: {
        "Content-Type": contentType,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    logger.error("Gnani TTS route error:", error);

    return NextResponse.json(
      { error: error instanceof Error ? error.message : "TTS failed" },
      { status: 500 },
    );
  }
}
