"use client";

import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useRef } from "react";
import { content } from "@/content/content";
import { Reveal } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Experience() {
  const { experience } = content;
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.4 });

  return (
    <section id="experience" aria-labelledby="experience-title" className="relative scroll-mt-0 px-6 py-28 md:px-12 md:py-40 lg:px-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading id="experience-title" eyebrow={experience.eyebrow} title={experience.title} />
        <p className="mt-5 max-w-lg text-ink-mute">{experience.intro}</p>

        <ol ref={ref} className="relative mt-20 space-y-16 pl-10 md:pl-16">
          <span aria-hidden className="absolute bottom-0 left-[7px] top-0 w-px bg-white/10 md:left-[11px]" />
          <motion.span
            aria-hidden
            style={{ scaleY: reduce ? 1 : fill, transformOrigin: "top" }}
            className="absolute bottom-0 left-[7px] top-0 w-px bg-glow shadow-[0_0_12px_rgba(34,211,238,0.9)] md:left-[11px]"
          />
          {experience.entries.map((e, i) => (
            <li key={`${e.company}-${i}`} className="relative">
              <motion.span
                aria-hidden
                initial={reduce ? false : { scale: 0.5, backgroundColor: "#0A0B10" }}
                whileInView={{ scale: 1, backgroundColor: "#22D3EE" }}
                viewport={{ margin: "-45% 0px -45% 0px", once: true }}
                transition={{ duration: 0.5 }}
                className="absolute -left-10 top-2 h-[15px] w-[15px] rounded-full border border-glow shadow-glow md:-left-16 md:h-[23px] md:w-[23px]"
              />
              <Reveal>
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-glow">{e.period}</p>
                <h3 className="mt-2 font-display text-2xl font-semibold text-ink md:text-3xl">{e.role}</h3>
                <p className="mt-1 text-ink-mute">{e.company}</p>

                <div className="mt-6 grid gap-8 md:grid-cols-2">
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim">{experience.responsibilitiesLabel}</h4>
                    <ul className="mt-3 space-y-2 text-ink-mute">
                      {e.responsibilities.map((r, k) => (
                        <li key={k} className="flex gap-3 leading-relaxed">
                          <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-white/30" />
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim">{experience.milestonesLabel}</h4>
                    <ul className="mt-3 space-y-2 text-ink-mute">
                      {e.milestones.map((m, k) => (
                        <li key={k} className="flex gap-3 leading-relaxed">
                          <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-glow" />
                          {m}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
