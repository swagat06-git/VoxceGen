import { gnaniChatCompletion } from "@/lib/gnani";
import { logger } from "@/lib/logger";
import { SYSTEM_PROMPT, generateQuestionsPrompt } from "@/lib/prompts/generate-questions";
import { NextResponse } from "next/server";

export const maxDuration = 60;

export async function POST(req: Request) {
  logger.info("generate-interview-questions request received");

  try {
    const body = await req.json();

    const content = await gnaniChatCompletion({
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: generateQuestionsPrompt(body) },
      ],
      jsonMode: true,
      maxTokens: 2048,
    });

    logger.info("Interview questions generated successfully with Gnani Evon");

    return NextResponse.json({ response: content }, { status: 200 });
  } catch (error) {
    logger.error("Error generating interview questions", error);

    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}
