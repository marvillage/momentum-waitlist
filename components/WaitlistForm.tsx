"use client";

import { useActionState } from "react";
import { joinWaitlist, type WaitlistState } from "@/app/actions";

const field =
  "w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-ink placeholder:text-muted/70 outline-none focus:border-lime/70 focus:bg-white/[0.07] transition-colors";

export function WaitlistForm() {
  const [state, action, pending] = useActionState<WaitlistState, FormData>(joinWaitlist, undefined);

  if (state?.ok) {
    return (
      <div className="glass rounded-2xl p-8 text-center rise">
        <div className="text-4xl">🎉</div>
        <h3 className="mt-3 text-xl font-extrabold">You&apos;re on the list!</h3>
        <p className="mt-2 text-muted text-sm">
          Check your inbox for a confirmation. You&apos;ll be among the first to get access.
        </p>
      </div>
    );
  }

  return (
    <form action={action} className="glass rounded-2xl p-6 sm:p-7 space-y-3">
      <div className="grid sm:grid-cols-2 gap-3">
        <input name="name" className={field} placeholder="Full name" autoComplete="name" required />
        <input name="email" type="email" className={field} placeholder="Email address" autoComplete="email" required />
      </div>
      <input name="occupation" className={field} placeholder="Occupation (optional)" />
      <textarea name="challenge" rows={3} className={`${field} resize-none`} placeholder="Your biggest productivity challenge (optional)" />

      {state?.error && <p className="text-sm font-semibold text-rose-400">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-lime text-ground font-extrabold uppercase tracking-wide py-3.5 hover:brightness-105 active:brightness-95 transition disabled:opacity-50"
      >
        {pending ? "Joining…" : "Join Beta Waitlist"}
      </button>
      <p className="text-center text-xs text-muted">No spam. One email when your access is ready.</p>
    </form>
  );
}
