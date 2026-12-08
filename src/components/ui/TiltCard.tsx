"use client";

import { useReducedMotion } from "motion/react";
import { useRef, type ReactNode } from "react";

/**
 * Subtle 3D tilt + cursor-follow spotlight. Children can use
 * `translate3d(calc(var(--px) * -14px), calc(var(--py) * -14px), 0)` for parallax depth.
 */
export default function TiltCard({
  children,
  className = "",
  max = 4,
  as: Tag = "div",
}: {
  children: ReactNode;
  className?: string;
  max?: number;
  as?: "div" | "article" | "li";
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const onMove = (e: React.PointerEvent) => {
    const el = ref.current;
    if (!el || reduce || e.pointerType === "touch") return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--mx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--my", `${(y * 100).toFixed(1)}%`);
    el.style.setProperty("--px", (x - 0.5).toFixed(3));
    el.style.setProperty("--py", (y - 0.5).toFixed(3));
    el.style.transform = `perspective(1100px) rotateX(${((0.5 - y) * max * 2).toFixed(2)}deg) rotateY(${((x - 0.5) * max * 2).toFixed(2)}deg)`;
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
    el.style.setProperty("--px", "0");
    el.style.setProperty("--py", "0");
    el.style.setProperty("--mx", "50%");
    el.style.setProperty("--my", "50%");
  };

  const Component = Tag as "div";
  return (
    <Component
      ref={ref as React.RefObject<HTMLDivElement>}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`tilt obsidian group relative overflow-hidden ${className}`}
    >
      <span aria-hidden className="tilt-spot pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <div className="relative">{children}</div>
    </Component>
  );
}
