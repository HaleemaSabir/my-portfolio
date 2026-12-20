# Project memory

## Product intent & audience

- Personal portfolio for Haleema Sabir, "Entry-Level Software Developer"; audience is recruiters and hiring managers.
- Single-page site with smooth-scroll sections: Hero, About, Skills, Featured Projects, Other GitHub Projects, Experience, Education (Certifications inside it), Contact.
- Projects pulled live from GitHub REST API by username. Featured repos manually selected in the data file with custom overview, problem, features, tech tags; remaining public repos appear automatically under "Other GitHub Projects".
- Contact form opens the user's email app pre-filled (no fake success); direct submission awaits a future backend (Node/Express/Mongo planned).

## Brand personality & voice

- Premium, refined, confident, professional — explicitly not playful, generic, template-like, or fashion/beauty/photography styled.
- Strictly honest content: no fabricated projects, experience, skill levels, screenshots, or success messages.

## Visual design & UX direction

- **Editorial redesign applied** (replacing the earlier conventional centered/dark design) while preserving all functionality and content.
- Exact palette: Ice Silver #DDE3E8, Deep Aubergine #3A0F34, Marigold #EAAA00; supporting Soft White #F8F9FA, Muted Grey #737780, Light Border #C9CDD2.
- Light mode: ice silver dominant bg, aubergine headings/nav/type, marigold highlights/buttons. Dark mode: deep aubergine dominant bg, ice silver text, marigold accent, sufficient contrast. Theme toggle persisted in localStorage.
- Asymmetric hero: oversized staggered name headline, italic serif tagline "Building ideas into meaningful digital experiences" (selected words in Marigold), mono uppercase headline label, location, two buttons (Explore Projects, Contact Me). Right side: code-drawn abstract botanical line illustration (marigold stems, aubergine florals, mono annotations) — no photos, no placeholder circles.
- Editorial system: numbered kicker rows (e.g. `(01) ABOUT ———`), large left-aligned serif headings, thin vertical grid lines in the app shell, hairline card borders, small uppercase mono labels, refined pill buttons, generous negative space, elegant hover transitions.
- Typography: serif display for headings, clean sans-serif body (Inter), mono for labels/kickers.
- Skills: five-column hairline-divided grid (collapses on mobile). Experience timeline with marigold nodes. Project cards use abstract SVG covers (botanical lines on aubergine) — never presented as real screenshots; live demo button only when a real URL exists.
- Responsive: hero stacks vertically on mobile, oversized type scales down without overflow, artwork scales, nav stays accessible.
- Stack: React + TypeScript + Vite, Tailwind, lucide-react icons, `@/` aliases, modular reusable components under `src/`; existing components reused, no unnecessary dependencies; accessibility prioritized.

## Decisions, constraints & rationale

- Old multi-page router app removed; old Home and Download CV button removed (no CV file exists) — restore when the user provides one.
- Old centered hero and empty circular placeholder replaced by the asymmetric editorial composition per explicit user request.
- GitHub loading, error-with-retry, and empty states implemented; Certifications shows a truthful empty state until entries exist.
- Stale files cleaned up; build/type check verified clean. A preview "missing-file error" seen once was stale — the file existed and compiled.

## Open questions & assumptions

- Missing from user: GitHub username (site shows empty state until set), real email address, LinkedIn URL, which repos to feature plus custom descriptions/tech tags, internships and certifications to add.
- No CV file yet; Download CV pending.