import { allSolutions } from "@/lib/data";

export default function Marquee() {
  const row = allSolutions.map((s) => s.title);
  return (
    <div className="relative overflow-hidden bg-forest-700 py-4 text-white" aria-hidden>
      <div className="animate-marquee flex w-max whitespace-nowrap">
        {[0, 1].map((k) => (
          <ul key={k} className="flex shrink-0 items-center">
            {row.map((t) => (
              <li key={t + k} className="flex items-center text-lg font-semibold tracking-tight md:text-xl">
                <span className="px-6 md:px-8">{t}</span><span className="text-gold-400">✦</span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
