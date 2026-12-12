import { dbInterviews } from "@/lib/db";
import { logger } from "@/lib/logger";
import { auth } from "@clerk/nextjs/server";
import { nanoid } from "nanoid";
import { NextResponse } from "next/server";

const base_url = process.env.NEXT_PUBLIC_LIVE_URL || "localhost:3000";

export async function POST(req: Request) {
  try {
    const { userId, orgId } = await auth();
    if (!userId) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const url_id = nanoid();
    const protocol = base_url.includes("localhost") ? "http" : "https";
    const cleanBase = base_url.replace(/^https?:\/\//, "");
    const url = `${protocol}://${cleanBase}/call/${url_id}`;
    const body = await req.json();

    logger.info("create-interview request received");

    const payload = body?.interviewData;
    if (!payload) {
      return NextResponse.json({ error: "Missing interviewData" }, { status: 400 });
    }

    let readableSlug = null;
    if (body.organizationName && payload?.name) {
      const interviewNameSlug = payload.name.toLowerCase().replace(/\s+/g, "-");
      const orgNameSlug = body.organizationName.toLowerCase().replace(/\s+/g, "-");
      readableSlug = `${orgNameSlug}-${interviewNameSlug}-${url_id.slice(0, 4)}`;
    }

    const newInterview = await dbInterviews.createInterview({
      ...payload,
      user_id: payload.user_id || userId,
      organization_id: payload.organization_id || orgId || null,
      url,
      id: url_id,
      readable_slug: readableSlug,
    });

    if (!newInterview) {
      return NextResponse.json({ error: "Failed to create interview" }, { status: 500 });
    }

    logger.info("Interview created successfully");

    return NextResponse.json(
      { response: "Interview created successfully", interview: newInterview },
      { status: 200 },
    );
  } catch (err) {
    logger.error("Error creating interview", err);

    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}
