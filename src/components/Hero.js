import { motion } from "framer-motion";
import { event } from "@/data/event";

const revealLine = {
  hidden: { y: "112%", rotate: 2.5 },
  show: (i) => ({
    y: "0%",
    rotate: 0,
    transition: { duration: 1.15, ease: [0.22, 1, 0.36, 1], delay: 0.18 + i * 0.13 },
  }),
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.55 + i * 0.11 },
  }),
};

export default function Hero({ started }) {
  const anim = started ? "show" : "hidden";

  return (
    <section
      data-testid="hero-section"
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 pb-24 pt-10"
    >
      <motion.div className="relative z-10 flex max-w-3xl flex-col items-center text-center">
        <motion.img
          variants={fadeUp}
          custom={0}
          initial="hidden"
          animate={anim}
          src={event.ganesha}
          alt="Shri Ganesha emblem"
          className="h-16 w-16 rounded-full ring-1 ring-gold/30 sm:h-20 sm:w-20"
        />

        <motion.p variants={fadeUp} custom={0.4} initial="hidden" animate={anim} className="mt-3 font-deva text-lg text-gold sm:text-xl">
          {event.shloka}
        </motion.p>

        <motion.p variants={fadeUp} custom={1} initial="hidden" animate={anim} className="mt-5 font-display text-xs font-semibold uppercase tracking-[0.35em] text-mist/90 sm:text-sm">
          {event.hostsLine}
        </motion.p>

        <motion.div variants={fadeUp} custom={2} initial="hidden" animate={anim} className="mt-3 space-y-0.5">
          {event.hosts.map((h) => (
            <p key={h} className="font-serif text-lg text-mist sm:text-2xl">
              {h}
            </p>
          ))}
        </motion.div>

        <motion.p variants={fadeUp} custom={3} initial="hidden" animate={anim} className="mt-9 font-serif text-2xl italic text-gold sm:text-3xl">
          We&rsquo;re getting engaged
        </motion.p>

        <h1 className="mt-1 font-display font-black uppercase leading-[1.02] tracking-wide">
          <span className="block overflow-hidden py-1">
            <motion.span variants={revealLine} custom={0} initial="hidden" animate={anim} className="block text-4xl gold-text sm:text-6xl lg:text-7xl">
              {event.couple.first}
            </motion.span>
          </span>
          <span className="block overflow-hidden py-1">
            <motion.span variants={revealLine} custom={1} initial="hidden" animate={anim} className="block font-serif text-3xl font-medium normal-case italic text-ivory/90 sm:text-5xl lg:text-6xl">
              &
            </motion.span>
          </span>
          <span className="block overflow-hidden py-1">
            <motion.span variants={revealLine} custom={2} initial="hidden" animate={anim} className="block text-4xl gold-text sm:text-6xl lg:text-7xl">
              {event.couple.second}
            </motion.span>
          </span>
        </h1>

        <motion.p variants={fadeUp} custom={4} initial="hidden" animate={anim} className="mt-7 font-serif text-xl italic text-mist sm:text-2xl">
          {event.tagline}
        </motion.p>

        <motion.div variants={fadeUp} custom={5} initial="hidden" animate={anim} className="hairline glass mt-6 rounded-full px-6 py-3">
          <p className="text-xs tracking-[0.18em] text-ivory sm:text-sm">
            {event.dateLabel.toUpperCase()} · {event.timeLabel.toUpperCase()}
          </p>
        </motion.div>

        <motion.p
          variants={fadeUp}
          custom={5.5}
          initial="hidden"
          animate={anim}
          className="mt-7 whitespace-nowrap font-serif text-[clamp(1.7rem,7vw,3rem)] italic leading-tight text-gold/95"
        >
          With love, Kavya &amp; Kashvi
        </motion.p>

        <motion.p variants={fadeUp} custom={6} initial="hidden" animate={anim} className="mt-4 text-sm font-semibold tracking-[0.3em] gold-text sm:text-base">
          {event.hashtag}
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={started ? { opacity: 1 } : {}}
        transition={{ delay: 2.3, duration: 1 }}
        className="absolute bottom-7 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-[11px] uppercase tracking-[0.35em] text-mist/80">Scroll</span>
        <div className="h-10 w-px overflow-hidden bg-gold/15">
          <motion.div
            className="h-1/2 w-px bg-gold"
            animate={{ y: ["-100%", "230%"] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
