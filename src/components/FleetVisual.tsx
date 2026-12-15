/**
 * Abstract, illustrative composition for the confidential fleet project.
 * Deliberately schematic — not a product screenshot.
 */
export function FleetVisual() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#14141b]" aria-hidden="true">
      <svg viewBox="0 0 640 420" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="fleet-grid" width="32" height="32" patternUnits="userSpaceOnUse">
            <path d="M32 0H0V32" fill="none" stroke="white" strokeOpacity="0.05" />
          </pattern>
          <radialGradient id="fleet-glow" cx="60%" cy="45%" r="60%">
            <stop offset="0%" stopColor="#5b45f5" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#5b45f5" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="640" height="420" fill="url(#fleet-grid)" />
        <rect width="640" height="420" fill="url(#fleet-glow)" />

        {/* abstract "roads" */}
        <g stroke="white" strokeOpacity="0.09" strokeWidth="10" fill="none" strokeLinecap="round">
          <path d="M-20 300 C 120 280, 180 180, 320 190 S 520 120, 680 90" />
          <path d="M120 -20 C 140 120, 220 220, 260 440" />
          <path d="M420 -20 C 400 140, 470 260, 560 440" />
        </g>

        {/* active routes */}
        <path
          className="route-dash"
          d="M60 292 C 150 270, 200 188, 320 190 S 500 128, 590 100"
          stroke="#8b7bff"
          strokeWidth="2.5"
          fill="none"
          strokeLinecap="round"
        />
        <path
          className="route-dash"
          d="M150 40 C 165 140, 230 230, 250 380"
          stroke="#34d399"
          strokeOpacity="0.8"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />

        {/* vehicles */}
        {[
          { x: 320, y: 190, c: "#8b7bff" },
          { x: 590, y: 100, c: "#8b7bff" },
          { x: 222, y: 250, c: "#34d399" },
          { x: 470, y: 300, c: "#fbbf24" },
        ].map((v, i) => (
          <g key={i} transform={`translate(${v.x} ${v.y})`}>
            <circle r="16" fill={v.c} fillOpacity="0.15" />
            <circle r="6" fill={v.c} />
            <circle r="2.2" fill="#14141b" />
          </g>
        ))}
      </svg>

      {/* side panel skeleton */}
      <div className="absolute right-4 top-4 w-[42%] max-w-[210px] rounded-xl border border-white/10 bg-white/[0.04] p-3 backdrop-blur-sm">
        <div className="flex items-center gap-1.5">
          <span className="size-1.5 rounded-full bg-[#34d399]" />
          <span className="h-1.5 w-16 rounded-full bg-white/25" />
        </div>
        <div className="mt-3 flex h-12 items-end gap-1">
          {[40, 65, 50, 80, 58, 92, 70].map((h, i) => (
            <span key={i} className="flex-1 rounded-sm bg-[#8b7bff]/60" style={{ height: `${h}%` }} />
          ))}
        </div>
        <div className="mt-3 space-y-1.5">
          <span className="block h-1.5 w-full rounded-full bg-white/10" />
          <span className="block h-1.5 w-3/4 rounded-full bg-white/10" />
        </div>
      </div>

      <span className="absolute bottom-4 left-4 rounded-full border border-white/10 bg-black/30 px-3 py-1 font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/60">
        Illustrative · Product under NDA
      </span>
    </div>
  );
}
