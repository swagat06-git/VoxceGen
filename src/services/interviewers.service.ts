import axios from "axios";

const getAllInterviewers = async (_clientId = "") => {
  try {
    const res = await axios.get("/api/db/interviewers");

    return res.data?.data || [];
  } catch (error) {
    console.error("getAllInterviewers failed:", error);

    return [];
  }
};

const createInterviewer = async (payload: any) => {
  try {
    const res = await axios.post("/api/db/interviewers", payload);

    return res.data?.data ?? null;
  } catch (error) {
    console.error("createInterviewer failed:", error);

    return null;
  }
};

const getInterviewer = async (interviewerId: bigint | number | string) => {
  if (!interviewerId || String(interviewerId) === "0") {
    return null;
  }
  try {
    const res = await axios.get(
      `/api/db/interviewers?id=${encodeURIComponent(String(interviewerId))}`,
    );

    return res.data?.data ?? null;
  } catch (error) {
    console.error("getInterviewer failed:", error);

    return null;
  }
};

export const InterviewerService = {
  getAllInterviewers,
  createInterviewer,
  getInterviewer,
};
