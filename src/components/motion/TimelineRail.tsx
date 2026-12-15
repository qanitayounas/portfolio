"use client";

import { useEffect, useRef } from "react";

/** Accent line that fills the experience timeline as it scrolls through the viewport. */
export function TimelineRail() {
  const fill = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = fill.current;
    const list = el?.parentElement?.parentElement;
    if (!el || !list) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = list.getBoundingClientRect();
      const anchor = window.innerHeight * 0.65;
      const p = Math.max(0, Math.min(1, (anchor - r.top) / r.height));
      el.style.transform = `scaleY(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <span className="absolute bottom-2 left-[7px] top-2 w-px bg-line" aria-hidden="true">
      <span
        ref={fill}
        className="absolute inset-0 origin-top scale-y-0 bg-gradient-to-b from-accent to-[#8b7bff] transition-transform duration-150 ease-out"
      />
    </span>
  );
}
