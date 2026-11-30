import { pillars } from "@/lib/data";

const statement =
  "We combine *biotechnology*, *engineered treatment systems* and *automation* to help communities and industries treat pollution, recover resources and build sustainable infrastructure.";

export default function About() {
  let on = false;
  const words = statement.split(" ").map((tok) => {
    const n = (tok.match(/\*/g) ?? []).length;
    const hi = on || n > 0;
    if (n === 1) on = !on;
    return { w: tok.replaceAll("*", ""), hi };
  });
  return (
    <section id="about" className="relative bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <p className="eyebrow text-forest-600"><span className="h-px w-8 bg-forest-600" /> 01 — What we do</p>

        <p data-statement className="font-display mt-8 max-w-6xl text-[clamp(1.9rem,4.6vw,4rem)] font-semibold leading-[1.12] tracking-[-0.025em]">
          {words.map(({ w, hi }, i) => (
            <span key={i} data-word className={`mr-[0.25em] inline-block ${hi ? "text-forest-600" : ""}`}>{w}</span>
          ))}
        </p>

        <ul className="mt-16 grid gap-px overflow-hidden rounded-3xl border border-forest-900/10 bg-forest-900/10 sm:grid-cols-2 lg:grid-cols-4 md:mt-24">
          {pillars.map((p) => (
            <li key={p.n} data-card className="group relative bg-paper p-7 transition duration-500 hover:bg-forest-700 md:p-8">
              <span className="font-display text-sm font-semibold text-gold-600 transition group-hover:text-gold-300">{p.n}</span>
              <h3 className="font-display mt-10 text-2xl font-bold tracking-tight transition group-hover:text-white md:mt-16">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink/60 transition group-hover:text-white/65">{p.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
