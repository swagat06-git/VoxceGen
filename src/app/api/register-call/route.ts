import { dbInterviewers, dbInterviews } from "@/lib/db";
import { gnaniChatCompletion } from "@/lib/gnani";
import { logger } from "@/lib/logger";
import { nanoid } from "nanoid";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  logger.info("register-call request received (Gnani voice session)");

  try {
    const body = await req.json();
    const { interviewer_id, interview_id, dynamic_data } = body;

    const [interviewer, interview] = await Promise.all([
      interviewer_id ? dbInterviewers.getInterviewer(interviewer_id) : Promise.resolve(null),
      interview_id ? dbInterviews.getInterviewById(interview_id) : Promise.resolve(null),
    ]);

    const callId = `gnani_${nanoid(16)}`;
    const candidateName =
      dynamic_data?.name && dynamic_data.name !== "not provided" ? dynamic_data.name : "there";
    const questions = (interview?.questions || []) as Array<{ question: string }>;
    const firstQuestion = questions[0]?.question || "Could you tell me about your background?";
    const languageCode = interview?.language_code || interviewer?.language_code || "indic-auto";

    let greeting = `Hello ${candidateName}! I'm ${interviewer?.name || "your AI interviewer"}. Thank you for joining today's interview for ${interview?.name || "this role"}. Let's get started. ${firstQuestion}`;

    // If a specific non-English Indian language is selected, localize the greeting naturally with Evon v3.5
    if (languageCode && languageCode !== "en-IN" && languageCode !== "indic-auto") {
      try {
        greeting = await gnaniChatCompletion({
          messages: [
            {
              role: "system",
              content:
                "You are a warm, professional AI interviewer. Output ONLY the spoken greeting and first question in the requested language, under 45 words. No markdown or quotes.",
            },
            {
              role: "user",
              content: `Language code: ${languageCode}. Interviewer name: ${interviewer?.name || "Interviewer"}. Candidate name: ${candidateName}. Interview title: ${interview?.name || "Interview"}. First question: ${firstQuestion}`,
            },
          ],
          maxTokens: 500,
          temperature: 0.4,
        });
      } catch (err) {
        logger.warn("Localized greeting generation failed, using default greeting", err);
      }
    }

    return NextResponse.json(
      {
        registerCallResponse: {
          call_id: callId,
          access_token: "gnani-session",
          greeting: greeting.trim(),
          language_code: languageCode,
          voice_id: interviewer?.voice_id || "Shivani",
          interviewer_name: interviewer?.name || "AI Interviewer",
        },
      },
      { status: 200 },
    );
  } catch (error) {
    logger.error("Error registering Gnani call:", error);

    return NextResponse.json({ error: "Failed to register call" }, { status: 500 });
  }
}
