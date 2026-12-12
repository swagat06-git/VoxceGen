import { INTERVIEWERS } from "@/lib/constants";
import { dbInterviewers } from "@/lib/db";
import { logger } from "@/lib/logger";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET() {
  logger.info("create-interviewer request received (Gnani Timbre presets)");

  try {
    const { userId, orgId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const newInterviewer = await dbInterviewers.createInterviewer({
      ...INTERVIEWERS.LISA,
      user_id: userId,
      organization_id: orgId || null,
    });

    const newSecondInterviewer = await dbInterviewers.createInterviewer({
      ...INTERVIEWERS.BOB,
      user_id: userId,
      organization_id: orgId || null,
    });

    return NextResponse.json(
      {
        newInterviewer,
        newSecondInterviewer,
      },
      { status: 200 },
    );
  } catch (error) {
    logger.error("Error creating interviewers:", error);

    return NextResponse.json({ error: "Failed to create interviewers" }, { status: 500 });
  }
}
