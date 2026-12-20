# Project memory

## Product intent & audience

- Personal portfolio for Haleema Sabir, "Entry-Level Software Developer"; audience is recruiters and hiring managers.
- Redesigned from a multi-page React Router app into a single-page site with nine smooth-scroll sections: Hero, About, Skills, Featured Projects, Other GitHub Projects, Experience, Education (Certifications inside it), Contact.
- Projects are pulled live from the GitHub REST API by username. Featured repos are manually selected in the data file with custom overview, problem, features, and tech tags; remaining public repos appear automatically under "Other GitHub Projects" with GitHub descriptions.
- Contact form does not fake success: it opens the user's email app pre-filled, with a note that direct submission awaits a backend. No backend at this stage.

## Brand personality & voice

- Premium, refined, confident, professional — explicitly not playful, generic, or template-like. Recruiters are the target audience.
- Strictly honest content: no fabricated projects, experience, skills levels, screenshots, or success messages.

## Visual design & UX direction

- Three-colour identity: Ice Silver #E8EAED (light backgrounds), Deep Aubergine #321B35 (headings, nav, dark sections, buttons), Marigold #F2B544 (sparing accent for highlights, active states, icons, CTAs). Supporting: Soft White #FAFAFB, Muted Grey #777780.
- Light mode: ice silver bg, aubergine typography/nav, white/soft-silver cards. Dark mode: deep aubergine dominant bg, ice silver text, subtle contrasting card surfaces.
- Avoid excessive gradients, decorative clutter, progress bars, exaggerated skill levels.
- Typography: Fraunces serif headings + Inter body.
- Fixed nav with scrollspy highlighting and smooth scrolling; mobile menu; light/dark toggle persisted in localStorage.
- Project cards use abstract/generated covers only — never presented as real app screenshots. Live demo button only when a real URL exists.
- Subtle transitions/refined hover interactions; performance and accessibility/contrast prioritized.
- Stack: React + TypeScript + Vite, Tailwind, lucide-react icons, `@/` aliases, reusable components under `src/`.

## Decisions, constraints & rationale

- Old multi-page Home and Download CV button removed (no CV file exists yet); restored only when the user provides one.
- GitHub loading, error-with-retry, and empty states implemented; Certifications shows a truthful empty state until entries exist.
- Old router-based pages replaced by single-page sections; stale files cleaned up; build verified clean.

## Open questions & assumptions

- Missing from user: GitHub username (site shows empty state until set), real email address, LinkedIn URL, which repos to feature plus custom descriptions/tech tags, internships and certifications to add.
- No CV file yet; Download CV is pending.
- Contact form direct submission awaits future backend integration (Node/Express/Mongo planned).