import { ArrowUpRight, Globe2, MapPinned } from "lucide-react";

export default function Reach() {
  return (
    <section id="reach" className="bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="eyebrow text-forest-600"><span className="h-px w-8 bg-forest-600" /> 04 — Where we work</p>
        <h2 className="font-display-tight mt-6 max-w-4xl text-[clamp(2.2rem,5.4vw,4.6rem)]">
          <span className="block overflow-hidden pb-[0.08em]"><span data-line className="block">Local delivery,</span></span>
          <span className="block overflow-hidden pb-[0.08em]"><span data-line className="block text-forest-600">global reach.</span></span>
        </h2>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          <article data-card className="relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[2rem] bg-forest-700 p-8 text-white md:p-10">
            <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-gold-500/25 blur-3xl" />
            <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-white/15 text-gold-300"><MapPinned size={26} /></span>
            <div className="relative">
              <p className="eyebrow text-gold-300">India</p>
              <h3 className="font-display mt-3 text-3xl font-bold leading-tight tracking-tight md:text-4xl">End-to-end project delivery</h3>
              <p className="mt-3 text-white/75">Consultancy, supply, EPC and O&amp;M under one roof, plus selected BOOT projects.</p>
            </div>
          </article>

          <article data-card className="relative flex min-h-[340px] flex-col justify-between overflow-hidden rounded-[2rem] border border-forest-900/10 bg-white p-8 md:p-10">
            <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-lime-300/40 blur-3xl" />
            <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-forest-700 text-white"><Globe2 size={26} /></span>
            <div className="relative">
              <p className="eyebrow text-forest-600">International</p>
              <h3 className="font-display mt-3 text-3xl font-bold leading-tight tracking-tight md:text-4xl">Consultancy, modular systems, technology supply</h3>
              <p className="mt-3 text-ink/60">Delivered with local partnerships.</p>
            </div>
          </article>
        </div>

        <div data-card className="mt-4 flex flex-col items-start justify-between gap-4 rounded-[2rem] bg-gold-400 p-8 text-forest-950 sm:flex-row sm:items-center md:p-10">
          <div>
            <h3 className="font-display text-2xl font-bold tracking-tight md:text-3xl">Let’s build your next environmental project.</h3>
            <p className="mt-1 text-sm text-forest-950/70">Specialist technologies are offered subject to feasibility, partner scope and local approvals.</p>
          </div>
          <a href="#enquire" className="inline-flex shrink-0 items-center gap-2 rounded-full bg-forest-700 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-forest-900">Send an enquiry <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}
