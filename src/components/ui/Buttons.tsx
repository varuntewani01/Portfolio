import type { ReactNode } from "react";

const base =
  "pointer-events-auto inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-mono text-[13px] uppercase tracking-[0.14em] transition-all duration-300";

export const primaryClass = `${base} bg-glow text-base font-semibold shadow-glow hover:-translate-y-0.5 hover:shadow-[0_0_44px_-2px_rgba(34,211,238,0.8)]`;
export const ghostClass = `${base} border border-white/20 text-ink hover:-translate-y-0.5 hover:border-glow/60 hover:text-glow`;

export function ExternalIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
      <path d="M3 9L9 3M4 3h5v5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  children,
  external,
  download,
}: {
  href: string;
  variant?: "primary" | "ghost";
  children: ReactNode;
  external?: boolean;
  download?: boolean;
}) {
  return (
    <a
      href={href}
      className={variant === "primary" ? primaryClass : ghostClass}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...(download ? { download: true } : {})}
    >
      {children}
      {external && <ExternalIcon />}
    </a>
  );
}
