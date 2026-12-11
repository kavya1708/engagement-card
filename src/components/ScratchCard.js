import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { event } from "@/data/event";
import { Monogram } from "./Monogram";
import FadeIn from "./FadeIn";

function GoldFoil({ onReveal }) {
  const canvasRef = useRef(null);
  const state = useRef({ drawing: false, last: null, moves: 0, done: false });

  const paint = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || !canvas.parentElement) return;
    const ctx = canvas.getContext("2d");
    const rect = canvas.parentElement.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const w = rect.width;
    const h = rect.height;

    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, "#f3d98a");
    g.addColorStop(0.28, "#d4af37");
    g.addColorStop(0.55, "#a8821c");
    g.addColorStop(0.8, "#e6c15c");
    g.addColorStop(1, "#c29a2e");
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);

    ctx.save();
    ctx.globalAlpha = 0.13;
    ctx.fillStyle = "#fff7d6";
    for (let x = -h; x < w + h; x += 92) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 26, 0);
      ctx.lineTo(x + 26 - h * 0.55, h);
      ctx.lineTo(x - h * 0.55, h);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    let seed = 7;
    const rnd = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    ctx.save();
    for (let i = 0; i < 340; i++) {
      ctx.globalAlpha = 0.05 + rnd() * 0.12;
      ctx.fillStyle = rnd() > 0.5 ? "#fffbe6" : "#7c5e10";
      ctx.beginPath();
      ctx.arc(rnd() * w, rnd() * h, 0.6 + rnd() * 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = 0.1;
    ctx.strokeStyle = "#6b510e";
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.arc(w / 2, h / 2, 30 + i * 26, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    ctx.save();
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(58,42,4,0.9)";
    ctx.font = `600 ${Math.max(14, w * 0.036)}px Outfit, sans-serif`;
    ctx.fillText("RUB TO REVEAL", w / 2, h / 2 - 6);
    ctx.font = `italic 500 ${Math.max(12, w * 0.03)}px "Cormorant Garamond", serif`;
    ctx.fillStyle = "rgba(58,42,4,0.65)";
    ctx.fillText("— or tap the card twice —", w / 2, h / 2 + 20);
    ctx.restore();
  }, []);

  useEffect(() => {
    paint();
    const onResize = () => {
      if (!state.current.done) paint();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [paint]);

  const reveal = () => {
    if (state.current.done) return;
    state.current.done = true;
    onReveal();
  };

  const scratch = (e) => {
    const canvas = canvasRef.current;
    if (!canvas || state.current.done) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const ctx = canvas.getContext("2d");
    const r = Math.max(22, rect.width * 0.055);
    ctx.globalCompositeOperation = "destination-out";
    if (state.current.last) {
      const dx = x - state.current.last.x;
      const dy = y - state.current.last.y;
      const steps = Math.ceil(Math.hypot(dx, dy) / (r * 0.45));
      for (let i = 0; i <= steps; i++) {
        ctx.beginPath();
        ctx.arc(state.current.last.x + (dx * i) / (steps || 1), state.current.last.y + (dy * i) / (steps || 1), r, 0, Math.PI * 2);
        ctx.fill();
      }
    } else {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalCompositeOperation = "source-over";
    state.current.last = { x, y };
  };

  const checkCleared = () => {
    if (state.current.done) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const { width, height } = canvas;
    const data = ctx.getImageData(0, 0, width, height).data;
    let clear = 0;
    let total = 0;
    for (let y = 0; y < height; y += 24) {
      for (let x = 0; x < width; x += 24) {
        total++;
        if (data[(y * width + x) * 4 + 3] < 40) clear++;
      }
    }
    if (total && clear / total > 0.42) reveal();
  };

  return (
    <canvas
      ref={canvasRef}
      data-testid="scratch-card-canvas"
      aria-label="Gold foil scratch card hiding the event date. Rub to reveal, or double tap."
      className="absolute inset-0 h-full w-full cursor-grab rounded-2xl [touch-action:none] active:cursor-grabbing"
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        state.current.drawing = true;
        state.current.last = null;
        scratch(e);
      }}
      onPointerMove={(e) => {
        if (!state.current.drawing) return;
        scratch(e);
        state.current.moves++;
        if (state.current.moves % 8 === 0) checkCleared();
      }}
      onPointerUp={() => {
        state.current.drawing = false;
        state.current.last = null;
        checkCleared();
      }}
      onPointerLeave={() => {
        state.current.drawing = false;
        state.current.last = null;
      }}
      onDoubleClick={reveal}
    />
  );
}

export default function ScratchCard() {
  const [revealed, setRevealed] = useState(false);
  const firedRef = useRef(false);

  const handleReveal = useCallback(() => {
    setRevealed((r) => {
      if (!r && !firedRef.current) {
        firedRef.current = true;
        confetti({
          particleCount: 130,
          spread: 80,
          origin: { y: 0.55 },
          colors: ["#D4AF37", "#E2C374", "#FBF1C9", "#FFFFFF"],
          scalar: 0.95,
          ticks: 240,
          zIndex: 9999,
        });
      }
      return true;
    });
  }, []);

  return (
    <section id="reveal" className="relative px-6 py-24 sm:py-28">
      <div className="mx-auto max-w-xl text-center">
        <FadeIn>
          <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-mist/80">A golden secret</p>
          <h2 className="mt-3 font-display text-2xl font-bold gold-text sm:text-3xl">Rub the Foil to Uncover</h2>
          <p className="mt-3 font-serif text-xl italic text-mist">
            Rub with your finger — or tap the gold card twice
          </p>
        </FadeIn>

        <FadeIn delay={0.12}>
          <div className="relative mx-auto mt-10 aspect-[3/4] w-full max-w-md select-none">
            <div className="hairline absolute inset-0 overflow-hidden rounded-2xl shadow-[0_30px_70px_rgba(0,0,0,0.5)]">
              <div className="absolute inset-0">
                <img
                  src={event.images.couplePhoto}
                  alt="Dwij and Pushti"
                  className="h-full w-full object-contain bg-gradient-to-b from-[#1b2a24] via-[#241f1c] to-[#1a1410]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/15 to-ink/35" />
                <div className="absolute inset-0 flex flex-col items-center justify-end pb-7">
                  <Monogram className="mb-2 w-24 opacity-90" />
                  <p className="text-[11px] font-semibold uppercase tracking-[0.35em] text-gold">Save the date</p>
                  <p className="mt-1 font-display text-2xl font-bold gold-text sm:text-3xl">{event.dateLabel}</p>
                  <p className="mt-1 text-xs tracking-[0.16em] text-mist sm:text-sm">
                    {event.timeLabel} · {event.venue.name}
                  </p>
                </div>
              </div>

              <motion.div
                animate={{ opacity: revealed ? 0 : 1 }}
                transition={{ duration: 0.85, ease: "easeInOut" }}
                className={`absolute inset-0 ${revealed ? "pointer-events-none" : ""}`}
                onDoubleClick={handleReveal}
              >
                <GoldFoil onReveal={handleReveal} />
              </motion.div>
            </div>

            {!revealed && (
              <button
                type="button"
                data-testid="scratch-card-reveal-all-button"
                onClick={handleReveal}
                className="mt-5 text-xs uppercase tracking-[0.3em] text-gold/80 underline-offset-4 transition-colors hover:text-gold hover:underline"
              >
                Can&rsquo;t scratch? Tap here to reveal
              </button>
            )}
          </div>
        </FadeIn>

        <p className="sr-only">
          Save the date: {event.dateLabel}, {event.timeLabel}, {event.venue.name}
        </p>
      </div>
    </section>
  );
}
