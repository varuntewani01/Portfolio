"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { content } from "@/content/content";
import { useInView, useRenderMode } from "@/hooks/useRenderMode";
import { MaskLines } from "@/components/ui/Reveal";
import { ButtonLink } from "@/components/ui/Buttons";
import GlowRing from "@/components/ui/GlowRing";

const HeroScene = dynamic(() => import("@/components/scenes/HeroScene"), { ssr: false });

export default function Hero() {
  const { mode, mobile } = useRenderMode();
  const { ref, inView } = useInView<HTMLElement>("0px");
  const [ready, setReady] = useState(false);
  const reduce = useReducedMotion();
  const { hero } = content;

  return (
    <section
      id="hero"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative h-[100svh] min-h-[640px] w-full overflow-hidden bg-base"
    >
      {/* Static poster — always present, so the hero is never a blank canvas */}
      <Image
        src="/posters/hero.svg"
        alt=""
        fill
        priority
        unoptimized
        sizes="100vw"
        className="object-cover object-[68%_38%]"
      />

      {mode === "webgl" && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          <HeroScene mobile={mobile} active={inView} onReady={() => setReady(true)} />
        </div>
      )}
      {mode === "webgl" && !ready && <GlowRing />}

      {/* legibility gradients */}
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-gradient-to-t from-base via-base/45 to-transparent md:via-base/25" />
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-2/3 bg-gradient-to-r from-base/70 to-transparent md:block" />

      <div className="pointer-events-none relative z-10 flex h-full flex-col justify-end px-6 pb-28 md:px-12 md:pb-24 lg:px-20">
        <div className="max-w-6xl">
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.8, delay: 0.1 }}
            className="mb-5 font-mono text-xs uppercase tracking-[0.24em] text-glow"
          >
            {hero.eyebrow}
          </motion.p>
          <h1 id="hero-title" className="font-display text-[clamp(2.3rem,5.3vw,5.4rem)] font-semibold leading-[1.02] tracking-tight text-ink">
            <MaskLines lines={[...hero.headline]} onLoad delay={0.2} stagger={0.16} />
          </h1>
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.9, delay: 0.75 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-ink-mute md:text-lg"
          >
            {hero.subheadline}
          </motion.p>
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.9, delay: 0.9 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <ButtonLink href={hero.primaryCta.href}>{hero.primaryCta.label}</ButtonLink>
            <ButtonLink href={hero.secondaryCta.href} variant="ghost" download>
              {hero.secondaryCta.label}
            </ButtonLink>
          </motion.div>
        </div>
      </div>

      {/* scroll indicator */}
      <div aria-hidden className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2">
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink-dim">{hero.scrollLabel}</span>
        <span className="relative block h-12 w-px overflow-hidden bg-white/10">
          <span className="scroll-line absolute inset-x-0 top-0 block h-1/2 bg-gradient-to-b from-transparent via-glow to-transparent" />
        </span>
      </div>

      {mode === "webgl" && !mobile && (
        <p className="pointer-events-none absolute bottom-6 right-12 z-10 hidden font-mono text-[10px] uppercase tracking-[0.24em] text-ink-dim lg:block">
          {hero.trace.hint} ↗
        </p>
      )}
    </section>
  );
}
