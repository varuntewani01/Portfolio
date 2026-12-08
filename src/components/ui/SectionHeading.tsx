import { MaskLines } from "./Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  id,
  className = "",
}: {
  eyebrow: string;
  title: string;
  id: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <p className="mb-5 font-mono text-xs uppercase tracking-[0.24em] text-glow">{eyebrow}</p>
      <h2 id={id} className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink md:text-6xl">
        <MaskLines lines={[title]} />
      </h2>
    </div>
  );
}
