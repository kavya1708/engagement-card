const DOTS = [
  [5, 15], [10, 44], [14, 78], [19, 28], [24, 58], [28, 88], [33, 38], [38, 68],
  [43, 18], [48, 48], [52, 82], [57, 26], [62, 56], [67, 76], [71, 12], [76, 42],
  [81, 62], [85, 22], [89, 86], [93, 48], [97, 30], [8, 64], [16, 8], [35, 52],
  [55, 66], [63, 34], [78, 90], [87, 66], [41, 6], [69, 46], [90, 72], [3, 36],
];

export default function AmbientBackground() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_0%,#0a3b2c_0%,#06231a_45%,#041510_100%)]" />
      <div
        className="absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(226,195,116,0.9) 1px, transparent 0)",
          backgroundSize: "42px 42px",
        }}
      />
      <div className="orb animate-[drift-a_18s_ease-in-out_infinite] absolute -left-32 top-1/4 h-[34rem] w-[34rem] rounded-full bg-gold/[0.15] blur-[110px]" />
      <div className="orb animate-[drift-b_22s_ease-in-out_infinite] absolute -right-40 top-2/3 h-[30rem] w-[30rem] rounded-full bg-[#0e5b43]/35 blur-[120px]" />
      <div className="orb animate-[drift-c_26s_ease-in-out_infinite] absolute -top-24 left-1/3 h-[26rem] w-[26rem] rounded-full bg-gold/[0.11] blur-[100px]" />
      <div className="orb animate-[drift-b_24s_ease-in-out_infinite] absolute bottom-[-8rem] left-[8%] h-[22rem] w-[22rem] rounded-full bg-gold/[0.09] blur-[100px]" />
      {DOTS.map(([x, y], i) => (
        <span
          key={i}
          className="gold-dot"
          style={{
            left: `${x}%`,
            top: `${y}%`,
            animationDelay: `${(i % 7) * 0.8}s`,
            animationDuration: `${3 + (i % 5) * 0.6}s`,
          }}
        />
      ))}
    </div>
  );
}
