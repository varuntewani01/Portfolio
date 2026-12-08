import { content, type PhilosophyId } from "@/content/content";
import { Reveal } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";

const stroke = { stroke: "#22D3EE", strokeWidth: 1.4, fill: "none", strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Geometry({ id }: { id: PhilosophyId }) {
  switch (id) {
    case "performance":
      return (
        <svg viewBox="0 0 120 80" className="h-24 w-36" aria-hidden>
          <path d="M10 70A50 50 0 0 1 110 70" {...stroke} strokeOpacity="0.4" />
          <path d="M10 70A50 50 0 0 1 60 20" {...stroke} />
          {[0, 1, 2, 3, 4].map((t) => {
            const a = Math.PI + (t / 4) * Math.PI;
            return <line key={t} x1={60 + Math.cos(a) * 44} y1={70 + Math.sin(a) * 44} x2={60 + Math.cos(a) * 50} y2={70 + Math.sin(a) * 50} {...stroke} strokeOpacity="0.6" />;
          })}
          <g className="needle">
            <line x1="60" y1="70" x2="60" y2="30" {...stroke} strokeWidth="2" />
          </g>
          <circle cx="60" cy="70" r="3.5" fill="#22D3EE" />
        </svg>
      );
    case "reliability":
      return (
        <svg viewBox="0 0 100 100" className="h-28 w-28" aria-hidden>
          {[40, 28, 16].map((r, i) => {
            const pts = Array.from({ length: 6 }, (_, k) => {
              const a = (Math.PI / 3) * k - Math.PI / 2;
              return `${50 + Math.cos(a) * r},${50 + Math.sin(a) * r}`;
            }).join(" ");
            return <polygon key={r} points={pts} {...stroke} strokeOpacity={0.9 - i * 0.2} />;
          })}
          <circle cx="50" cy="50" r="46" {...stroke} strokeDasharray="2 5" strokeOpacity="0.5" className="spin-slow" style={{ transformOrigin: "50px 50px" }} />
          <circle cx="50" cy="50" r="3" fill="#22D3EE" />
        </svg>
      );
    case "scalability":
      return (
        <svg viewBox="0 0 120 100" className="h-28 w-32" aria-hidden>
          <path d="M60 90V60M60 60L30 35M60 60L90 35M30 35L15 12M30 35L45 12M90 35L75 12M90 35L105 12" {...stroke} />
          {[[60, 90], [60, 60], [30, 35], [90, 35]].map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="3.5" fill="#22D3EE" />
          ))}
          {[[15, 12], [45, 12], [75, 12], [105, 12]].map(([x, y]) => (
            <circle key={`${x}${y}`} cx={x} cy={y} r="3" {...stroke} className="grow-dot" />
          ))}
        </svg>
      );
    case "simplicity":
      return (
        <svg viewBox="0 0 100 100" className="h-28 w-28" aria-hidden>
          <circle cx="50" cy="50" r="30" {...stroke} className="simple-circle" />
          <line x1="14" y1="50" x2="86" y2="50" {...stroke} strokeOpacity="0.5" />
        </svg>
      );
  }
}

const layout: Record<PhilosophyId, string> = {
  performance: "lg:col-span-7 lg:min-h-[19rem]",
  reliability: "lg:col-span-5 lg:min-h-[19rem]",
  scalability: "lg:col-span-5 lg:min-h-[19rem]",
  simplicity: "lg:col-span-7 lg:min-h-[19rem]",
};

export default function Philosophy() {
  const { philosophy } = content;
  return (
    <section id="philosophy" aria-labelledby="philosophy-title" className="relative scroll-mt-0 px-6 py-28 md:px-12 md:py-40 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading id="philosophy-title" eyebrow={philosophy.eyebrow} title={philosophy.title} className="max-w-4xl" />
        <ul className="mt-16 grid gap-6 lg:grid-cols-12">
          {philosophy.cards.map((c, i) => (
            <li key={c.id} className={layout[c.id]}>
              <Reveal delay={(i % 2) * 0.1} className="h-full">
                <TiltCard as="article" max={6} className={`philo philo-${c.id} flex h-full min-h-[16rem] flex-col justify-between p-8 ${i % 2 ? "rounded-[2rem]" : "rounded-2xl"}`}>
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs tracking-[0.24em] text-ink-dim">{c.tag}</span>
                    <div className="parallax-layer opacity-90">
                      <Geometry id={c.id} />
                    </div>
                  </div>
                  <div className="mt-10">
                    <h3 className="font-display text-3xl font-semibold text-ink md:text-4xl">{c.title}</h3>
                    <p className="mt-3 max-w-sm text-ink-mute">{c.description}</p>
                  </div>
                </TiltCard>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
