"use server";

import { supabaseAdmin } from "@/lib/supabaseAdmin";
import { sendConfirmation } from "@/lib/resend";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type WaitlistState = { ok?: boolean; error?: string } | undefined;

export async function joinWaitlist(_prev: WaitlistState, formData: FormData): Promise<WaitlistState> {
  const name = String(formData.get("name") || "").trim();
  const email = String(formData.get("email") || "").trim().toLowerCase();
  const occupation = String(formData.get("occupation") || "").trim() || null;
  const challenge = String(formData.get("challenge") || "").trim() || null;

  if (name.length < 2) return { error: "Please enter your name." };
  if (!EMAIL_RE.test(email)) return { error: "Please enter a valid email address." };

  const sb = supabaseAdmin();
  if (!sb) return { error: "The waitlist isn't connected yet — Supabase keys are missing." };

  const { error } = await sb.from("waitlist").insert({ name, email, occupation, challenge });
  if (error) {
    // 23505 = unique_violation (duplicate email)
    if (error.code === "23505") return { error: "You're already on the list — see you at launch!" };
    return { error: "Something went wrong. Please try again." };
  }

  await sendConfirmation(email, name).catch(() => {});
  return { ok: true };
}
