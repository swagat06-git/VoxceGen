import { dbInterviews } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    const mode = searchParams.get("mode");

    if (id && mode === "respondents") {
      const respondents = await dbInterviews.getAllRespondents(id);

      return NextResponse.json({ data: respondents });
    }

    if (id) {
      const interview = await dbInterviews.getInterviewById(id);

      return NextResponse.json({ data: interview });
    }

    const { userId, orgId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const reqUserId = searchParams.get("userId") || userId;
    const reqOrgId = searchParams.get("organizationId") || orgId;
    const interviews = await dbInterviews.getAllInterviews(reqUserId, reqOrgId);

    return NextResponse.json({ data: interviews });
  } catch (error) {
    console.error("GET /api/db/interviews error:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    if (body.action === "deactivateOrg") {
      await dbInterviews.deactivateInterviewsByOrgId(body.organizationId);

      return NextResponse.json({ data: true });
    }

    const created = await dbInterviews.createInterview(body);

    return NextResponse.json({ data: created });
  } catch (error) {
    console.error("POST /api/db/interviews error:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const updated = await dbInterviews.updateInterview(body.payload, body.id);

    return NextResponse.json({ data: updated });
  } catch (error) {
    console.error("PATCH /api/db/interviews error:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }

    const deleted = await dbInterviews.deleteInterview(id);

    return NextResponse.json({ data: deleted });
  } catch (error) {
    console.error("DELETE /api/db/interviews error:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
