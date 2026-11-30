"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { href: "#about", label: "About" },
  { href: "#solutions", label: "Solutions" },
  { href: "#process", label: "Process" },
  { href: "#reach", label: "Reach" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      data-nav
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-forest-900/10 bg-white/80 py-2.5 shadow-sm backdrop-blur-md md:py-3"
          : "border-b border-transparent bg-transparent py-4 md:py-5"
      } px-4 md:px-8`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between" aria-label="Main">
        <a
          href="#top"
          aria-label="Organic121 home"
          className="relative flex items-center transition-transform duration-200 hover:scale-105"
        >
          <span
            className={`relative block transition-all duration-300 ${
              scrolled
                ? "h-12 w-[85px] sm:h-14 sm:w-[100px] md:h-16 md:w-[115px] lg:h-[72px] lg:w-[115px]"
                : "h-16 w-[100px] sm:h-20 sm:w-[125px] md:h-24 md:w-[150px] lg:h-[104px] lg:w-[162px]"
            }`}
          >
            <Image
              src="/images/logo.png"
              alt="Organic121 - Foresight + Research + Innovation"
              fill
              sizes="(max-width: 640px) 100px, (max-width: 768px) 125px, 162px"
              priority
              className="object-contain drop-shadow-sm"
            />
          </span>
        </a>
        <ul
          className={`hidden items-center gap-1.5 rounded-full border border-forest-900/15 transition-all duration-300 md:flex ${
            scrolled ? "bg-white/80 p-1.5 shadow-sm" : "bg-white/90 p-2 shadow-sm backdrop-blur-md"
          }`}
        >
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className={`rounded-full font-semibold text-forest-900/85 transition-colors hover:bg-forest-700/10 hover:text-forest-900 ${
                  scrolled ? "px-4 py-2 text-sm" : "px-5 py-2.5 text-base"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <a
            href="#enquire"
            className={`btn-green shadow-sm transition-all duration-300 ${
              scrolled ? "!px-5 !py-2.5 !text-sm" : "!px-6 !py-3 !text-base"
            }`}
          >
            Enquire <ArrowUpRight size={18} />
          </a>
          <button
            className="grid h-11 w-11 place-items-center rounded-full bg-forest-700/10 text-forest-900 md:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
      {open && (
        <ul className="mx-auto mt-2 max-w-6xl space-y-2 rounded-3xl border border-forest-900/10 bg-white/95 p-3 shadow-xl backdrop-blur-xl md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl border border-forest-900/15 bg-white/80 px-5 py-3.5 text-lg font-semibold text-forest-900 transition hover:border-forest-700 hover:bg-forest-700/10"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
