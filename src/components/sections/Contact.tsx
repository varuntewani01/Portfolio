import { content } from "@/content/content";
import { ButtonLink } from "@/components/ui/Buttons";
import { MaskLines, Reveal } from "@/components/ui/Reveal";

const trails = [
  { top: "14%", w: "46vw", d: "11s", delay: "0s", o: 0.5 },
  { top: "27%", w: "30vw", d: "14s", delay: "-4s", o: 0.35 },
  { top: "41%", w: "52vw", d: "17s", delay: "-9s", o: 0.45 },
  { top: "58%", w: "34vw", d: "12s", delay: "-2s", o: 0.3 },
  { top: "72%", w: "44vw", d: "15s", delay: "-7s", o: 0.4 },
  { top: "86%", w: "28vw", d: "13s", delay: "-11s", o: 0.3 },
];

export default function Contact() {
  const { contact, social } = content;
  const mailto = `mailto:${social.email}`;
  const connect = `${mailto}?subject=${encodeURIComponent(contact.connectSubject)}&body=${encodeURIComponent(contact.connectBody)}`;

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden px-6 py-36 md:px-12 md:py-52 lg:px-20">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(70%_60%_at_50%_100%,rgba(34,211,238,0.16),transparent_70%)]" />
      <div aria-hidden className="absolute inset-0 -z-10 overflow-hidden">
        {trails.map((t, i) => (
          <span
            key={i}
            className="light-trail absolute left-0 block h-px -rotate-[8deg]"
            style={{ top: t.top, width: t.w, animationDuration: t.d, animationDelay: t.delay, opacity: t.o }}
          />
        ))}
      </div>

      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-6 font-mono text-xs uppercase tracking-[0.24em] text-glow">{contact.eyebrow}</p>
        <h2 id="contact-title" className="font-display text-4xl font-semibold leading-[1.05] tracking-tight text-ink md:text-7xl">
          <MaskLines lines={[contact.title]} />
        </h2>
        <Reveal delay={0.2}>
          <p className="mx-auto mt-8 max-w-xl text-lg text-ink-mute md:text-xl">{contact.subheadline}</p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-wrap justify-center gap-3">
            <ButtonLink href={connect}>{contact.connectLabel}</ButtonLink>
            <ButtonLink href={social.linkedin} variant="ghost" external>
              {contact.linkedinLabel}
            </ButtonLink>
            <ButtonLink href={social.github} variant="ghost" external>
              {contact.githubLabel}
            </ButtonLink>
            <ButtonLink href={mailto} variant="ghost">
              {contact.emailLabel}
            </ButtonLink>
          </div>
          <p className="mt-6 font-mono text-sm text-ink-dim">{social.email}</p>
        </Reveal>
      </div>
    </section>
  );
}
