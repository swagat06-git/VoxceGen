import { gnaniCreateVoiceCloneEmbedding } from "@/lib/gnani";
import { logger } from "@/lib/logger";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const formData = await req.formData();
    const audioFile = formData.get("audio_file");

    if (!(audioFile instanceof Blob)) {
      return NextResponse.json({ error: "audio_file is required" }, { status: 400 });
    }

    const embedding = await gnaniCreateVoiceCloneEmbedding({
      audioBlob: audioFile,
      filename: (audioFile as File).name || "reference.wav",
    });

    return NextResponse.json({ voice_clone_embedding: embedding }, { status: 200 });
  } catch (error) {
    logger.error("Gnani Voice Clone route error:", error);

    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Voice cloning failed" },
      { status: 500 },
    );
  }
}
