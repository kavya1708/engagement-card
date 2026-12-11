import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { event } from "@/data/event";
import FadeIn from "./FadeIn";

const split = (ms) => ({
  days: Math.floor(ms / 86400000),
  hours: Math.floor(ms / 3600000) % 24,
  minutes: Math.floor(ms / 60000) % 60,
  seconds: Math.floor(ms / 1000) % 60,
});

export default function CountdownTimer() {
  const target = new Date(event.startISO).getTime();
  const [left, setLeft] = useState(() => Math.max(0, target - Date.now()));

  useEffect(() => {
    const t = setInterval(() => setLeft(Math.max(0, target - Date.now())), 1000);
    return () => clearInterval(t);
  }, [target]);

  const u = split(left);
  const cards = [
    ["Days", u.days, "countdown-days-value"],
    ["Hrs", u.hours, "countdown-hours-value"],
    ["Min", u.minutes, "countdown-minutes-value"],
    ["Sec", u.seconds, "countdown-seconds-value"],
  ];

  return (
    <section data-testid="countdown-timer-container" className="relative px-6 py-24 text-center sm:py-28">
      <FadeIn>
        <p className="text-[11px] uppercase tracking-[0.4em] text-mist/70">The celebration begins in</p>
        <h2 className="mt-3 font-display text-2xl font-bold gold-text sm:text-3xl">Counting Down to the Celebration</h2>
      </FadeIn>

      <FadeIn delay={0.15} className="mx-auto mt-10 grid max-w-2xl grid-cols-4 gap-3 sm:gap-6">
        {cards.map(([label, value, tid]) => (
          <div key={label} className="hairline glass rounded-2xl px-1 py-5 sm:py-7">
            <div className="relative h-10 overflow-hidden sm:h-14">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={value}
                  data-testid={tid}
                  initial={{ y: 24, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -24, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 flex items-center justify-center font-display text-3xl font-bold tabular-nums gold-text sm:text-5xl"
                >
                  {String(value).padStart(2, "0")}
                </motion.span>
              </AnimatePresence>
            </div>
            <p className="mt-2 text-[11px] uppercase tracking-[0.3em] text-mist/70 sm:text-xs">{label}</p>
          </div>
        ))}
      </FadeIn>

      {left <= 0 && (
        <FadeIn delay={0.2}>
          <p className="mt-8 font-serif text-2xl italic text-gold">It&rsquo;s celebration time!</p>
        </FadeIn>
      )}
    </section>
  );
}
