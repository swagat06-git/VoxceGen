import { dbResponses } from "@/lib/db";
import { logger } from "@/lib/logger";
import { generateInterviewAnalytics } from "@/services/analytics.service";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  logger.info("get-call request received");

  try {
    const body = await req.json();
    if (!body?.id || typeof body.id !== "string") {
      return NextResponse.json({ error: "Missing call id" }, { status: 400 });
    }
    const callDetails = await dbResponses.getResponseByCallId(body.id);

    if (!callDetails) {
      return NextResponse.json({ error: "Response not found" }, { status: 404 });
    }

    const callResponse = callDetails.details || {
      call_id: callDetails.call_id,
      transcript: "",
      call_analysis: {
        call_summary: "Interview completed via Gnani Voice AI.",
        user_sentiment: "Neutral",
        call_completion_rating: "Complete",
        agent_task_completion_rating: "Complete",
      },
    };

    if (callDetails.is_analysed && callDetails.analytics) {
      return NextResponse.json(
        {
          callResponse,
          analytics: callDetails.analytics,
        },
        { status: 200 },
      );
    }

    const transcript = callResponse?.transcript || "";
    const result = await generateInterviewAnalytics({
      callId: body.id,
      interviewId: callDetails.interview_id,
      transcript,
    });

    const analytics = result.analytics || null;

    if (analytics) {
      await dbResponses.saveResponse(
        {
          details: callResponse,
          is_analysed: true,
          analytics,
        },
        body.id,
      );
    }

    logger.info("Call analysed successfully");

    return NextResponse.json(
      {
        callResponse,
        analytics,
      },
      { status: 200 },
    );
  } catch (error) {
    logger.error("Error in get-call:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
