"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ArrowUpRight } from "lucide-react";
import { tabs, allSolutions, type Solution } from "@/lib/data";

const spans = [
  "lg:col-span-7",
  "lg:col-span-5",
  "lg:col-span-5",
  "lg:col-span-7",
  "lg:col-span-6",
  "lg:col-span-6",
];

function enquire(title: string) {
  window.dispatchEvent(new CustomEvent("enquire:select", { detail: title }));
  document.getElementById("enquire")?.scrollIntoView({ behavior: "smooth" });
}

function Card({ s, className, priority }: { s: Solution; className: string; priority?: boolean }) {
  const Icon = s.icon;
  return (
    <article
      data-sol
      className={`group relative isolate flex min-h-[320px] flex-col justify-between overflow-hidden rounded-[2rem] border border-forest-900/10 bg-forest-950 p-6 text-white shadow-card transition-all duration-500 hover:-translate-y-1 hover:border-gold-500/50 hover:shadow-2xl md:min-h-[360px] md:p-7 ${className}`}
    >
      <Image
        src={`/images/${s.img}.jpg`}
        alt={s.title}
        fill
        priority={priority}
        sizes="(max-width:1024px) 100vw, 720px"
        className="-z-20 object-cover transition duration-700 ease-out group-hover:scale-105"
      />
      {/* Top subtle shadow for icon contrast */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/50 to-transparent -z-10"
      />
      {/* Bottom deep gradient specifically behind text so photo is 100% clear at top and text is razor sharp */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-black/40 via-black/20 to-transparent -z-10"
      />

      <div className="flex items-center justify-between">
        <span className="grid h-12 w-12 place-items-center rounded-2xl border border-white/20 bg-forest-950/80 text-gold-300 shadow-md">
          <Icon size={22} />
        </span>
        <span className="rounded-full border border-white/20 bg-forest-950/80 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-gold-300 shadow-sm">
          {s.group}
        </span>
      </div>

      <div className="relative z-10 pt-6">
        <h3 className="font-display text-2xl font-bold leading-tight tracking-tight text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] md:text-[1.7rem]">
          {s.title}
        </h3>
        <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-white/95 drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] md:text-base">
          {s.desc}
        </p>
        <button
          onClick={() => enquire(s.title)}
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-forest-950/85 px-4 py-2.5 text-xs font-semibold text-white shadow-md transition duration-300 hover:border-gold-400 hover:bg-gold-400 hover:text-forest-950"
        >
          Enquire about this <ArrowUpRight size={14} />
        </button>
      </div>
    </article>
  );
}

export default function Solutions() {
  const [tab, setTab] = useState(0);
  const grid = useRef<HTMLDivElement>(null);
  const cur = tabs[tab];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-sol]",
        { y: 24, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.45, stagger: 0.05, ease: "power2.out" }
      );
      gsap.fromTo(
        "[data-tabcopy]",
        { y: 14, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.35, stagger: 0.04, ease: "power2.out" }
      );
    }, grid);
    return () => ctx.revert();
  }, [tab]);

  return (
    <section id="solutions" className="relative bg-paper pb-24 md:pb-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="eyebrow text-forest-600">
              <span className="h-px w-8 bg-forest-600" /> 02 — Solutions
            </p>
            <h2 className="font-display-tight mt-6 max-w-3xl text-[clamp(2.2rem,5.6vw,4.6rem)]">
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-line className="block">
                  One partner for
                </span>
              </span>
              <span className="block overflow-hidden pb-[0.08em]">
                <span data-line className="block text-forest-600">
                  {allSolutions.length} environmental solutions.
                </span>
              </span>
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Focus areas"
            className="relative z-20 flex w-full gap-1 self-start rounded-full bg-forest-700/10 p-1.5 sm:w-auto lg:self-end"
          >
            {tabs.map((t, i) => (
              <button
                key={t.key}
                type="button"
                role="tab"
                aria-selected={tab === i}
                onClick={() => setTab(i)}
                className={`cursor-pointer flex-1 whitespace-nowrap rounded-full px-4 py-2.5 text-sm font-semibold transition duration-300 sm:flex-none sm:px-6 ${
                  tab === i
                    ? "bg-forest-700 text-white shadow-lg"
                    : "text-forest-900/70 hover:bg-forest-700/10 hover:text-forest-900"
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div ref={grid} key={cur.key}>
          <div className="mt-10 grid gap-3 border-b border-forest-900/10 pb-8 md:grid-cols-[1fr_1.2fr] md:gap-10">
            <div data-tabcopy>
              <p className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                {cur.kicker}
              </p>
              <p className="mt-2 text-lg font-semibold text-gold-600">
                {cur.tag}
              </p>
            </div>
            <p data-tabcopy className="self-end text-lg text-ink/60">
              {cur.intro}
            </p>
          </div>

          <div className="mt-8 grid gap-4 lg:grid-cols-12">
            {cur.items.map((s, i) => (
              <Card key={s.id} s={s} className={spans[i % spans.length]} />
            ))}
          </div>

          
        </div>
      </div>
    </section>
  );
}
