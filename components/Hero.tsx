import Image from "next/image";
import { ArrowRight, Droplets, Recycle, Zap, Wind } from "lucide-react";
import WordSwap from "./WordSwap";

const focus = [
  { icon: Droplets, label: "Water" },
  { icon: Recycle, label: "Waste" },
  { icon: Zap, label: "Energy" },
  { icon: Wind, label: "Climate" },
];

export default function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-white text-ink"
    >
      {/* ambient background */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div
          data-float
          className="absolute -left-40 top-10 h-[520px] w-[520px] rounded-full bg-forest-500/15 blur-[120px]"
        />
        <div
          data-float
          className="absolute -right-32 top-1/3 h-[460px] w-[460px] rounded-full bg-gold-400/25 blur-[120px]"
        />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(#0f4222_1px,transparent_1px),linear-gradient(90deg,#0f4222_1px,transparent_1px)] [background-size:56px_56px] [mask-image:radial-gradient(70%_60%_at_50%_30%,#000,transparent)]" />
      </div>

      <div className="mx-auto grid max-w-[92rem] gap-10 px-5 pb-20 pt-28 md:px-8 lg:grid-cols-[0.88fr_1.22fr] lg:items-center lg:gap-14 lg:pb-24 lg:pt-36 mt-14">
        <div>
          <p
            data-hero
            className="eyebrow glass rounded-full px-4 py-2 text-forest-700"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-gold-500" /> Foresight
            + Research + Innovation
          </p>

          <h1 className="font-display-tight mt-7 text-forest-900 text-[clamp(2.6rem,11vw,3.6rem)] sm:text-[clamp(3rem,8vw,5rem)] lg:text-[clamp(3.2rem,5.6vw,5.4rem)]">
            <span className="block overflow-hidden pb-[0.08em]">
              <span data-hero-line className="block whitespace-nowrap">
                Engineering a
              </span>
            </span>
            <span className="block overflow-hidden pb-[0.08em]">
              <span
                data-hero-line
                className="text-gold-grad block whitespace-nowrap"
              >
                cleaner future.
              </span>
            </span>
          </h1>

          <p
            data-hero
            className="mt-6 text-xl font-semibold text-forest-800 md:text-2xl"
          >
            Environmental solutions for <WordSwap />
          </p>
          <p
            data-hero
            className="mt-4 max-w-xl text-base leading-relaxed text-ink/65 md:text-lg"
          >
            Biotechnology, engineered treatment systems and automation,
            delivered across India and the world.
          </p>

          <div data-hero className="mt-9 flex flex-wrap gap-3">
            <a href="#enquire" className="btn-green">
              Start a project <ArrowRight size={16} />
            </a>
            <a href="#solutions" className="btn-ghost">
              Explore solutions
            </a>
          </div>

          <ul data-hero className="mt-12 flex flex-wrap gap-2.5">
            {focus.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="glass flex items-center gap-2 rounded-full py-2 pl-3 pr-4 text-sm font-semibold text-forest-800"
              >
                <Icon size={16} className="text-forest-600" /> {label}
              </li>
            ))}
          </ul>
        </div>

        {/* visual stack */}
        <div className="relative mx-auto w-full lg:max-w-none" data-hero-visual>
          <div
            data-depth="14"
            className="relative w-full aspect-[1024/543] overflow-hidden rounded-[2rem] border-4 border-white shadow-[0_40px_90px_-30px_rgba(15,66,34,.55)] md:rounded-[2.5rem]"
          >
            <Image
              src="/images/hero-strip.jpg"
              alt="Organic121 engineers overlooking modern wastewater and renewable bioenergy facility"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, (max-width: 1440px) 60vw, 850px"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
