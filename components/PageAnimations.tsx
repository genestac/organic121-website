"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

export default function PageAnimations() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.toArray;

      // Smooth scrolling, driven by the GSAP ticker so ScrollTrigger stays in sync
      const lenis = new Lenis({ lerp: 0.09, anchors: true });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);

      // Hero intro
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from("[data-nav] nav", { y: -40, autoAlpha: 0, duration: 0.8 })
        .from("[data-hero]", { y: 28, autoAlpha: 0, stagger: 0.1, duration: 0.8 }, "-=0.4")
        .from("[data-hero-line]", { yPercent: 115, duration: 1.1, stagger: 0.12 }, "-=1.2")
        .from("[data-hero-visual] > div", { y: 60, autoAlpha: 0, scale: 0.94, stagger: 0.15, duration: 1 }, "-=1");

      // Section headlines
      q<HTMLElement>("section:not(#top)").forEach((sec) => {
        const lines = sec.querySelectorAll("[data-line]");
        if (lines.length)
          gsap.from(lines, { yPercent: 115, duration: 1, stagger: 0.12, ease: "power3.out", scrollTrigger: { trigger: lines[0], start: "top 88%", once: true } });
      });

      // Statement: words light up as you scroll
      gsap.fromTo("[data-word]", { opacity: 0.15 }, { opacity: 1, stagger: 0.06, ease: "none",
        scrollTrigger: { trigger: "[data-statement]", start: "top 82%", end: "bottom 50%", scrub: true } });

      // Cards rise in batches
      gsap.set("[data-card]", { autoAlpha: 0, y: 50 });
      ScrollTrigger.batch("[data-card]", {
        start: "top 90%", once: true,
        onEnter: (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 0.9, stagger: 0.12, ease: "power3.out", overwrite: true }),
      });

      // Process: progress line + steps
      const proc = document.querySelector("[data-process]");
      if (proc) {
        gsap.fromTo("[data-progress]", { scaleY: 0 }, { scaleY: 1, ease: "none", scrollTrigger: { trigger: proc, start: "top 60%", end: "bottom 70%", scrub: true } });
        gsap.set("[data-step]", { autoAlpha: 0, x: 40 });
        ScrollTrigger.batch("[data-step]", { start: "top 88%", once: true,
          onEnter: (els) => gsap.to(els, { autoAlpha: 1, x: 0, stagger: 0.1, duration: 0.8, ease: "power3.out" }) });
      }

      // Parallax inside image frames
      q<HTMLElement>("[data-speed]").forEach((el) =>
        gsap.to(el, { yPercent: -Number(el.dataset.speed) * 100, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } })
      );

      // Ambient float
      q<HTMLElement>("[data-float]").forEach((el, i) =>
        gsap.to(el, { y: i % 2 ? -16 : 16, x: i % 2 ? 10 : -10, duration: 3.5 + i * 0.6, yoyo: true, repeat: -1, ease: "sine.inOut" })
      );

      // Hero pointer depth (desktop only)
      const visual = document.querySelector<HTMLElement>("[data-hero-visual]");
      const fine = window.matchMedia("(hover:hover) and (pointer:fine)").matches;
      const onMove = (e: PointerEvent) => {
        const nx = e.clientX / window.innerWidth - 0.5, ny = e.clientY / window.innerHeight - 0.5;
        q<HTMLElement>("[data-depth]").forEach((el) => {
          const d = Number(el.dataset.depth);
          gsap.to(el, { x: nx * d, y: ny * d, duration: 0.9, ease: "power3.out", overwrite: "auto" });
        });
      };
      const arm = window.setTimeout(() => { if (visual && fine) window.addEventListener("pointermove", onMove); }, 2500);

      return () => {
        window.clearTimeout(arm);
        window.removeEventListener("pointermove", onMove);
        gsap.ticker.remove(tick);
        lenis.destroy();
      };
    });

    return () => mm.revert();
  }, []);

  return null;
}
