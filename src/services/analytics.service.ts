"use server";

import { dbInterviews, dbResponses } from "@/lib/db";
import { gnaniChatCompletion } from "@/lib/gnani";
import { SYSTEM_PROMPT, getInterviewAnalyticsPrompt } from "@/lib/prompts/analytics";
import type { Question } from "@/types/interview";
import type { Analytics } from "@/types/response";

export const generateInterviewAnalytics = async (payload: {
  callId: string;
  interviewId: string;
  transcript: string;
}) => {
  const { callId, interviewId, transcript } = payload;

  try {
    const response = await dbResponses.getResponseByCallId(callId);
    const interview = await dbInterviews.getInterviewById(interviewId);

    if (response?.analytics) {
      return { analytics: response.analytics as Analytics, status: 200 };
    }

    const interviewTranscript = transcript || response?.details?.transcript || "";
    const questions = (interview?.questions || []) as Question[];
    const mainInterviewQuestions = questions
      .map((q: Question, index: number) => `${index + 1}. ${q.question}`)
      .join("\n");

    const prompt = getInterviewAnalyticsPrompt(interviewTranscript, mainInterviewQuestions);

    const content = await gnaniChatCompletion({
      messages: [
        { role: "system", content: SYSTEM_PROMPT },
        { role: "user", content: prompt },
      ],
      jsonMode: true,
      maxTokens: 2500,
    });

    const analyticsResponse = JSON.parse(content);
    analyticsResponse.mainInterviewQuestions = questions.map((q: Question) => q.question);

    return { analytics: analyticsResponse, status: 200 };
  } catch (error) {
    console.error("Error in Gnani Evon analytics request:", error);

    return { error: "internal server error", status: 500 };
  }
};
