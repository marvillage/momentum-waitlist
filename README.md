# Momentum — Waitlist

A modern SaaS landing page + beta waitlist for **Momentum**, your personal daily operator. Built with Next.js 16 (App Router), Tailwind v4, Supabase (storage), and Resend (confirmation emails).

## Features

- Hero, animated dashboard mockup, 6 feature cards, FAQ
- Beta waitlist form (name, email, optional occupation + challenge)
- Email validation + duplicate prevention (unique email)
- Confirmation email via Resend (optional — gracefully skipped if unconfigured)
- Live signup count + launch countdown
- Protected admin dashboard (`/admin`) with CSV export, gated by HTTP Basic auth

## 1. Supabase setup

Create a project at [supabase.com](https://supabase.com), then run this in the **SQL Editor**:

```sql
create table if not exists waitlist (
  id          uuid primary key default gen_random_uuid(),
  name        text not null,
  email       text not null unique,
  occupation  text,
  challenge   text,
  created_at  timestamptz not null default now()
);

-- The app uses the service role key (server-side only), which bypasses RLS.
-- Enable RLS so the anon key can't read the table from the browser.
alter table waitlist enable row level security;
```

Grab the **Project URL** and **service_role** key from *Project Settings → API*.

## 2. Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | Required | Notes |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | yes | Supabase project URL |
| `SUPABASE_SERVICE_ROLE_KEY` | yes | Server-only secret — never exposed to the browser |
| `RESEND_API_KEY` | no | Enables confirmation emails |
| `RESEND_FROM` | no | e.g. `Momentum <hello@yourdomain.com>` (must be a verified Resend domain) |
| `NEXT_PUBLIC_LAUNCH_DATE` | no | ISO date for the countdown, e.g. `2026-08-01T00:00:00Z` |
| `ADMIN_USER` | yes (for /admin) | Basic-auth username |
| `ADMIN_PASSWORD` | yes (for /admin) | Basic-auth password |

If Supabase keys are missing the site still renders — the form just reports it isn't connected. If admin credentials are missing, `/admin` returns 503.

## 3. Develop

```bash
npm install
npm run dev
```

## 4. Deploy to Vercel

1. Push this repo to GitHub.
2. Import it at [vercel.com/new](https://vercel.com/new).
3. Add every env var from the table above in *Project Settings → Environment Variables*.
4. Deploy. The admin dashboard lives at `/admin` (you'll get a Basic-auth prompt).

## Admin

- `/admin` — table of all signups + CSV export button
- `/api/admin/csv` — direct CSV download

Both are protected by HTTP Basic auth (`proxy.ts`).
