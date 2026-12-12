import axios from "axios";

const getAllInterviews = async (userId: string, organizationId: string) => {
  try {
    const params = new URLSearchParams();
    if (userId) {
      params.set("userId", userId);
    }
    if (organizationId) {
      params.set("organizationId", organizationId);
    }
    const res = await axios.get(`/api/db/interviews?${params.toString()}`);

    return res.data?.data || [];
  } catch (error) {
    console.error("getAllInterviews failed:", error);

    return [];
  }
};

const getInterviewById = async (id: string) => {
  try {
    const res = await axios.get(`/api/db/interviews?id=${encodeURIComponent(id)}`);

    return res.data?.data ?? null;
  } catch (error) {
    console.error("getInterviewById failed:", error);

    return null;
  }
};

const updateInterview = async (payload: any, id: string) => {
  try {
    const res = await axios.patch("/api/db/interviews", { payload, id });

    return res.data?.data ?? null;
  } catch (error) {
    console.error("updateInterview failed:", error);

    return null;
  }
};

const deleteInterview = async (id: string) => {
  try {
    const res = await axios.delete(`/api/db/interviews?id=${encodeURIComponent(id)}`);

    return res.data?.data ?? null;
  } catch (error) {
    console.error("deleteInterview failed:", error);

    return null;
  }
};

const getAllRespondents = async (interviewId: string) => {
  try {
    const res = await axios.get(
      `/api/db/interviews?id=${encodeURIComponent(interviewId)}&mode=respondents`,
    );

    return res.data?.data || [];
  } catch (error) {
    console.error("getAllRespondents failed:", error);

    return [];
  }
};

const createInterview = async (payload: any) => {
  try {
    const res = await axios.post("/api/db/interviews", payload);

    return res.data?.data ?? null;
  } catch (error) {
    console.error("createInterview failed:", error);

    return null;
  }
};

const deactivateInterviewsByOrgId = async (organizationId: string) => {
  try {
    await axios.post("/api/db/interviews", {
      action: "deactivateOrg",
      organizationId,
    });
  } catch (error) {
    console.error("deactivateInterviewsByOrgId failed:", error);
  }
};

export const InterviewService = {
  getAllInterviews,
  getInterviewById,
  updateInterview,
  deleteInterview,
  getAllRespondents,
  createInterview,
  deactivateInterviewsByOrgId,
};
