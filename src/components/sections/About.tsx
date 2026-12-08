"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { content } from "@/content/content";
import { useInView, useRenderMode } from "@/hooks/useRenderMode";
import { Reveal } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

const DataSculpture = dynamic(() => import("@/components/scenes/DataSculpture"), { ssr: false });

export default function About() {
  const { about } = content;
  const { mode } = useRenderMode();
  const { ref, inView } = useInView<HTMLDivElement>();
  const [ready, setReady] = useState(false);

  return (
    <section id="about" aria-labelledby="about-title" className="relative scroll-mt-20 px-6 py-28 md:px-12 md:py-40 lg:px-20">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <SectionHeading id="about-title" eyebrow={about.eyebrow} title={about.title} />
          <div className="mt-10 max-w-xl space-y-6 text-lg leading-[1.75] text-ink-mute">
            {about.body.map((p, i) => (
              <Reveal key={i} delay={0.1 + i * 0.12}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3} className="mt-12">
            <dl className="grid max-w-xl grid-cols-1 gap-6 border-t border-white/10 pt-6 sm:grid-cols-3">
              {about.facts.map((f) => (
                <div key={f.label}>
                  <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim">{f.label}</dt>
                  <dd className="mt-2 font-mono text-sm text-ink">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[520px] lg:col-span-6">
          <div aria-hidden className="absolute inset-[8%] rounded-full bg-glow/[0.05] blur-3xl" />
          <Image src="/posters/sculpture.svg" alt={about.sculptureLabel} fill unoptimized sizes="520px" className="object-contain" />
          {mode === "webgl" && (
            <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
              <DataSculpture active={inView} label={about.sculptureLabel} onReady={() => setReady(true)} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
