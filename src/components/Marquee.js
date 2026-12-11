import { marqueeItems } from "@/data/event";

export default function Marquee() {
  const row = [...marqueeItems, ...marqueeItems];
  return (
    <div
      aria-label="Aarav and Meera engagement highlights"
      className="group relative overflow-hidden border-y border-gold/15 bg-jade-900/60 py-5"
    >
      <div className="animate-marquee flex w-max items-center gap-10 whitespace-nowrap group-hover:[animation-play-state:paused]">
        {row.map((item, i) => (
          <span key={i} aria-hidden={i >= marqueeItems.length} className="flex items-center gap-10">
            <span className="font-serif text-lg italic text-mist/90 sm:text-xl">{item}</span>
            <span className="text-xs text-gold/70">✦</span>
          </span>
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-ink to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-ink to-transparent sm:w-28" />
    </div>
  );
}
