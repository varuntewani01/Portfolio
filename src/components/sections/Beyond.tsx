import { content } from "@/content/content";
import { Reveal } from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

export default function Beyond() {
  const { beyond } = content;
  return (
    <section id="beyond" aria-labelledby="beyond-title" className="beyond relative scroll-mt-0 px-6 py-32 md:px-12 md:py-48 lg:px-20">
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(230,232,236,0.06),transparent_70%)]" />
      <div className="relative mx-auto max-w-6xl">
        <SectionHeading id="beyond-title" eyebrow={beyond.eyebrow} title={beyond.title} />
        <p className="mt-6 max-w-xl text-xl leading-relaxed text-ink-mute">{beyond.intro}</p>

        <ul className="mt-20 grid gap-x-10 gap-y-12 md:grid-cols-2">
          {beyond.items.map((item, i) => (
            <li key={item.title} className={i % 2 ? "md:mt-16" : ""}>
              <Reveal delay={(i % 2) * 0.1}>
                <div className="group rounded-[2rem] bg-white/[0.035] p-8 transition-all duration-500 hover:-translate-y-1 hover:bg-white/[0.06] md:p-10">
                  <span aria-hidden className="mb-6 block h-1.5 w-1.5 rounded-full bg-ink/70 transition-all duration-500 group-hover:w-10" />
                  <h3 className="font-display text-2xl font-medium text-ink md:text-3xl">{item.title}</h3>
                  <p className="mt-3 text-lg leading-relaxed text-ink-mute">{item.text}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
