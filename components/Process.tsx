import { timeline } from "@/lib/data";

export default function Process() {
  return (
    <section id="process" className="relative isolate overflow-hidden bg-mist py-24 text-ink md:py-36">
      <div aria-hidden className="absolute -right-40 top-20 -z-10 h-[500px] w-[500px] rounded-full bg-gold-400/20 blur-[130px]" />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 md:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <p className="eyebrow text-gold-600"><span className="h-px w-8 bg-gold-600" /> 03 — How we work</p>
          <h2 className="font-display-tight mt-6 text-forest-900 text-[clamp(2.4rem,4.6vw,4rem)]">
            <span className="block overflow-hidden pb-[0.08em]"><span data-line className="block">From concept</span></span>
            <span className="block overflow-hidden pb-[0.08em]"><span data-line className="text-gold-grad block">to operations.</span></span>
          </h2>
          <p className="mt-6 max-w-md text-lg text-ink/60">One accountable team across nine stages, from the first site visit to long-term plant performance.</p>
          <p className="mt-8 max-w-md border-l-2 border-gold-500 pl-4 text-sm text-ink/55">
            Project configuration and resource-recovery outputs depend on feedstock testing and feasibility.
          </p>
        </div>

        <div className="relative" data-process>
          <span className="absolute bottom-6 left-[27px] top-6 w-px bg-forest-900/15" aria-hidden />
          <span data-progress className="absolute bottom-6 left-[27px] top-6 w-px origin-top bg-gradient-to-b from-gold-500 to-forest-600" aria-hidden />
          <ol className="space-y-4">
            {timeline.map(({ label, desc, icon: Icon }, i) => (
              <li key={label} data-step className="relative flex gap-5 md:gap-6">
                <span className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border border-forest-900/15 bg-white text-forest-700 shadow-md"><Icon size={22} /></span>
                <div className="flex-1 rounded-3xl border border-forest-900/10 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-gold-500/50 hover:shadow-card md:p-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-xl font-bold tracking-tight text-forest-900 md:text-2xl">{label}</h3>
                    <span className="font-display text-sm font-semibold text-gold-600">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink/60 md:text-base">{desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
