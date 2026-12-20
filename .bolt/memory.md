# Project memory

## Product intent & audience

- Personal portfolio for Haleema Sabir, "Entry-Level Software Developer"; audience is recruiters and hiring managers.
- Single-page site with smooth-scroll sections: Hero, About, Skills, Featured Projects, Other GitHub Projects, Experience, Education (Certifications inside it), Contact.
- Projects pulled live from GitHub REST API; username now set to `HaleemaSabir` (verified profile, 8 public repos). Featured repos manually selected in the data file with custom overview, problem, features, tech tags; remaining public repos appear automatically under "Other GitHub Projects".
- Contact form opens the user's email app pre-filled (no fake success); direct submission awaits a future backend (Node/Express/Mongo planned).
- Pre-deployment review pass completed: all sections implemented, links verified, lint/type-check/build clean; no deployment yet (explicitly on hold).

## Brand personality & voice

- Premium, refined, confident, professional — explicitly not playful, generic, template-like, or fashion/beauty/photography styled.
- Strictly honest content: no fabricated projects, experience, skill levels, screenshots, or success messages.

## Visual design & UX direction

- **Editorial design** applied (replacing an earlier conventional centered/dark design) while preserving all functionality and content.
- Exact palette: Ice Silver #DDE3E8, Deep Aubergine #3A0F34, Marigold #EAAA00; supporting Soft White #F8F9FA, Muted Grey #737780, Light Border #C9CDD2. Confirmed consistent across both themes.
- Light mode: ice silver dominant bg, aubergine headings/nav/type, marigold highlights/buttons. Dark mode: deep aubergine dominant bg, ice silver text, marigold accent. Theme toggle persisted in localStorage.
- Asymmetric hero: oversized staggered name headline, italic serif tagline "Building ideas into meaningful digital experiences" (selected words in Marigold), mono uppercase headline label, location, two buttons (Explore Projects, Contact Me). Right side: code-drawn abstract botanical line illustration (marigold stems, aubergine florals, mono annotations) — no photos, no placeholder circles.
- Editorial system: numbered kicker rows (e.g. `(01) ABOUT ———`), large left-aligned serif headings, thin vertical grid lines in the app shell, hairline card borders, small uppercase mono labels, refined pill buttons, generous negative space, elegant hover transitions.
- Typography: serif display for headings, clean sans-serif body (Inter), mono for labels/kickers.
- Skills: five-column hairline-divided grid (collapses on mobile). Experience timeline with marigold nodes. Project cards use abstract SVG covers (botanical lines on aubergine) — never presented as real screenshots; no external images exist anywhere, so broken images are impossible; live demo button only when a real URL exists.
- Responsive: hero stacks vertically on mobile, oversized type scales down without overflow, artwork scales, mobile menu + scrollspy verified; nav stays accessible on tablet/desktop/mobile.
- Stack: React + TypeScript + Vite, Tailwind, lucide-react icons, `@/` aliases, modular reusable components under `src/`; existing components reused, no unnecessary dependencies; accessibility prioritized.

## Decisions, constraints & rationale

- Old multi-page router app removed; old Home and Download CV button removed (no CV file exists) — restore when the user provides one.
- Old centered hero and empty circular placeholder replaced by the asymmetric editorial composition per explicit user request.
- GitHub loading, error-with-retry, and empty states implemented; Certifications shows a truthful empty state until entries exist.
- Cleanup during review: removed an unused `Presentation` import (leftover from timeline redesign); verified no placeholder text elsewhere; stale files cleaned; build/type check verified clean.
- User instruction for review phase: do not redesign, do not remove functionality unnecessarily, do not deploy.
- Known issue: the `my-portfolio` repo itself appears as a project card; user asked to confirm before it's excluded (offer pending, not yet applied).

## Open questions & assumptions

- Missing from user: real email address (currently a placeholder in contact card and "Send via Email" button), LinkedIn URL (placeholder across hero-adjacent footer, Contact card, footer — user may supply or ask for link removal), CV file, internships and certifications to add.
- 7 of 8 repos have no GitHub description, so "Other GitHub Projects" cards show a truthful "No description provided in the repository yet." note; fix is user-side (GitHub descriptions) or featuring repos with custom text.
- No repos featured yet: Featured Projects shows a polite empty note; user was asked to pick 1–3 repos to co-write overview/problem/features/tech tags.
- Review was static/programmatic only; a visual pass through both themes is still recommended before sharing the site.