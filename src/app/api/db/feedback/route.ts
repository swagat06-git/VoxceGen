import { dbFeedback } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    if (!body?.interview_id) {
      return NextResponse.json({ error: "Missing interview_id" }, { status: 400 });
    }
    const data = await dbFeedback.submitFeedback(body);

    return NextResponse.json({ data });
  } catch (error) {
    console.error("POST /api/db/feedback error:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
