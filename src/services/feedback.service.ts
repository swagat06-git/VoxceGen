import type { FeedbackData } from "@/types/response";
import axios from "axios";

const submitFeedback = async (feedbackData: FeedbackData) => {
  const res = await axios.post("/api/db/feedback", feedbackData);

  return res.data?.data;
};

export const FeedbackService = {
  submitFeedback,
};
