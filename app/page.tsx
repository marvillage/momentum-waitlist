import { WaitlistForm } from "@/components/WaitlistForm";
import { Countdown } from "@/components/Countdown";
import { getSignupCount } from "@/lib/waitlist";

export const dynamic = "force-dynamic";

const LAUNCH = process.env.NEXT_PUBLIC_LAUNCH_DATE || "2026-08-01T00:00:00Z";

const FEATURES = [
  { icon: "🤖", title: "AI Accountability Coach", desc: "A coach that knows your goals, nudges you at the right moment, and calls out the excuses — without the guilt trip." },
  { icon: "🎯", title: "Daily Focus Sessions", desc: "Time-boxed deep-work blocks that surface exactly what to work on next, so you start instead of stalling." },
  { icon: "🔥", title: "Habit Tracking", desc: "Streaks, ranks, and a forgiving freeze so one slip doesn't undo a month. Consistency becomes a score you defend." },
  { icon: "🧭", title: "Goal Management", desc: "Break big goals into daily moves. Describe a goal in plain words and Momentum builds the tracker for you." },
  { icon: "📊", title: "Progress Analytics", desc: "Honest insight into where your time goes — completion rates, best days, and trends that actually change behavior." },
  { icon: "⏰", title: "Smart Reminders", desc: "Context-aware nudges that fire when they help and stay quiet when they don't. No noise, just momentum." },
];

const FAQ = [
  { q: "What is Momentum?", a: "An AI-powered productivity and accountability platform that helps you beat procrastination, build habits, and stay focused on what matters — your whole self-improvement stack on one screen." },
  { q: "When does the beta launch?", a: "Soon — the countdown above is the target. Waitlist members get access first, in batches, with an email the moment your spot opens." },
  { q: "Is the beta free?", a: "Yes. Beta access is completely free. Your feedback is what we want in return." },
  { q: "What platforms does it run on?", a: "It's a fast web app that installs to your phone's home screen like a native app, and works just as well on desktop." },
  { q: "How is my data handled?", a: "Your email is only used to contact you about the beta. We never sell or share it, and you can ask to be removed anytime." },
];

export default async function Home() {
  const count = await getSignupCount();
  const countLabel = count != null && count > 0 ? `${count.toLocaleString()} ${count === 1 ? "person" : "people"} already joined` : "Be one of the first";

  return (
    <main className="relative">
      {/* nav */}
      <nav className="sticky top-0 z-40 backdrop-blur-md bg-ground/60 border-b border-line">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <span className="font-extrabold text-lg tracking-tight">MO<span className="text-lime">/</span>MENTUM</span>
          <a href="#waitlist" className="rounded-lg bg-lime text-ground font-bold text-sm px-4 py-2 hover:brightness-105 transition">Join Beta</a>
        </div>
      </nav>

      {/* hero */}
      <section className="max-w-6xl mx-auto px-5 pt-16 sm:pt-24 pb-10 text-center">
        <div className="rise inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs font-semibold text-muted">
          <span className="size-2 rounded-full bg-lime animate-pulse" /> Private beta · {countLabel}
        </div>
        <h1 className="rise mt-7 text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.02]">
          <span className="grad-text">Stop Procrastinating.</span><br />
          <span className="lime-text">Start Building Momentum.</span>
        </h1>
        <p className="rise mt-6 max-w-2xl mx-auto text-lg text-muted">
          Momentum helps you stay consistent, accountable, and focused on what truly matters.
        </p>
        <div className="rise mt-8 flex justify-center">
          <a href="#waitlist" className="rounded-xl bg-lime text-ground font-extrabold uppercase tracking-wide px-7 py-4 hover:brightness-105 active:brightness-95 transition shadow-[0_0_40px_-8px_rgba(198,248,51,0.5)]">
            Join Beta Waitlist →
          </a>
        </div>

        {/* dashboard mockup */}
        <div className="rise mt-16 max-w-3xl mx-auto text-left">
          <div className="glass rounded-3xl p-3 shadow-2xl">
            <div className="rounded-2xl bg-ground/80 border border-line overflow-hidden">
              <div className="flex items-center gap-1.5 px-4 py-3 border-b border-line">
                <span className="size-3 rounded-full bg-white/15" /><span className="size-3 rounded-full bg-white/15" /><span className="size-3 rounded-full bg-white/15" />
                <span className="ml-3 text-xs text-muted font-mono">momentum · today</span>
              </div>
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] uppercase tracking-[0.2em] text-lime font-bold">Your day</div>
                    <div className="text-2xl font-extrabold">Today · 4 of 6 done</div>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-extrabold lime-text">🥇 Gold</div>
                    <div className="text-[10px] uppercase tracking-widest text-muted">12🔥 streak</div>
                  </div>
                </div>
                {[
                  { t: "LeetCode — Two Sum", s: true, m: "DSA · 4/4" },
                  { t: "Gym — Leg day", s: true, m: "5 × 8 · 30kg" },
                  { t: "ML course — Gradient Descent", s: false, m: "video · open ▶" },
                  { t: "Write 500 words", s: false, m: "writing" },
                ].map((r) => (
                  <div key={r.t} className="flex items-center gap-3 rounded-xl bg-white/[0.03] border border-line px-4 py-3">
                    <span className={`size-6 rounded-lg grid place-items-center text-xs font-black ${r.s ? "bg-lime text-ground" : "border-2 border-line text-transparent"}`}>✓</span>
                    <div className="flex-1 min-w-0">
                      <div className={`font-semibold text-sm truncate ${r.s ? "line-through text-muted" : ""}`}>{r.t}</div>
                      <div className="text-[11px] uppercase tracking-wide text-muted">{r.m}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* features */}
      <section className="max-w-6xl mx-auto px-5 py-20">
        <div className="text-center mb-12">
          <div className="text-xs uppercase tracking-[0.2em] text-lime font-bold">Everything you need</div>
          <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold tracking-tight">Momentum, by design</h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FEATURES.map((f) => (
            <div key={f.title} className="glass rounded-2xl p-6 hover:border-lime/30 transition-colors">
              <div className="text-3xl">{f.icon}</div>
              <h3 className="mt-4 text-lg font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-muted leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* countdown */}
      <section className="max-w-6xl mx-auto px-5 py-16 text-center">
        <div className="text-xs uppercase tracking-[0.2em] text-lime font-bold">Beta launches in</div>
        <div className="mt-6">
          <Countdown target={LAUNCH} />
        </div>
      </section>

      {/* waitlist */}
      <section id="waitlist" className="max-w-xl mx-auto px-5 py-16 scroll-mt-20">
        <div className="text-center mb-7">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">Join the beta waitlist</h2>
          <p className="mt-3 text-muted">{countLabel}. Get early access and help shape Momentum.</p>
        </div>
        <WaitlistForm />
      </section>

      {/* faq */}
      <section className="max-w-2xl mx-auto px-5 py-16">
        <h2 className="text-3xl font-extrabold tracking-tight text-center mb-8">Questions</h2>
        <div className="space-y-3">
          {FAQ.map((item) => (
            <details key={item.q} className="glass rounded-2xl px-5 py-4 group">
              <summary className="cursor-pointer list-none flex items-center justify-between font-semibold">
                {item.q}
                <span className="text-lime transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-sm text-muted leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-line py-10 text-center text-sm text-muted">
        <p>MO<span className="text-lime">/</span>MENTUM — your personal daily operator.</p>
        <p className="mt-1 text-xs">© {new Date().getFullYear()} Momentum. Building in public.</p>
      </footer>
    </main>
  );
}
