import { CalendarDays, Clock, Copy, MapPin, Navigation, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { event } from "@/data/event";
import FadeIn from "./FadeIn";

function Card({ children, className = "" }) {
  return (
    <div
      className={`hairline group relative h-full overflow-hidden rounded-2xl bg-jade-800/60 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-gold/45 hover:shadow-[0_18px_50px_rgba(0,0,0,0.45)] ${className}`}
    >
      {children}
    </div>
  );
}

function Label({ icon: Icon, children }) {
  return (
    <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-mist/80">
      <Icon className="h-3.5 w-3.5 text-gold" strokeWidth={1.75} />
      {children}
    </p>
  );
}

export default function EventDetails() {
  const { venue, dress } = event;

  const copyVenue = async () => {
    try {
      await navigator.clipboard.writeText(`${venue.name}, ${venue.area}`);
      toast.success("Venue copied to clipboard");
    } catch {
      toast.error("Could not copy — long-press to copy instead");
    }
  };

  return (
    <section id="celebration" className="relative px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <FadeIn className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-mist/80">Join us</p>
          <h2 className="mt-3 font-display text-3xl font-bold gold-text sm:text-4xl">The Celebration</h2>
          <p className="mt-3 font-serif text-xl italic text-mist sm:text-2xl">with the blessings of our families</p>
        </FadeIn>

        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2">
          <FadeIn>
            <Card className="flex flex-col justify-between gap-6 !p-6 sm:!p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Label icon={CalendarDays}>Date &amp; Time</Label>
                  <p className="mt-4 font-display text-2xl font-bold text-ivory sm:text-3xl">{event.dateLabel}</p>
                  <p className="mt-2 flex items-center gap-2 text-base text-mist">
                    <Clock className="h-4 w-4 text-gold" /> {event.timeLabel}
                  </p>
                </div>
                <Sparkles className="h-6 w-6 shrink-0 animate-floaty text-gold/50" />
              </div>
              <a
                href={event.calUrl}
                target="_blank"
                rel="noreferrer"
                data-testid="add-to-calendar-button"
                className="inline-flex w-max items-center gap-2 rounded-full bg-gold/15 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold transition-all duration-300 hover:bg-gold hover:text-ink"
              >
                <CalendarDays className="h-4 w-4" /> Add to calendar
              </a>
            </Card>
          </FadeIn>

          <FadeIn delay={0.05}>
            <Card className="!p-6 sm:!p-8">
              <Label icon={MapPin}>Venue</Label>
              <p className="mt-4 font-display text-xl font-bold text-ivory sm:text-2xl">{venue.name}</p>
              <p className="mt-1.5 font-serif text-lg italic text-gold/95">{venue.area}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={copyVenue}
                  data-testid="copy-venue-address-button"
                  className="hairline inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm tracking-wide text-mist transition-colors hover:border-gold/50 hover:text-gold"
                >
                  <Copy className="h-3.5 w-3.5 text-gold" /> Copy venue
                </button>
                <a
                  href={venue.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  data-testid="google-maps-directions-link"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-gold-light via-gold-rich to-gold px-5 py-2.5 text-xs font-bold uppercase tracking-[0.15em] text-ink transition-all duration-300 hover:shadow-[0_10px_35px_rgba(212,175,55,0.35)] hover:brightness-110"
                >
                  <Navigation className="h-3.5 w-3.5" /> Get directions
                </a>
              </div>
            </Card>
          </FadeIn>

          <FadeIn delay={0.1} className="md:col-span-2">
            <Card className="flex flex-col items-start gap-3 !p-6 sm:flex-row sm:items-center sm:justify-between sm:!p-8">
              <div>
                <Label icon={Sparkles}>Dress code</Label>
                <p className="mt-3 font-serif text-2xl italic text-gold sm:text-3xl">{dress.code}</p>
              </div>
              <Sparkles className="hidden h-6 w-6 animate-floaty text-gold/50 sm:block" />
            </Card>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
