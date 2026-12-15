"use client";

import { useEffect } from "react";

/**
 * One delegated pointer listener that powers every hover effect on the page:
 *  - `.spotlight`        → sets --mx / --my so a radial glow follows the cursor
 *  - `[data-magnetic]`   → element drifts slightly toward the cursor
 *  - `[data-tilt]`       → subtle 3D tilt
 *  - `[data-depth]`      → parallax inside the hero, driven by cursor position
 * Only runs on devices with a fine pointer; motion effects respect reduced-motion.
 */
export function MotionEffects() {
  useEffect(() => {
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!finePointer) return;

    let magnet: HTMLElement | null = null;
    let tilt: HTMLElement | null = null;
    let frame = 0;
    let last: PointerEvent | null = null;
    const hero = document.getElementById("top");
    const depthEls = Array.from(document.querySelectorAll<HTMLElement>("[data-depth]"));

    const resetMagnet = () => {
      if (magnet) magnet.style.translate = "";
      magnet = null;
    };
    const resetTilt = () => {
      if (tilt) tilt.style.transform = "";
      tilt = null;
    };

    const apply = () => {
      frame = 0;
      const e = last;
      if (!e) return;
      const target = e.target instanceof Element ? e.target : null;

      const spot = target?.closest<HTMLElement>(".spotlight");
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
        spot.style.setProperty("--my", `${e.clientY - r.top}px`);
      }

      if (reduceMotion) return;

      const m = target?.closest<HTMLElement>("[data-magnetic]") ?? null;
      if (m !== magnet) resetMagnet();
      if (m) {
        magnet = m;
        const r = m.getBoundingClientRect();
        const dx = (e.clientX - (r.left + r.width / 2)) * 0.22;
        const dy = (e.clientY - (r.top + r.height / 2)) * 0.3;
        m.style.translate = `${dx.toFixed(1)}px ${dy.toFixed(1)}px`;
      }

      const t = target?.closest<HTMLElement>("[data-tilt]") ?? null;
      if (t !== tilt) resetTilt();
      if (t) {
        tilt = t;
        const r = t.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        t.style.transform = `perspective(1200px) rotateX(${(-py * 5).toFixed(2)}deg) rotateY(${(px * 7).toFixed(2)}deg) scale(1.01)`;
      }

      if (hero && depthEls.length) {
        const hr = hero.getBoundingClientRect();
        if (e.clientY < hr.bottom) {
          const nx = e.clientX / window.innerWidth - 0.5;
          const ny = (e.clientY - hr.top) / hr.height - 0.5;
          for (const el of depthEls) {
            const d = Number(el.dataset.depth) || 10;
            el.style.translate = `${(-nx * d).toFixed(1)}px ${(-ny * d).toFixed(1)}px`;
          }
        }
      }
    };

    const onMove = (e: PointerEvent) => {
      last = e;
      if (!frame) frame = requestAnimationFrame(apply);
    };
    const onLeave = () => {
      resetMagnet();
      resetTilt();
    };

    document.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return null;
}
