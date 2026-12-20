# Project memory

## Product intent & audience

- Personal portfolio for Haleema Sabir, "Entry-Level Software Developer"; audience is recruiters and hiring managers.
- Single-page site with smooth-scroll sections: Hero, About, Skills, Featured Projects, Other GitHub Projects, Experience, Education (Certifications inside it), Contact.
- Projects pulled live from GitHub REST API (username `HaleemaSabir`, 8 public repos). Featured repos are manually defined in the data file with custom overview, features, tech tags; remaining public repos appear under "Other GitHub Projects".
- Contact form opens the user's email app pre-filled (no fake success); direct submission awaits a future backend (Node/Express/Mongo planned).
- Content sync pass completed per user's explicit checklist: real contact info, four featured projects, four experience roles, education, certifications, skills — all updated content-only, no design or functionality changes. Lint/type-check/build verified clean; no deployment yet (on hold).

## Brand personality & voice

- Premium, refined, confident, professional — explicitly not playful, generic, template-like, or fashion/beauty/photography styled.
- Strictly honest content: no fabricated projects, links, proficiency percentages, screenshots, or success messages; repo links only when verified to exist.

## Visual design & UX direction

- **Editorial design** (replaced an earlier conventional centered/dark design) with all functionality preserved.
- Palette: Ice Silver #DDE3E8, Deep Aubergine #3A0F34, Marigold #EAAA00; supporting Soft White #F8F9FA, Muted Grey #737780, Light Border #C9CDD2. Consistent across both themes (light: ice silver bg/aubergine type/marigold accent; dark: aubergine bg/ice silver text). Theme toggle persisted in localStorage.
- Asymmetric hero: oversized staggered name headline, italic serif tagline "Building ideas into meaningful digital experiences" (select words in Marigold), mono uppercase label, location, Explore Projects + Contact Me buttons. Right side: code-drawn abstract botanical line illustration (marigold stems, aubergine florals, mono annotations) — no photos, no placeholder circles.
- Editorial system: numbered kicker rows (`(01) ABOUT ———`), large left-aligned serif headings, thin vertical grid lines, hairline card borders, small uppercase mono labels, refined pill buttons, generous negative space, elegant hover transitions.
- Typography: serif display headings, Inter body, mono labels/kickers.
- Skills: five-category hairline-divided grid (collapses on mobile). Experience timeline with marigold nodes. Project cards use abstract SVG covers (botanical lines on aubergine) — never presented as screenshots; no external images anywhere, so broken images are impossible. No "Live Demo" buttons (no deployment URLs exist).
- Responsive: hero stacks on mobile, oversized type scales without overflow, mobile menu + scrollspy verified across breakpoints.
- Stack: React + TypeScript + Vite, Tailwind, lucide-react icons, `@/` aliases, modular components under `src/`; existing components reused, no unnecessary dependencies; accessibility prioritized.

## Decisions, constraints & rationale

- Old multi-page router app removed; Download CV button removed (no CV file exists) — restore when provided.
- Contact placeholders fully replaced with real email, LinkedIn URL, and location (Islamabad, Pakistan); GitHub link was already correct.
- Featured projects added with user-supplied text: Spraxis (final year project, React Native/Firebase/OpenAI/Speech-to-Text/AR), Smart Community marketplace (smart-platform, MERN + Socket.IO), VendorHub (React/Node/Express/Mongo), Social Connect (Flutter/Firebase). Repo names verified against the GitHub profile; links point to real repos.
- VendorHub is personal/academic — must appear only under Projects, never under Work Experience (confirmed excluded).
- Experience replaced with four roles: TEYZIX CORE (May–Jul 2026), DevSphere (Apr–Jun 2026), Developers Hub (Jul–Sep 2025), IMSG Secondary School teaching faculty (Apr 2024–May 2026), using user-supplied descriptions verbatim.
- Education: PMAS Arid Agriculture University, Rawalpindi; BS Software Engineering; Oct 2022–May 2026; CGPA 3.46; six coursework items.
- Certifications: five added (McKinsey Forward, TEYZIX CORE, DevSphere, Developers Hub, NFTP).
- Skills rebuilt into user's five categories exactly (Programming, Frameworks & Technologies, Databases, Tools & Concepts, Languages) — no TypeScript, no invented proficiency percentages.
- `my-portfolio` repo now excluded from "Other GitHub Projects"; featured repos no longer duplicate into the general list (prior open question resolved).
- Review phase rules: do not redesign, do not remove functionality unnecessarily, do not deploy; content-only changes; lint/type-check/build kept clean.

## Open questions & assumptions

- `smart-platform` as the repo for the Smart Community marketplace is inferred from the user's 8 public repos, not confirmed by the user — pending confirmation.
- CV file still missing; internships may expand; user-side GitHub descriptions still absent for 7 of 8 repos, so non-featured repos show the truthful "No description provided in the repository yet." note.
- No repo deployments exist, so live-demo buttons remain omitted until real URLs are provided.
- Visual pass through both themes recommended before sharing; LinkedIn URL and internship dates taken from user input without external validation.