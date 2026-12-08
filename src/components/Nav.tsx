"use client";

import { useEffect, useRef, useState } from "react";
import { content } from "@/content/content";
import { getLenis } from "@/lib/lenis";

export default function Nav() {
  const { nav, site } = content;
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const firstLink = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      document.body.style.overflow = "hidden";
      firstLink.current?.focus();
    } else {
      lenis?.start();
      document.body.style.overflow = "";
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && open) {
        setOpen(false);
        toggle.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-4 z-[100] -translate-y-24 rounded-full bg-glow px-4 py-2 font-mono text-xs text-base focus:translate-y-0"
      >
        {nav.skip}
      </a>
      <header className="fixed inset-x-0 top-3 z-50 flex justify-center px-3 md:top-5">
        <nav
          aria-label={nav.primaryLabel}
          className={`flex w-full max-w-6xl items-center justify-between gap-4 rounded-full border px-5 py-2.5 backdrop-blur-xl transition-colors duration-500 ${
            scrolled ? "border-white/10 bg-base/70" : "border-white/[0.06] bg-base/30"
          }`}
        >
          <a href="#hero" className="font-mono text-[13px] font-semibold tracking-[0.22em] text-ink">
            {site.wordmark}
          </a>

          <ul className="hidden items-center gap-7 lg:flex">
            {nav.links.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="font-mono text-xs uppercase tracking-[0.16em] text-ink-mute transition-colors hover:text-glow">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-2 rounded-full border border-glow/30 bg-glow/[0.06] px-3 py-1 font-mono text-[11px] text-glow md:inline-flex">
              <span aria-hidden className="pulse-dot h-1.5 w-1.5 rounded-full bg-glow" />
              {nav.status}
            </span>
            <button
              ref={toggle}
              type="button"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? nav.closeMenu : nav.openMenu}
              onClick={() => setOpen((v) => !v)}
              className="relative h-9 w-9 rounded-full border border-white/10 lg:hidden"
            >
              <span aria-hidden className={`absolute left-2.5 right-2.5 top-[14px] h-px bg-ink transition-transform ${open ? "translate-y-[4px] rotate-45" : ""}`} />
              <span aria-hidden className={`absolute left-2.5 right-2.5 top-[21px] h-px bg-ink transition-transform ${open ? "-translate-y-[3px] -rotate-45" : ""}`} />
            </button>
          </div>
        </nav>
      </header>

      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label={nav.mobileLabel}
        hidden={!open}
        className="fixed inset-0 z-40 bg-base/95 px-8 pt-28 backdrop-blur-xl lg:hidden"
      >
        <ul className="space-y-6">
          {nav.links.map((l, i) => (
            <li key={l.href}>
              <a
                ref={i === 0 ? firstLink : undefined}
                href={l.href}
                onClick={() => setOpen(false)}
                className="font-display text-4xl font-semibold text-ink hover:text-glow"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <p className="mt-12 inline-flex items-center gap-2 rounded-full border border-glow/30 bg-glow/[0.06] px-3 py-1 font-mono text-[11px] text-glow">
          <span aria-hidden className="pulse-dot h-1.5 w-1.5 rounded-full bg-glow" />
          {nav.status}
        </p>
      </div>
    </>
  );
}
