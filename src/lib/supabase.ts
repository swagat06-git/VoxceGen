import { createClient } from "@supabase/supabase-js";

/**
 * Creates a public browser Supabase client using @supabase/supabase-js.
 * Privileged database reads and writes run through Next.js API routes.
 */
export function createSupabaseClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  const key =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "";

  return createClient(url, key);
}

export const supabase = createSupabaseClient();
