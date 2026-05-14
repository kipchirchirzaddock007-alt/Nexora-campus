import { createClient, type SupabaseClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

let supabase: SupabaseClient | null = null;

export const getSupabaseClient = (): SupabaseClient => {
  if (typeof window === "undefined") {
    throw new Error("Supabase client can only be initialized in the browser.");
  }

  if (!supabase) {
    if (!supabaseUrl || !supabaseKey) {
      throw new Error("Supabase URL and anon key must be provided in environment variables.");
    }

    supabase = createClient(supabaseUrl, supabaseKey);
  }

  return supabase;
};
