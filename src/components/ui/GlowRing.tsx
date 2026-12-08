/** Suspense loader: a single glowing ring. */
export default function GlowRing() {
  return (
    <div className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center" role="status" aria-label="Loading">
      <span className="h-14 w-14 animate-spin rounded-full border border-glow/10 border-t-glow shadow-glow" style={{ animationDuration: "0.9s" }} />
    </div>
  );
}
