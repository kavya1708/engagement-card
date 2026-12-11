export function Monogram({ className = "" }) {
  return (
    <svg viewBox="0 0 300 120" className={className} role="img" aria-label="Dwij and Pushti monogram">
      <defs>
        <linearGradient id="mgGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF3BF" />
          <stop offset="45%" stopColor="#D4AF37" />
          <stop offset="100%" stopColor="#AA820A" />
        </linearGradient>
      </defs>
      <text x="34" y="88" textAnchor="middle" fontFamily="Cinzel, serif" fontWeight="700" fontSize="58" fill="url(#mgGold)">
        D
      </text>
      <path
        d="M150 62 C136 34 96 34 96 62 C96 90 136 90 150 62 C164 34 204 34 204 62 C204 90 164 90 150 62"
        fill="none"
        stroke="url(#mgGold)"
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <text x="266" y="88" textAnchor="middle" fontFamily="Cinzel, serif" fontWeight="700" fontSize="58" fill="url(#mgGold)">
        P
      </text>
      <circle cx="150" cy="62" r="2.6" fill="#FFF3BF" />
    </svg>
  );
}

export function WaxSeal({ className = "" }) {
  return (
    <svg viewBox="0 0 120 120" className={className} role="img" aria-label="Gold wax seal with infinity monogram">
      <defs>
        <radialGradient id="waxGold" cx="38%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#FBEFC0" />
          <stop offset="45%" stopColor="#D9B452" />
          <stop offset="100%" stopColor="#8C6B14" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="57" fill="url(#waxGold)" />
      <circle cx="60" cy="60" r="44" fill="none" stroke="#7A5A0E" strokeOpacity="0.6" strokeWidth="1.6" />
      <circle cx="60" cy="60" r="50" fill="none" stroke="#FFF3BF" strokeOpacity="0.55" strokeWidth="1" />
      <path
        d="M60 60 C54 48 42 48 42 60 C42 72 54 72 60 60 C66 48 78 48 78 60 C78 72 66 72 60 60"
        fill="none"
        stroke="#6B510E"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <ellipse cx="45" cy="35" rx="16" ry="7" fill="#FFF8DC" opacity="0.3" transform="rotate(-25 45 35)" />
    </svg>
  );
}
