# Project memory

## Product intent & audience

- Personal portfolio for Haleema Sabir, entry-level Software Developer; audience is recruiters and hiring managers.
- React Router pages: Home, About, Skills, Projects, Experience, Education, Contact — all sections must be preserved.
- Hero has name, animated/typing title, availability badge, social links, View Projects + Download CV buttons.
- Projects: image cards with description, tech-stack tags, GitHub + live-demo links. Contact form shows client-side confirmation (frontend-only; no backend yet).
- Future plan: Node.js/Express + MongoDB backend; frontend structured with centralized data file and clean separation to support that.

## Brand personality & voice

- Professional, corporate, minimal, elegant — recruiter-friendly, not flashy.
- Design direction deliberately moved from the earlier blue/neutral palette to a lavender + purple palette per user request.

## Visual design & UX direction

- Lavender/purple palette: soft lavender tints on light backgrounds; deep charcoal background with soft lavender accents in dark mode. Contrast tuned for text, cards, buttons, chips in both themes.
- Typography: Fraunces (serif) headings paired with Inter body text.
- Consistent section styling: shared card style, heading treatment, spacing rhythm, subtle hover lifts on cards/buttons.
- Sticky nav with blur backdrop + light/dark theme toggle; theme persisted in localStorage and restored on refresh.
- Subtle scroll-reveal animations, smooth scrolling, typing cursor effect on hero title.
- Fully responsive (mobile/tablet/desktop): nav collapses to mobile menu (includes Education link); overflow safeguard prevents horizontal scroll; verified hero, skill cards, project cards, experience timeline, contact form reflow correctly.
- Stack: Tailwind CSS, lucide-react icons, `@/` path aliases; reusable components under `src/`.

## Decisions, constraints & rationale

- Editable content (projects, skills, experience, etc.) centralized in a single data file for one-edit swaps; real details for name, title, education, skills, and interests are now filled in.
- No additional UI/icon packages beyond stack defaults; no backend functionality to be added yet.
- Desktop design kept unchanged where possible during responsiveness fixes.
- Broken navigation, buttons, layout, and console errors reviewed — build and type check pass.

## Open questions & assumptions

- Still placeholders: real projects, experience, certifications, email, and social links.
- CV file needed to make Download CV functional.
- Project card images may need replacement with real screenshots.
- Contact form and CV download remain frontend-only until backend wiring (Node/Express/Mongo) is requested.