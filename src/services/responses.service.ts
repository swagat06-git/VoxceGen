import axios from "axios";

const createResponse = async (payload: any) => {
  try {
    const res = await axios.post("/api/db/responses", payload);

    return res.data?.data ?? null;
  } catch (error) {
    console.error("createResponse failed:", error);

    return null;
  }
};

const saveResponse = async (payload: any, call_id: string) => {
  if (!call_id) {
    return null;
  }
  try {
    const res = await axios.patch("/api/db/responses", { payload, call_id });

    return res.data?.data ?? null;
  } catch (error) {
    console.error("saveResponse failed:", error);

    return null;
  }
};

const getAllResponses = async (interviewId: string) => {
  try {
    const res = await axios.get(`/api/db/responses?interviewId=${encodeURIComponent(interviewId)}`);

    return res.data?.data || [];
  } catch (error) {
    console.error("getAllResponses failed:", error);

    return [];
  }
};

const getResponseCountByOrganizationId = async (organizationId: string): Promise<number> => {
  try {
    const res = await axios.get(
      `/api/db/responses?organizationId=${encodeURIComponent(organizationId)}&mode=count`,
    );

    return res.data?.data ?? 0;
  } catch (error) {
    console.error("getResponseCountByOrganizationId failed:", error);

    return 0;
  }
};

const getAllEmailAddressesForInterview = async (interviewId: string) => {
  try {
    const res = await axios.get(
      `/api/db/responses?interviewId=${encodeURIComponent(interviewId)}&mode=emails`,
    );

    return res.data?.data || [];
  } catch (error) {
    console.error("getAllEmailAddressesForInterview failed:", error);

    return [];
  }
};

const getResponseByCallId = async (callId: string) => {
  try {
    const res = await axios.get(`/api/db/responses?callId=${encodeURIComponent(callId)}`);

    return res.data?.data ?? null;
  } catch (error) {
    console.error("getResponseByCallId failed:", error);

    return null;
  }
};

const deleteResponse = async (callId: string) => {
  try {
    const res = await axios.delete(`/api/db/responses?callId=${encodeURIComponent(callId)}`);

    return res.data?.data ?? null;
  } catch (error) {
    console.error("deleteResponse failed:", error);

    return null;
  }
};

const updateResponse = saveResponse;

export const ResponseService = {
  createResponse,
  saveResponse,
  updateResponse,
  getAllResponses,
  getResponseByCallId,
  deleteResponse,
  getResponseCountByOrganizationId,
  getAllEmails: getAllEmailAddressesForInterview,
};
