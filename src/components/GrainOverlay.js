export default function GrainOverlay() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[70]">
      <div className="absolute inset-0 grain" />
      <div className="absolute inset-0 vignette" />
    </div>
  );
}
