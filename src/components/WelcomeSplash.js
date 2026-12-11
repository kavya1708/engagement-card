import { motion } from "framer-motion";
import { event } from "@/data/event";

export default function WelcomeSplash({ onOpen }) {
  return (
    <motion.div
      data-testid="welcome-splash"
      className="fixed inset-0 z-[60] flex flex-col items-center justify-center overflow-hidden bg-ink px-6"
      exit={{ opacity: 0, filter: "blur(6px)" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <motion.div
        initial={{ opacity: 0, y: 26 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center text-center"
      >
        <img
          src={event.ganesha}
          alt="Shri Ganesha emblem"
          className="h-16 w-16 rounded-full object-cover object-center ring-1 ring-gold/30 sm:h-20 sm:w-20"
        />
        <p className="mt-4 font-deva text-base text-gold sm:text-lg">{event.shloka}</p>
        <div className="mt-4 h-px w-16 bg-gold/40" />
        <p className="mt-8 font-serif text-2xl italic text-gold sm:text-3xl">You are warmly invited</p>
        <button
          type="button"
          data-testid="welcome-open-button"
          onClick={onOpen}
          className="mt-10 rounded-full bg-gradient-to-r from-gold-light via-gold-rich to-gold px-10 py-4 font-display text-sm font-bold uppercase tracking-[0.3em] text-ink shadow-[0_12px_40px_rgba(212,175,55,0.3)] transition-all duration-300 hover:brightness-110 sm:px-12"
        >
          Tap to Open Invitation
        </button>
        <p className="mt-8 text-[11px] uppercase tracking-[0.35em] text-mist/70">{event.hashtag}</p>
      </motion.div>
    </motion.div>
  );
}
