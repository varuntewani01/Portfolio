"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useMemo, useState } from "react";
import { allTechNodes, content } from "@/content/content";
import { useInView, useRenderMode } from "@/hooks/useRenderMode";
import SectionHeading from "@/components/ui/SectionHeading";
import GlowRing from "@/components/ui/GlowRing";

const TechScene = dynamic(() => import("@/components/scenes/TechScene"), { ssr: false });

export default function TechUniverse() {
  const { tech } = content;
  const { mode, mobile } = useRenderMode();
  const { ref, inView } = useInView<HTMLElement>("0px");
  const [ready, setReady] = useState(false);
  const [category, setCategory] = useState("all");
  const [hovered, setHovered] = useState<string | null>(null);
  const [selected, setSelected] = useState<string | null>(null);

  const focus = useMemo(() => allTechNodes.find((n) => n.id === (selected ?? hovered)), [selected, hovered]);
  const webgl = mode === "webgl";

  const chooseCategory = (id: string) => {
    setCategory(id);
    setSelected(null);
    setHovered(null);
  };

  return (
    <section
      id="technologies"
      ref={ref}
      aria-labelledby="tech-title"
      className="relative min-h-[100svh] scroll-mt-0 overflow-hidden bg-base"
    >
      <Image src="/posters/tech.svg" alt="" fill unoptimized sizes="100vw" className={`object-cover ${webgl ? "opacity-90" : "opacity-30"}`} />

      {webgl && (
        <div className={`absolute inset-0 transition-opacity duration-700 ${ready ? "opacity-100" : "opacity-0"}`}>
          <TechScene
            categories={tech.categories}
            links={tech.links}
            active={category}
            hovered={hovered}
            selected={selected}
            onHover={setHovered}
            onSelect={(id) => setSelected((s) => (s === id ? null : id))}
            mobile={mobile}
            running={inView}
            onReady={() => setReady(true)}
            label={tech.sceneLabel}
          />
        </div>
      )}
      {webgl && !ready && <GlowRing />}

      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-base to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-base to-transparent" />

      <div className="pointer-events-none relative z-10 flex min-h-[100svh] flex-col justify-between px-6 pb-10 pt-28 md:px-12 md:pt-32 lg:px-20">
        <div className="max-w-3xl">
          <SectionHeading id="tech-title" eyebrow={tech.eyebrow} title={tech.title} />
          <p className="mt-5 max-w-lg text-ink-mute">{tech.intro}</p>

          {webgl && (
            <div role="group" aria-label={tech.categoryLabel} className="pointer-events-auto mt-8 flex flex-wrap gap-2">
              {[{ id: "all", label: tech.allLabel }, ...tech.categories].map((c) => (
                <button
                  key={c.id}
                  type="button"
                  aria-pressed={category === c.id}
                  onClick={() => chooseCategory(c.id)}
                  className={`rounded-full border px-4 py-1.5 font-mono text-xs tracking-wide backdrop-blur-md transition-colors ${
                    category === c.id
                      ? "border-glow/70 bg-glow/10 text-glow"
                      : "border-white/10 bg-base/50 text-ink-mute hover:border-white/30 hover:text-ink"
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {webgl && (
          <div className="mt-10 max-w-md" aria-live="polite">
            <div className="obsidian min-h-[5.5rem] px-5 py-4">
              {focus ? (
                <>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-glow">{focus.categoryLabel}</p>
                  <p className="mt-1 font-display text-xl text-ink">{focus.name}</p>
                  <p className="mt-1 text-sm text-ink-mute">{focus.description}</p>
                </>
              ) : (
                <p className="pt-2 font-mono text-xs leading-relaxed text-ink-dim">{tech.hint}</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Accessible / static list of every technology. Visible in poster mode, screen-reader only otherwise. */}
      <div className={webgl ? "sr-only" : "relative z-10 mx-auto max-w-7xl px-6 pb-24 md:px-12 lg:px-20"}>
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
          {tech.categories.map((c) => (
            <div key={c.id}>
              <h3 className="mb-4 border-b border-white/10 pb-2 font-mono text-xs uppercase tracking-[0.2em] text-glow">{c.label}</h3>
              <ul className="space-y-3">
                {c.nodes.map((n) => (
                  <li key={n.id}>
                    <span className="font-mono text-sm text-ink">{n.name}</span>
                    <span className="block text-sm text-ink-mute">{n.description}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
