import Link from "next/link";
import { content } from "@/content/content";
import { primaryClass } from "@/components/ui/Buttons";

export default function NotFound() {
  const { notFound } = content;
  return (
    <main id="main" className="relative isolate flex min-h-[100svh] items-center justify-center overflow-hidden px-6 text-center">
      <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(50%_45%_at_50%_50%,rgba(139,92,246,0.18),transparent_70%)]" />
      <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-glow/10" />
      <div aria-hidden className="absolute left-1/2 top-1/2 -z-10 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-glow/20" />
      <div>
        <p className="font-display text-[clamp(6rem,22vw,14rem)] font-semibold leading-none tracking-tight text-ink">{notFound.code}</p>
        <h1 className="mt-2 font-mono text-sm uppercase tracking-[0.24em] text-glow">{notFound.title}</h1>
        <p className="mx-auto mt-4 max-w-md text-ink-mute">{notFound.text}</p>
        <Link href="/" className={`${primaryClass} mt-10`}>
          {notFound.cta}
        </Link>
      </div>
    </main>
  );
}
