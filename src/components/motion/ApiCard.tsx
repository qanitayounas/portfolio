"use client";

import { useEffect, useState } from "react";

const requests = [
  { method: "GET", path: "/api/vehicles", status: 200, ms: 84, bars: [78, 56, 90] },
  { method: "POST", path: "/api/auth/login", status: 200, ms: 132, bars: [64, 88, 40] },
  { method: "GET", path: "/api/reports", status: 200, ms: 97, bars: [92, 70, 58] },
  { method: "PATCH", path: "/api/tasks/42", status: 204, ms: 61, bars: [50, 82, 66] },
] as const;

/** Small request/response card that cycles through a few API calls. */
export function ApiCard() {
  const [i, setI] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((v) => (v + 1) % requests.length), 2800);
    return () => window.clearInterval(id);
  }, []);

  const r = requests[i];
  return (
    <div className="w-[230px] rounded-xl border border-line bg-card p-3.5 shadow-[0_20px_50px_-25px_rgb(21_21_28/0.35)]">
      <div key={i} className="swap-in">
        <div className="flex items-center justify-between gap-2 font-mono text-[10.5px]">
          <span className="rounded bg-accent-soft px-1.5 py-0.5 font-semibold text-accent">{r.method}</span>
          <span className="flex-1 truncate text-muted">{r.path}</span>
          <span className="flex items-center gap-1 text-signal">
            <span className="size-1.5 rounded-full bg-signal" />
            {r.status}
          </span>
        </div>
        <div className="mt-3 space-y-1.5">
          {r.bars.map((w, j) => (
            <div key={j} className="flex items-center gap-2">
              <span className="size-1.5 rounded-full bg-ink/20" />
              <span
                className="bar-grow h-1.5 rounded-full bg-ink/10"
                style={{ width: `${w}%`, ["--d" as string]: `${j * 80}ms` }}
              />
            </div>
          ))}
        </div>
        <p className="mt-3 flex items-center justify-between font-mono text-[10px] text-muted">
          <span>application/json</span>
          <span>{r.ms} ms</span>
        </p>
      </div>
    </div>
  );
}
