"use client";

import { useEffect, useState } from "react";

function parts(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000));
  return [
    { v: Math.floor(s / 86400), l: "days" },
    { v: Math.floor((s % 86400) / 3600), l: "hours" },
    { v: Math.floor((s % 3600) / 60), l: "min" },
    { v: s % 60, l: "sec" },
  ];
}

export function Countdown({ target }: { target: string }) {
  const [ms, setMs] = useState<number | null>(null);

  useEffect(() => {
    const end = new Date(target).getTime();
    const tick = () => setMs(end - Date.now());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, [target]);

  const data = parts(ms ?? 0);

  return (
    <div className="flex gap-3 sm:gap-4 justify-center" aria-label="Time until beta launch">
      {data.map((p) => (
        <div key={p.l} className="glass rounded-2xl px-4 sm:px-6 py-4 min-w-[72px] text-center">
          <div className="text-3xl sm:text-4xl font-extrabold tabular-nums lime-text">
            {ms === null ? "—" : String(p.v).padStart(2, "0")}
          </div>
          <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-muted">{p.l}</div>
        </div>
      ))}
    </div>
  );
}
