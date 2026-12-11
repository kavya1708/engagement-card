import { useEffect, useState } from "react";
import axios from "axios";
import { Heart, Loader2, Send } from "lucide-react";
import { toast } from "sonner";
import { event } from "@/data/event";
import FadeIn from "./FadeIn";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const CHOICES = [
  {
    value: "attending",
    title: "Joyfully Accepting",
    sub: "I'll be there in person",
    tid: "rsvp-attending-radio-option",
  },
  {
    value: "remote",
    title: "Sending Wishes from Afar",
    sub: "Celebrating with you in spirit",
    tid: "rsvp-remote-radio-option",
  },
];

export default function RsvpSection() {
  const [name, setName] = useState("");
  const [attendance, setAttendance] = useState("attending");
  const [wishes, setWishes] = useState("");
  const [busy, setBusy] = useState(false);
  const [wall, setWall] = useState({ total: 0, attending: 0, items: [] });

  const load = async () => {
    try {
      const { data } = await axios.get(`${API}/rsvp/list`);
      setWall(data);
    } catch {
      /* wall stays empty */
    }
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error("Please tell us your name");
      return;
    }
    setBusy(true);
    try {
      await axios.post(`${API}/rsvp`, {
        name: name.trim(),
        attendance,
        wishes: wishes.trim() || null,
      });
      toast.success("Your blessing has been received with joy");
      setWishes("");
      await load();
    } catch {
      toast.error("Something went wrong — please try again");
    } finally {
      setBusy(false);
    }
  };

  return (
    <section id="rsvp" className="relative px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-3xl">
        <FadeIn className="text-center">
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-mist/80">RSVP</p>
          <h2 className="mt-3 font-display text-3xl font-bold gold-text sm:text-4xl">Share Your Blessings</h2>
          <p className="mt-3 font-serif text-xl italic text-mist sm:text-2xl">Will you join us?</p>
        </FadeIn>

        <FadeIn delay={0.1}>
          <form onSubmit={submit} data-testid="rsvp-form" className="hairline glass mt-10 rounded-3xl p-6 sm:p-9">
            <label
              htmlFor="rsvp-name"
              className="block text-xs font-semibold uppercase tracking-[0.25em] text-mist/85"
            >
              Your name *
            </label>
            <input
              id="rsvp-name"
              data-testid="rsvp-guest-name-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Your full name"
              maxLength={80}
              className="hairline mt-3 w-full rounded-xl bg-jade-900/70 px-4 py-3.5 text-ivory outline-none transition-colors placeholder:text-dim/70 focus:border-gold/60"
            />

            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.25em] text-mist/85">Will you join us?</p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {CHOICES.map((c) => (
                <button
                  key={c.value}
                  type="button"
                  data-testid={c.tid}
                  aria-pressed={attendance === c.value}
                  onClick={() => setAttendance(c.value)}
                  className={`rounded-xl px-5 py-4 text-left transition-all duration-300 ${
                    attendance === c.value
                      ? "hairline-strong bg-gold/10 text-gold shadow-[inset_0_0_35px_rgba(212,175,55,0.08)]"
                      : "hairline bg-jade-900/60 text-mist hover:border-gold/40"
                  }`}
                >
                  <span className="block font-display text-base font-bold tracking-wide">{c.title}</span>
                  <span className={`mt-1 block text-sm ${attendance === c.value ? "text-gold/75" : "text-dim"}`}>
                    {c.sub}
                  </span>
                </button>
              ))}
            </div>

            <label
              htmlFor="rsvp-wishes"
              className="mt-7 block text-xs font-semibold uppercase tracking-[0.25em] text-mist/85"
            >
              A short wish or blessing for {event.couple.names} (optional)
            </label>
            <textarea
              id="rsvp-wishes"
              data-testid="rsvp-wishes-textarea"
              rows={3}
              value={wishes}
              maxLength={500}
              onChange={(e) => setWishes(e.target.value)}
              placeholder="Write your blessing…"
              className="hairline mt-3 w-full resize-none rounded-xl bg-jade-900/70 px-4 py-3.5 text-ivory outline-none transition-colors placeholder:text-dim/70 focus:border-gold/60"
            />

            <button
              type="submit"
              disabled={busy}
              data-testid="rsvp-submit-blessing-button"
              className="mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-gold-light via-gold-rich to-gold px-8 py-4 font-display text-sm font-bold uppercase tracking-[0.25em] text-ink transition-all duration-300 hover:shadow-[0_10px_40px_rgba(212,175,55,0.35)] hover:brightness-110 disabled:opacity-60 sm:w-max sm:px-12"
            >
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              {busy ? "Sending…" : "Send Wishes"}
            </button>
          </form>
        </FadeIn>

        <FadeIn delay={0.15} className="mt-14 text-center">
          <p className="flex items-center justify-center gap-2 text-xs uppercase tracking-[0.25em] text-mist/80">
            <Heart className="h-3.5 w-3.5 text-gold" />
            {wall.total} blessing{wall.total === 1 ? "" : "s"} received · {wall.attending} attending
          </p>
          {wall.items.length > 0 ? (
            <div className="mt-8 grid grid-cols-1 gap-4 text-left sm:grid-cols-2">
              {wall.items.slice(0, 6).map((r) => (
                <div key={r.id} className="hairline rounded-2xl bg-jade-800/50 p-5">
                  <p className="font-serif text-xl italic leading-relaxed text-ivory/90">
                    &ldquo;{r.wishes || "Blessings and best wishes to the couple!"}&rdquo;
                  </p>
                  <p className="mt-3 text-xs uppercase tracking-[0.18em] text-gold/85">
                    {r.name} · {r.attendance === "attending" ? "Attending" : "From afar"}
                  </p>
                </div>
              ))}
            </div>
          ) : (
            <p className="mt-6 font-serif text-xl italic text-mist/80">Be the first to bless the couple.</p>
          )}
        </FadeIn>
      </div>
    </section>
  );
}
