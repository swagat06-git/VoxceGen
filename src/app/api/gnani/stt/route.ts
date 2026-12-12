import { gnaniSpeechToText } from "@/lib/gnani";
import { logger } from "@/lib/logger";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const formData = await req.formData();
    const audioFile = formData.get("audio_file");
    const languageCode = (formData.get("language_code") as string) || "indic-auto";

    if (!(audioFile instanceof Blob)) {
      return NextResponse.json({ error: "audio_file is required" }, { status: 400 });
    }

    if (audioFile.size === 0) {
      return NextResponse.json({ error: "audio_file is empty" }, { status: 400 });
    }

    const result = await gnaniSpeechToText({
      audioBlob: audioFile,
      filename: (audioFile as File).name || "speech.wav",
      languageCode,
    });

    return NextResponse.json(result, { status: 200 });
  } catch (error) {
    logger.error("Gnani STT route error:", error);

    return NextResponse.json(
      { error: error instanceof Error ? error.message : "STT failed" },
      { status: 500 },
    );
  }
}
