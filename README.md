# Varun Tewani — 3D Portfolio

Next.js (App Router) · TypeScript · Tailwind 3 · React Three Fiber · drei · postprocessing · Motion · Lenis.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Fill in before you deploy (all in `src/content/content.ts`, search "FILL")
1. `social.email`, `social.linkedin`, `social.github`
2. `experience.entries` — company, role, dates, responsibilities, milestones
3. `projects[].href` — case-study URLs (leave `null` for "coming soon")
4. Replace `public/resume.pdf` (currently a placeholder)

`npm run build` prints a reminder while placeholders remain.
Project "problem" / "engineering decisions" text is **draft copy** written from your one-line briefs. Edit it so it matches what you actually built. No metrics are claimed anywhere.
Technology descriptions are neutral definitions, not claims of proficiency.

## Deploy to Vercel
Push to GitHub → Import in Vercel → deploy (no config needed). Optionally set `NEXT_PUBLIC_SITE_URL` to your domain for OG/canonical URLs.

## Notes
- Display font Clash Display loads from Fontshare (Satoshi fallback). To self-host, download it from fontshare.com into `public/fonts` and swap the `<link>` in `src/app/layout.tsx` for `@font-face`. Inter and JetBrains Mono are bundled.
- Static poster fallback (no WebGL, reduced motion, ≤2 CPU cores / ≤2 GB RAM): `public/posters/*.svg`. Test with `?static` in the URL.
- Scroll-driven lighting moods: `src/lib/mood.ts`.
