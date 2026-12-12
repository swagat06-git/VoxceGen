import { getSupabaseServerClient } from "@/lib/supabase-server";
import type { FeedbackData } from "@/types/response";

const normalizeInterviewPayload = (payload: Record<string, any>) => {
  const id = payload?.interviewer_id;
  if (id === undefined || id === null) {
    return payload;
  }
  if (String(id) === "0" || String(id) === "") {
    return { ...payload, interviewer_id: null };
  }

  return { ...payload, interviewer_id: Number(id) };
};

export const dbClients = {
  async updateOrganization(payload: Record<string, any>, id: string) {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("organization")
      .update({ ...payload })
      .eq("id", id)
      .select()
      .maybeSingle();

    if (error) {
      console.error("updateOrganization error:", error);

      return null;
    }

    return data;
  },

  async getClientById(id: string, email?: string | null, organizationId?: string | null) {
    const supabase = getSupabaseServerClient();
    const { data: existing, error: fetchError } = await supabase
      .from("user")
      .select("*")
      .eq("id", id)
      .maybeSingle();

    if (fetchError) {
      console.error("getClientById fetch error:", fetchError);

      return null;
    }

    if (!existing) {
      if (!email) {
        return null;
      }
      const { data: created, error: insertError } = await supabase
        .from("user")
        .insert({ id, email, organization_id: organizationId || null })
        .select()
        .single();

      if (insertError) {
        console.error("getClientById insert error:", insertError);

        return null;
      }

      return created;
    }

    if (organizationId && existing.organization_id !== organizationId) {
      const { data: updated, error: updateError } = await supabase
        .from("user")
        .update({ organization_id: organizationId })
        .eq("id", id)
        .select()
        .single();

      if (updateError) {
        console.error("getClientById update error:", updateError);

        return existing;
      }

      return updated;
    }

    return existing;
  },

  async getOrganizationById(organizationId?: string, organizationName?: string) {
    if (!organizationId) {
      return null;
    }
    const supabase = getSupabaseServerClient();
    const { data: existing, error: fetchError } = await supabase
      .from("organization")
      .select("*")
      .eq("id", organizationId)
      .maybeSingle();

    if (fetchError) {
      console.error("getOrganizationById fetch error:", fetchError);

      return null;
    }

    if (!existing) {
      const { error: upsertError } = await supabase.from("organization").upsert(
        {
          id: organizationId,
          name: organizationName || null,
          plan: "free",
          allowed_responses_count: 10,
        },
        { onConflict: "id", ignoreDuplicates: true },
      );

      if (upsertError) {
        console.error("getOrganizationById insert error:", upsertError);

        return null;
      }

      const { data: created } = await supabase
        .from("organization")
        .select("*")
        .eq("id", organizationId)
        .maybeSingle();

      return created;
    }

    if (organizationName && existing.name !== organizationName) {
      const { data: updated, error: updateError } = await supabase
        .from("organization")
        .update({ name: organizationName })
        .eq("id", organizationId)
        .select()
        .single();

      if (updateError) {
        console.error("getOrganizationById update error:", updateError);

        return existing;
      }

      return updated;
    }

    return existing;
  },
};

export const dbInterviewers = {
  async getAllInterviewers(includeEmbeddings = false) {
    const supabase = getSupabaseServerClient();
    const columns = includeEmbeddings
      ? "*"
      : "id,created_at,agent_id,name,description,image,audio,empathy,exploration,rapport,speed,voice_id,language_code,user_id,organization_id";

    const { data, error } = await supabase
      .from("interviewer")
      .select(columns)
      .order("id", { ascending: true });

    if (error) {
      console.error("getAllInterviewers error:", error);

      return [];
    }

    return data || [];
  },

  async createInterviewer(payload: Record<string, any>) {
    const supabase = getSupabaseServerClient();
    const { data: existing, error: checkError } = await supabase
      .from("interviewer")
      .select("*")
      .eq("name", payload.name)
      .maybeSingle();

    if (checkError) {
      console.error("createInterviewer check error:", checkError);

      return null;
    }

    if (existing) {
      return existing;
    }

    const { data, error } = await supabase
      .from("interviewer")
      .insert({ ...payload })
      .select()
      .single();

    if (error) {
      console.error("createInterviewer insert error:", error);

      return null;
    }

    return data;
  },

  async getInterviewer(interviewerId: number | bigint | string) {
    if (!interviewerId || String(interviewerId) === "0") {
      return null;
    }
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("interviewer")
      .select("*")
      .eq("id", Number(interviewerId))
      .maybeSingle();

    if (error) {
      console.error("getInterviewer error:", error);

      return null;
    }

    return data;
  },
};

export const dbInterviews = {
  async getAllInterviews(userId?: string | null, organizationId?: string | null) {
    const supabase = getSupabaseServerClient();
    const filters: string[] = [];
    if (organizationId) {
      filters.push(`organization_id.eq.${organizationId}`);
    }
    if (userId) {
      filters.push(`user_id.eq.${userId}`);
    }
    if (filters.length === 0) {
      return [];
    }

    const { data, error } = await supabase
      .from("interview")
      .select("*")
      .or(filters.join(","))
      .order("created_at", { ascending: false });

    if (error) {
      console.error("getAllInterviews error:", error);

      return [];
    }

    return data || [];
  },

  async getInterviewById(id: string) {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("interview")
      .select("*")
      .or(`id.eq.${id},readable_slug.eq.${id}`)
      .limit(1)
      .maybeSingle();

    if (error) {
      console.error("getInterviewById error:", error);

      return null;
    }

    return data;
  },

  async createInterview(payload: Record<string, any>) {
    const supabase = getSupabaseServerClient();
    const normalized = normalizeInterviewPayload(payload);
    const { data, error } = await supabase
      .from("interview")
      .insert({ ...normalized })
      .select()
      .single();

    if (error) {
      console.error("createInterview error:", error);

      return null;
    }

    return data;
  },

  async updateInterview(payload: Record<string, any>, id: string) {
    const supabase = getSupabaseServerClient();
    const normalized = normalizeInterviewPayload(payload);
    const { data, error } = await supabase
      .from("interview")
      .update({ ...normalized })
      .eq("id", id)
      .select()
      .maybeSingle();

    if (error) {
      console.error("updateInterview error:", error);

      return null;
    }

    return data;
  },

  async deleteInterview(id: string) {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase.from("interview").delete().eq("id", id).select();

    if (error) {
      console.error("deleteInterview error:", error);

      return null;
    }

    return data;
  },

  async getAllRespondents(interviewId: string) {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("interview")
      .select("respondents")
      .eq("id", interviewId);

    if (error) {
      console.error("getAllRespondents error:", error);

      return [];
    }

    return data || [];
  },

  async deactivateInterviewsByOrgId(organizationId: string) {
    const supabase = getSupabaseServerClient();
    const { error } = await supabase
      .from("interview")
      .update({ is_active: false })
      .eq("organization_id", organizationId)
      .eq("is_active", true);

    if (error) {
      console.error("deactivateInterviewsByOrgId error:", error);
    }
  },
};

export const dbResponses = {
  async createResponse(payload: Record<string, any>) {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("response")
      .insert({ ...payload })
      .select("id")
      .single();

    if (error) {
      console.error("createResponse error:", error);

      return null;
    }

    return data?.id;
  },

  async saveResponse(payload: Record<string, any>, callId: string) {
    if (!callId) {
      return null;
    }
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("response")
      .update({ ...payload })
      .eq("call_id", callId)
      .select()
      .maybeSingle();

    if (error) {
      console.error("saveResponse error:", error);

      return null;
    }

    return data;
  },

  async getAllResponses(interviewId: string) {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("response")
      .select("*")
      .eq("interview_id", interviewId)
      .eq("is_ended", true)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("getAllResponses error:", error);

      return [];
    }

    return data || [];
  },

  async getResponseCountByOrganizationId(organizationId: string): Promise<number> {
    const supabase = getSupabaseServerClient();
    const { data: orgInterviews, error: interviewError } = await supabase
      .from("interview")
      .select("id")
      .eq("organization_id", organizationId);

    if (interviewError || !orgInterviews || orgInterviews.length === 0) {
      return 0;
    }

    const interviewIds = orgInterviews.map((row) => row.id);
    const { count, error } = await supabase
      .from("response")
      .select("id", { count: "exact", head: true })
      .in("interview_id", interviewIds);

    if (error) {
      console.error("getResponseCountByOrganizationId error:", error);

      return 0;
    }

    return count ?? 0;
  },

  async getAllEmailAddressesForInterview(interviewId: string) {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("response")
      .select("email")
      .eq("interview_id", interviewId);

    if (error) {
      console.error("getAllEmailAddressesForInterview error:", error);

      return [];
    }

    return data || [];
  },

  async getResponseByCallId(callId: string) {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase
      .from("response")
      .select("*")
      .eq("call_id", callId)
      .maybeSingle();

    if (error) {
      console.error("getResponseByCallId error:", error);

      return null;
    }

    return data;
  },

  async deleteResponse(callId: string) {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase.from("response").delete().eq("call_id", callId).select();

    if (error) {
      console.error("deleteResponse error:", error);

      return null;
    }

    return data;
  },
};

export const dbFeedback = {
  async submitFeedback(feedbackData: FeedbackData) {
    const supabase = getSupabaseServerClient();
    const { data, error } = await supabase.from("feedback").insert(feedbackData).select().single();

    if (error) {
      console.error("submitFeedback error:", error);
      throw error;
    }

    return data;
  },
};
