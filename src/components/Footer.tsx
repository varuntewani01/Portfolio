import { content } from "@/content/content";

export default function Footer() {
  const { footer, site, social, contact } = content;
  return (
    <footer className="border-t border-white/[0.06] px-6 py-10 md:px-12 lg:px-20">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 md:flex-row md:items-center">
        <p className="font-mono text-xs text-ink-dim">
          © {new Date().getFullYear()} {site.name}. {footer.note}
        </p>
        <ul className="flex items-center gap-6 font-mono text-xs uppercase tracking-[0.16em] text-ink-mute">
          <li>
            <a className="hover:text-glow" href={social.linkedin} target="_blank" rel="noopener noreferrer">{contact.linkedinLabel}</a>
          </li>
          <li>
            <a className="hover:text-glow" href={social.github} target="_blank" rel="noopener noreferrer">{contact.githubLabel}</a>
          </li>
          <li>
            <a className="hover:text-glow" href="#hero">{footer.backToTop} ↑</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
