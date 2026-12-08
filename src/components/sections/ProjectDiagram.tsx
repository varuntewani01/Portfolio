import type { Project } from "@/content/content";

const W = 100;
const H = 32;

/** Clip a centre-to-centre line to the borders of two W×H boxes. */
function clip(ax: number, ay: number, bx: number, by: number) {
  const dx = bx - ax;
  const dy = by - ay;
  const t = (hw: number, hh: number) => Math.min(dx === 0 ? Infinity : hw / Math.abs(dx), dy === 0 ? Infinity : hh / Math.abs(dy));
  const s = t(W / 2 + 2, H / 2 + 2);
  const e = t(W / 2 + 5, H / 2 + 5);
  return { x1: ax + dx * s, y1: ay + dy * s, x2: bx - dx * e, y2: by - dy * e };
}

export default function ProjectDiagram({ diagram, title, caption }: { diagram: Project["diagram"]; title: string; caption: string }) {
  const byId = new Map(diagram.nodes.map((n) => [n.id, n]));
  const marker = `arrow-${title.replace(/\W+/g, "")}`;
  return (
    <figure className="m-0">
      <svg viewBox="0 0 480 170" role="img" aria-label={`${title}. ${caption}`} className="h-auto w-full">
        <defs>
          <marker id={marker} viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L8 4L0 8z" fill="#22D3EE" />
          </marker>
        </defs>
        {diagram.edges.map(([a, b]) => {
          const na = byId.get(a);
          const nb = byId.get(b);
          if (!na || !nb) return null;
          const l = clip(na.x, na.y, nb.x, nb.y);
          return (
            <line
              key={`${a}-${b}`}
              {...l}
              stroke="#22D3EE"
              strokeOpacity="0.75"
              strokeWidth="1.2"
              strokeDasharray="4 4"
              markerEnd={`url(#${marker})`}
              className="flow-dash"
            />
          );
        })}
        {diagram.nodes.map((n) => (
          <g key={n.id}>
            <rect
              x={n.x - W / 2}
              y={n.y - H / 2}
              width={W}
              height={H}
              rx="3"
              fill="#0A0B10"
              fillOpacity="0.9"
              stroke="#22D3EE"
              strokeOpacity="0.55"
              strokeWidth="1"
            />
            <text
              x={n.x}
              y={n.y + 3.5}
              textAnchor="middle"
              fill="#E6E8EC"
              fontSize="9.5"
              fontFamily="var(--font-mono), 'JetBrains Mono Variable', ui-monospace, monospace"
            >
              {n.label}
            </text>
          </g>
        ))}
      </svg>
      <figcaption className="mt-3 font-mono text-[11px] italic tracking-wide text-ink-dim">{caption}</figcaption>
    </figure>
  );
}
