import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { event } from "@/data/event";
import { Monogram, WaxSeal } from "./Monogram";

const SPARKLES = [
  [22, 30], [38, 20], [50, 28], [62, 18], [76, 32], [30, 42], [44, 38], [58, 42], [70, 26], [50, 14],
];

export default function EnvelopeCover({ onOpen }) {
  const [broken, setBroken] = useState(false);
  const [flap, setFlap] = useState(false);
  const opened = useRef(false);

  useEffect(() => {
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      window.__lenis?.start();
      document.body.style.overflow = "";
    };
  }, []);

  const open = () => {
    if (opened.current) return;
    opened.current = true;
    setBroken(true);
    confetti({
      particleCount: 90,
      spread: 75,
      origin: { y: 0.4 },
      colors: ["#D4AF37", "#E2C374", "#FBF1C9"],
      scalar: 0.8,
      ticks: 180,
      zIndex: 9999,
    });
    setTimeout(() => setFlap(true), 450);
    setTimeout(onOpen, 1500);
  };

  return (
    <motion.div
      data-testid="envelope-cover-container"
      role="button"
      aria-label="Tap to open the invitation"
      onClick={open}
      className="fixed inset-0 z-50 flex cursor-pointer flex-col items-center justify-center overflow-hidden px-6 py-10"
      exit={{ opacity: 0, y: "-7%", scale: 1.05, filter: "blur(6px)" }}
      transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        animate={
          broken
            ? { opacity: 1, y: -8, scale: 1.03, transition: { duration: 0.9, delay: 0.55, ease: [0.22, 1, 0.36, 1] } }
            : { opacity: 1, y: 0, scale: 1, transition: { duration: 1.1, delay: 0.3, ease: [0.22, 1, 0.36, 1] } }
        }
        className="relative w-full max-w-[400px]"
        style={{ perspective: 1400 }}
      >
        <div className="deckle relative aspect-[3/4] overflow-hidden rounded-xl bg-jade-900 shadow-[0_40px_90px_rgba(0,0,0,0.6)]">
          <div className="absolute inset-x-0 bottom-0 flex h-[68%] flex-col items-center justify-between px-7 pb-4 pt-12 text-center">
            <div>
              <img
                src={event.ganesha}
                alt="Shri Ganesha emblem"
                className="mx-auto h-11 w-11 rounded-full object-cover object-center ring-1 ring-gold/30"
              />
              <p className="mt-1.5 font-deva text-sm leading-relaxed text-gold sm:text-base">{event.shloka}</p>
              <div className="mx-auto mt-1.5 h-px w-12 bg-gold/40" />
            </div>
            <div className="space-y-0">
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-mist/90">{event.hostsLine}</p>
              {event.hosts.map((h) => (
                <p key={h} className="font-serif text-base leading-snug text-ivory sm:text-lg">
                  {h}
                </p>
              ))}
              <p className="pt-0.5 font-serif text-sm italic text-gold">{event.hostsSubLine}</p>
            </div>
            <div>
              <Monogram className="mx-auto mb-0.5 w-20" />
              <p className="mx-auto max-w-[260px] font-serif text-sm italic leading-snug text-mist sm:text-base">
                {event.tagline}
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-mist/85">{event.dateLabel}</p>
            </div>
          </div>
        </div>

        <motion.div
          aria-hidden
          className="absolute inset-x-0 top-0 z-10 h-[34%] origin-top bg-gradient-to-b from-jade-700 via-jade-800 to-jade-900 [clip-path:polygon(0_0,100%_0,50%_100%)]"
          style={{ backfaceVisibility: "hidden" }}
          initial={{ rotateX: 0 }}
          animate={{ rotateX: flap ? -175 : 0 }}
          transition={{ duration: 1.1, ease: [0.65, 0, 0.35, 1] }}
        >
          <div className="absolute inset-x-6 bottom-0 h-px bg-gold/50" />
        </motion.div>

        <motion.button
          type="button"
          data-testid="wax-seal-open-button"
          aria-label="Break the seal and open the invitation"
          onClick={(e) => {
            e.stopPropagation();
            open();
          }}
          className="absolute left-1/2 top-[34%] z-20 cursor-pointer outline-none"
          style={{ x: "-50%", y: "-50%" }}
          initial={{ scale: 0, rotate: -30, opacity: 0 }}
          animate={
            broken
              ? { scale: 1.35, rotate: 18, opacity: 0 }
              : { scale: [0, 1.08, 1], rotate: 0, opacity: 1 }
          }
          transition={
            broken
              ? { duration: 0.45, ease: "easeIn" }
              : { duration: 0.9, delay: 0.75, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <WaxSeal className="h-20 w-20 drop-shadow-[0_16px_38px_rgba(0,0,0,0.65)] sm:h-24 sm:w-24" />
        </motion.button>

        {SPARKLES.map(([x, y], i) => (
          <motion.span
            key={i}
            aria-hidden
            className="absolute z-30 h-1.5 w-1.5 rounded-full bg-gold shadow-[0_0_10px_2px_rgba(226,195,116,0.6)]"
            style={{ left: `${x}%`, top: `${y}%` }}
            initial={{ opacity: 0, scale: 0, y: 0 }}
            animate={
              broken
                ? {
                    opacity: [0, 1, 0],
                    scale: [0, 1.4, 0.3],
                    y: [-10, -46 - (i % 5) * 12],
                  }
                : {}
            }
            transition={{ duration: 1.2, delay: 0.5 + i * 0.05, ease: "easeOut" }}
          />
        ))}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: broken ? 0 : 1 }}
        transition={{ delay: broken ? 0 : 1.7, duration: 0.6 }}
        className="relative mt-9 flex items-center gap-3 text-gold"
      >
        <span className="h-px w-8 bg-gold/40" />
        <span className="text-xs uppercase tracking-[0.45em] animate-glow-pulse">Tap to open</span>
        <span className="h-px w-8 bg-gold/40" />
      </motion.div>
    </motion.div>
  );
}
