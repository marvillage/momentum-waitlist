"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/app/admin/login/actions";

const field =
  "w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-ink placeholder:text-muted/70 outline-none focus:border-lime/70 focus:bg-white/[0.07] transition-colors";

export function AdminLogin() {
  const [state, action, pending] = useActionState<LoginState, FormData>(login, undefined);

  return (
    <form action={action} className="glass rounded-2xl p-6 sm:p-7 space-y-3 rise">
      <input
        name="user"
        className={field}
        placeholder="Username"
        autoComplete="username"
        autoFocus
        required
      />
      <input
        name="pass"
        type="password"
        className={field}
        placeholder="Password"
        autoComplete="current-password"
        required
      />

      {state?.error && <p className="text-sm font-semibold text-rose-400">{state.error}</p>}

      <button
        type="submit"
        disabled={pending}
        className="w-full rounded-xl bg-lime text-ground font-extrabold uppercase tracking-wide py-3.5 hover:brightness-105 active:brightness-95 transition disabled:opacity-50"
      >
        {pending ? "Signing in…" : "Sign in"}
      </button>
    </form>
  );
}
