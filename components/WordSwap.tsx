"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

const words = ["water.", "waste.", "energy.", "climate."];

export default function WordSwap() {
  const el = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const n = words.length + 1;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ repeat: -1, delay: 2 });
      for (let k = 1; k < n; k++) tl.to(el.current, { yPercent: -(100 / n) * k, duration: 0.8, ease: "power3.inOut" }, "+=1.6");
      tl.set(el.current, { yPercent: 0 });
    });
    return () => ctx.revert();
  }, []);
  return (
    <span className="relative inline-block h-[1.3em] overflow-hidden align-bottom">
      <span ref={el} className="block">
        {[...words, words[0]].map((w, i) => (
          <span key={i} className="text-gold-grad block h-[1.3em] font-semibold" aria-hidden={i > 0}>{w}</span>
        ))}
      </span>
    </span>
  );
}
