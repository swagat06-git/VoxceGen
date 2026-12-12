import { dbResponses } from "@/lib/db";
import { auth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const interviewId = searchParams.get("interviewId");
    const mode = searchParams.get("mode");
    const callId = searchParams.get("callId");
    const organizationId = searchParams.get("organizationId");

    // Public email duplicate check on candidate interview link
    if (interviewId && mode === "emails") {
      const emails = await dbResponses.getAllEmailAddressesForInterview(interviewId);

      return NextResponse.json({ data: emails });
    }

    const { userId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (organizationId && mode === "count") {
      const count = await dbResponses.getResponseCountByOrganizationId(organizationId);

      return NextResponse.json({ data: count });
    }

    if (callId) {
      const response = await dbResponses.getResponseByCallId(callId);

      return NextResponse.json({ data: response });
    }

    if (interviewId) {
      const responses = await dbResponses.getAllResponses(interviewId);

      return NextResponse.json({ data: responses });
    }

    return NextResponse.json({ data: [] });
  } catch (error) {
    console.error("GET /api/db/responses error:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body?.interview_id || !body?.call_id) {
      return NextResponse.json({ error: "Missing interview_id or call_id" }, { status: 400 });
    }
    const id = await dbResponses.createResponse(body);

    return NextResponse.json({ data: id });
  } catch (error) {
    console.error("POST /api/db/responses error:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function PATCH(req: Request) {
  try {
    const body = await req.json();
    if (!body?.call_id || !body?.payload) {
      return NextResponse.json({ error: "Missing call_id or payload" }, { status: 400 });
    }
    const updated = await dbResponses.saveResponse(body.payload, body.call_id);

    return NextResponse.json({ data: updated });
  } catch (error) {
    console.error("PATCH /api/db/responses error:", error);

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
    const callId = searchParams.get("callId");
    if (!callId) {
      return NextResponse.json({ error: "Missing callId" }, { status: 400 });
    }

    const deleted = await dbResponses.deleteResponse(callId);

    return NextResponse.json({ data: deleted });
  } catch (error) {
    console.error("DELETE /api/db/responses error:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
