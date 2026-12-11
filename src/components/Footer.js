import { event } from "@/data/event";
import { Monogram } from "./Monogram";

export default function Footer() {
  return (
    <footer className="relative border-t border-gold/15 bg-gradient-to-b from-ink to-black/60 px-6 pb-14 pt-16 text-center">
      <Monogram className="mx-auto w-44" />
      <p className="mt-4 font-display text-sm font-bold uppercase tracking-[0.3em] gold-text">{event.hashtag}</p>
      <p className="mt-2 text-xs tracking-[0.2em] text-mist/60">
        {event.dateShort} · {event.venue.name}
      </p>
      <div className="mx-auto mt-8 h-px w-24 bg-gold/25" />
    </footer>
  );
}
