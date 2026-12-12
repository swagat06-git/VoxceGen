import { dbInterviews, dbResponses } from "@/lib/db";
import { gnaniChatCompletion } from "@/lib/gnani";
import { logger } from "@/lib/logger";
import { SYSTEM_PROMPT, createUserPrompt } from "@/lib/prompts/generate-insights";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  logger.info("generate-insights request received");

  try {
    const body = await req.json();

    const responses = await dbResponses.getAllResponses(body.interviewId);
    const interview = await dbInterviews.getInterviewById(body.interviewId);

    if (!interview) {
      return NextResponse.json({ error: "Interview not found" }, { status: 404 });
    }

    let callSummaries = "";
    for (const response of responses) {
      const summary =
        response.details?.call_analysis?.call_summary ||
        response.analytics?.overallFeedback ||
        response.details?.transcript ||
        "";
      if (summary) {
        callSummaries += `\n- ${summary}`;
      }
    }

    const prompt = createUserPrompt(
      callSummaries || "No candidate summaries available yet.",
      interview.name || "Interview",
      interview.objective || "",
      interview.description || "",
    );

    const content = await gnaniChatCompletion({
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      jsonMode: true,
      maxTokens: 1500,
    });

    const insightsResponse = JSON.parse(content);

    await dbInterviews.updateInterview({ insights: insightsResponse.insights }, body.interviewId);

    logger.info("Insights generated successfully with Gnani Evon");

    return NextResponse.json({ response: content }, { status: 200 });
  } catch (error) {
    logger.error("Error generating insights", error);

    return NextResponse.json({ error: "internal server error" }, { status: 500 });
  }
}
