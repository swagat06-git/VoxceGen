import { dbFeedback } from "@/lib/db";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const data = await dbFeedback.submitFeedback(body);

    return NextResponse.json({ data });
  } catch (error) {
    console.error("POST /api/db/feedback error:", error);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
