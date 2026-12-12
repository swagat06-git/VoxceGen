import axios from "axios";

const updateOrganization = async (payload: any, id: string) => {
  try {
    const res = await axios.post("/api/db/clients", {
      action: "updateOrganization",
      payload,
      id,
    });

    return res.data?.data ?? null;
  } catch (error) {
    console.error("updateOrganization failed:", error);

    return null;
  }
};

const getClientById = async (
  id: string,
  email?: string | null,
  organization_id?: string | null,
) => {
  try {
    const res = await axios.post("/api/db/clients", {
      action: "getClient",
      id,
      email,
      organization_id,
    });

    return res.data?.data ?? null;
  } catch (error) {
    console.error("getClientById failed:", error);

    return null;
  }
};

const getOrganizationById = async (organization_id?: string, organization_name?: string) => {
  if (!organization_id) {
    return null;
  }
  try {
    const res = await axios.post("/api/db/clients", {
      action: "getOrganization",
      organization_id,
      organization_name,
    });

    return res.data?.data ?? null;
  } catch (error) {
    console.error("getOrganizationById failed:", error);

    return null;
  }
};

export const ClientService = {
  updateOrganization,
  getClientById,
  getOrganizationById,
};
