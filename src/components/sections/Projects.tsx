import { content } from "@/content/content";
import { Reveal } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import TiltCard from "@/components/ui/TiltCard";
import ProjectDiagram from "./ProjectDiagram";

export default function Projects() {
  const { projects } = content;
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative scroll-mt-0 px-6 py-28 md:px-12 md:py-40 lg:px-20">
      <div className="mx-auto max-w-7xl">
        <SectionHeading id="projects-title" eyebrow={projects.eyebrow} title={projects.title} />

        <ul className="mt-16 space-y-10 md:space-y-14">
          {projects.items.map((p) => (
            <li key={p.id}>
              <Reveal>
                <TiltCard as="article" max={2.5} className="rounded-2xl p-6 md:p-10">
                  <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
                    <div className="lg:col-span-6">
                      <p className="font-mono text-xs tracking-[0.24em] text-glow">{p.index}</p>
                      <h3 className="mt-3 font-display text-3xl font-semibold leading-tight text-ink md:text-5xl">{p.title}</h3>
                      <p className="mt-3 text-lg text-ink-mute">{p.tagline}</p>

                      <h4 className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim">{projects.problemLabel}</h4>
                      <p className="mt-2 leading-relaxed text-ink-mute">{p.problem}</p>

                      <h4 className="mt-6 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim">{projects.decisionsLabel}</h4>
                      <ul className="mt-2 space-y-2">
                        {p.decisions.map((d) => (
                          <li key={d} className="flex gap-3 leading-relaxed text-ink-mute">
                            <span aria-hidden className="mt-[0.7em] h-px w-4 shrink-0 bg-glow" />
                            {d}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col justify-between gap-8 lg:col-span-6">
                      <div className="parallax-layer rounded-xl border border-white/[0.06] bg-base/60 p-4 md:p-6">
                        <ProjectDiagram diagram={p.diagram} title={p.title} caption={projects.caption} />
                      </div>

                      <div>
                        <h4 className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink-dim">{projects.stackLabel}</h4>
                        <ul className="mt-3 flex flex-wrap gap-2">
                          {p.tech.map((t) => (
                            <li key={t} className="rounded-full border border-white/10 px-3 py-1 font-mono text-xs text-ink-mute">
                              {t}
                            </li>
                          ))}
                        </ul>
                        <div className="mt-6">
                          {p.href ? (
                            <a
                              href={p.href}
                              className="group/link inline-flex items-center gap-2 font-mono text-sm uppercase tracking-[0.14em] text-glow"
                              aria-label={`${projects.cta}: ${p.title}`}
                            >
                              {projects.cta}
                              <span aria-hidden className="transition-transform group-hover/link:translate-x-1">→</span>
                            </a>
                          ) : (
                            <span className="font-mono text-sm uppercase tracking-[0.14em] text-ink-dim">{projects.comingSoon}</span>
                          )}
                        </div>
                      </div>
                    </div>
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
