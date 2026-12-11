import { useEffect, useRef, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { toast } from "sonner";

const VIDEO_ID = "lXkY1dNzUFM";
const START = 72; // 1:12
const END = 110; // 1:50

let apiPromise = null;
function loadApi() {
  if (window.YT && window.YT.Player) return Promise.resolve();
  if (!apiPromise) {
    apiPromise = new Promise((resolve) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prev) prev();
        resolve();
      };
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      document.head.appendChild(s);
    });
  }
  return apiPromise;
}

export default function AmbientAudio({ autoStart = false, openSignal = 0 }) {
  const [on, setOn] = useState(false);
  const [failed, setFailed] = useState(false);
  const [needTap, setNeedTap] = useState(false);
  const hostRef = useRef(null);
  const playerRef = useRef(null);
  const loopRef = useRef(null);
  const wantRef = useRef(false);
  const audioRef = useRef({ ctx: null, master: null });
  const toggleRef = useRef(null);

  const chimePluck = (freq, time, vel = 0.14) => {
    const { ctx, master } = audioRef.current;
    if (!ctx || !master) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.0001, time);
    gain.gain.exponentialRampToValueAtTime(vel, time + 0.04);
    gain.gain.exponentialRampToValueAtTime(0.0001, time + 2.6);
    osc.connect(gain).connect(master);
    osc.start(time);
    osc.stop(time + 2.7);
  };

  const chimeStart = () => {
    const { ctx } = audioRef.current;
    if (!ctx) return;
    const now = ctx.currentTime;
    chimePluck(523.25, now, 0.18);
    chimePluck(784, now + 0.05, 0.14);
    chimePluck(1046.5, now + 0.1, 0.12);
  };

  // start audio inside the user gesture (mobile autoplay-safe)
  const startAudio = (fromGesture = false) => {
    if (wantRef.current) return; // already started
    wantRef.current = true;
    setOn(true);
    setNeedTap(false);

    const AC = window.AudioContext || window.webkitAudioContext;
    if (!audioRef.current.ctx) {
      audioRef.current.ctx = new AC();
      audioRef.current.master = audioRef.current.ctx.createGain();
      audioRef.current.master.gain.value = 0.55;
      audioRef.current.master.connect(audioRef.current.ctx.destination);
    }
    audioRef.current.ctx.resume();
    chimeStart();

    const startSong = () => {
      if (!wantRef.current) return;
      const p = playerRef.current;
      if (p && p.playVideo) {
        try {
          p.setVolume(62);
          p.setPlaybackRate(1.1);
          p.seekTo(START, true);
          p.playVideo();
          p.unMute();
        } catch {
          /* player not ready */
        }
        clearInterval(loopRef.current);
        loopRef.current = setInterval(() => {
          try {
            if (p.getCurrentTime() >= END) p.seekTo(START, true);
          } catch {
            /* player not ready */
          }
        }, 500);
        if (!fromGesture) {
          // desktop fallback only: show a nudge if still blocked
          setTimeout(() => {
            try {
              const state = p.getPlayerState();
              if (state !== 1 && state !== 3) setNeedTap(true);
            } catch {
              /* ignore */
            }
          }, 2500);
        }
      }
    };

    // start inside the gesture when possible (mobile autoplay-safe)
    if (fromGesture) startSong();
    else setTimeout(startSong, 1000);
  };

  const stopAudio = () => {
    wantRef.current = false;
    setOn(false);
    clearInterval(loopRef.current);
    const p = playerRef.current;
    if (p && p.pauseVideo) {
      try {
        p.pauseVideo();
      } catch {
        /* ignore */
      }
    }
    const { ctx } = audioRef.current;
    if (ctx) ctx.suspend();
  };

  const toggle = () => {
    if (failed) {
      toast.error("This melody can't play here — please check the link");
      return;
    }
    if (wantRef.current) stopAudio();
    else startAudio(true); // button tap is a gesture
  };

  toggleRef.current = toggle;

  useEffect(() => {
    let cancelled = false;
    loadApi().then(() => {
      if (cancelled || !hostRef.current || playerRef.current) return;
      playerRef.current = new window.YT.Player(hostRef.current, {
        videoId: VIDEO_ID,
        playerVars: {
          autoplay: 0,
          controls: 0,
          disablekb: 1,
          modestbranding: 1,
          playsinline: 1,
          rel: 0,
          fs: 0,
          mute: 1,
        },
        events: {
          onReady: (e) => {
            e.target.setVolume(62);
            try {
              e.target.setPlaybackRate(1.1);
            } catch {
              /* rate locked */
            }
            e.target.cueVideoById({ videoId: VIDEO_ID, startSeconds: START });
            if (wantRef.current) {
              try {
                e.target.playVideo();
                e.target.unMute();
              } catch {
                /* ignore */
              }
            }
          },
          onStateChange: (e) => {
            if (wantRef.current && (e.data === 1 || e.data === 3)) setNeedTap(false);
          },
          onError: () => {
            setFailed(true);
            if (wantRef.current) {
              toast.error("This melody can't play here — please check the link");
            }
          },
        },
      });
    });
    return () => {
      cancelled = true;
      clearInterval(loopRef.current);
      try {
        playerRef.current?.destroy?.();
      } catch {
        /* player already gone */
      }
      playerRef.current = null;
    };
  }, []);

  useEffect(
    () => () => clearInterval(loopRef.current),
    []
  );

  useEffect(() => {
    if (openSignal === 0) return;
    // welcome splash tapped: chime + song start inside the gesture
    startAudio(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openSignal]);

  useEffect(() => {
    if (!autoStart) return;
    // desktop fallback: if the welcome/seal gesture was missed, still start the song
    const t = setTimeout(() => {
      if (!wantRef.current && !failed) startAudio();
    }, 1600);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStart]);

  return (
    <>
      <div aria-hidden className="pointer-events-none fixed bottom-0 left-0 h-px w-px overflow-hidden opacity-0">
        <div ref={hostRef} />
      </div>
      {needTap && (
        <button
          type="button"
          onClick={startAudio}
          data-testid="audio-tap-prompt"
          className="hairline glass fixed bottom-20 right-5 z-40 rounded-full px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-gold shadow-lg transition-all duration-300 hover:border-gold/50"
        >
          Tap for sound
        </button>
      )}
      <button
        type="button"
        onClick={toggle}
        data-testid="ambient-audio-toggle-button"
        aria-label={on ? "Stop the melody" : "Play the melody"}
        className="hairline glass fixed bottom-5 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full text-gold transition-all duration-300 hover:border-gold/50 hover:shadow-[0_8px_30px_rgba(212,175,55,0.25)]"
      >
        {on ? <Volume2 className="h-5 w-5" /> : <VolumeX className="h-5 w-5" />}
      </button>
    </>
  );
}
