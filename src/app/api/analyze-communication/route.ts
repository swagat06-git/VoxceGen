import { gnaniChatCompletion } from "@/lib/gnani";
import { logger } from "@/lib/logger";
import {
  SYSTEM_PROMPT,
  getCommunicationAnalysisPrompt,
} from "@/lib/prompts/communication-analysis";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  logger.info("analyze-communication request received");

  try {
    const body = await req.json();
    const { transcript } = body;

    if (!transcript) {
      return NextResponse.json({ error: "Transcript is required" }, { status: 400 });
    }

    const analysis = await gnaniChatCompletion({
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: getCommunicationAnalysisPrompt(transcript) },
      ],
      jsonMode: true,
      maxTokens: 2048,
    });

    logger.info("Communication analysis completed successfully with Gnani Evon");

    return NextResponse.json({ analysis: JSON.parse(analysis || "{}") }, { status: 200 });
  } catch (error) {
    logger.error("Error analyzing communication skills", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
