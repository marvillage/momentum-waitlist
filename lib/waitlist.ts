import { supabaseAdmin } from "./supabaseAdmin";

export type Signup = {
  id: string;
  name: string;
  email: string;
  occupation: string | null;
  challenge: string | null;
  created_at: string;
};

export async function getSignupCount(): Promise<number | null> {
  const sb = supabaseAdmin();
  if (!sb) return null;
  const { count, error } = await sb.from("waitlist").select("*", { count: "exact", head: true });
  return error ? null : count ?? 0;
}

export async function getAllSignups(): Promise<Signup[]> {
  const sb = supabaseAdmin();
  if (!sb) return [];
  const { data, error } = await sb.from("waitlist").select("*").order("created_at", { ascending: false });
  return error ? [] : (data as Signup[]);
}
