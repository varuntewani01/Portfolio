"use client";

import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";

const EASE = [0.16, 1, 0.3, 1] as const;

/** Mask + slide reveal for blocks (never a plain fade). */
export function Reveal({
  children,
  delay = 0,
  className,
  y = 32,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { y, opacity: 0, clipPath: "inset(0% 0% 100% 0%)" }}
      whileInView={{ y: 0, opacity: 1, clipPath: "inset(-10% -5% -10% -5%)" }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: reduce ? 0 : 0.9, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/** Line-by-line staggered mask reveal for headlines. */
export function MaskLines({
  lines,
  className,
  delay = 0,
  stagger = 0.12,
  onLoad = false,
}: {
  lines: string[];
  className?: string;
  delay?: number;
  stagger?: number;
  /** animate on mount instead of when scrolled into view */
  onLoad?: boolean;
}) {
  const reduce = useReducedMotion();
  return (
    <>
      {lines.map((line, i) => (
        // The clipped wrapper is the element observed for "in view" — observing the translated
        // child would never fire because overflow:hidden clips it out of the viewport.
        <motion.span
          key={line}
          className={`block overflow-hidden pb-[0.14em] -mb-[0.14em] ${className ?? ""}`}
          initial="hidden"
          {...(onLoad || reduce
            ? { animate: "visible" }
            : { whileInView: "visible", viewport: { once: true, margin: "0px 0px -10% 0px" } })}
        >
          <motion.span
            className="block"
            variants={{
              hidden: { y: "115%" },
              visible: { y: 0, transition: { duration: reduce ? 0 : 1.05, delay: reduce ? 0 : delay + i * stagger, ease: EASE } },
            }}
          >
            {line}
          </motion.span>
        </motion.span>
      ))}
    </>
  );
}
