import { createClientComponentClient } from "@supabase/auth-helpers-nextjs";

/**
 * Creates a Supabase client configured with the public URL and publishable key
 * (falling back to the legacy anon key if present).
 */
export function createSupabaseClient() {
  return createClientComponentClient({
    supabaseUrl: process.env.NEXT_PUBLIC_SUPABASE_URL,
    supabaseKey:
      process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  });
}

export const supabase = createSupabaseClient();
