import { dbInterviewers } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (id) {
      const interviewer = await dbInterviewers.getInterviewer(id);
      if (!interviewer) {
        return NextResponse.json({ data: null });
      }
      const { voice_clone_embedding: _omit, ...safeInterviewer } = interviewer;

      return NextResponse.json({
        data: { ...safeInterviewer, has_voice_clone: Boolean(_omit) },
      });
    }

    const interviewers = await dbInterviewers.getAllInterviewers(false);

    return NextResponse.json({ data: interviewers });
  } catch (error) {
    console.error("GET /api/db/interviewers error:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { userId, orgId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const created = await dbInterviewers.createInterviewer({
      ...body,
      user_id: body.user_id || userId,
      organization_id: body.organization_id || orgId || null,
    });

    return NextResponse.json({ data: created });
  } catch (error) {
    console.error("POST /api/db/interviewers error:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
