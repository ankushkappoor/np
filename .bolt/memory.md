# Project memory

## Product intent & audience

- Personal multi-page portfolio for Ankush Kumar: first-year B.Tech ECE student and aspiring developer.
- Content must honestly represent a beginner journey — no invented projects, skills, or experience; no fake percentage bars.
- Audience: recruiters, mentors, peers; site doubles as a learning exercise and first project.
- Six separate pages with unique URLs/content (not a single-page scroll): Home, About, Skills, Projects, Education, Contact.
- Owner is a beginner — code and instructions must stay simple and easy to extend (add projects/skills by copying card blocks).
- Supabase database added (messages from contact form); read access via Supabase dashboard, possible future private admin page.

## Brand personality & voice

- Honest, humble, professional; tone of a student documenting a learning journey.
- No overclaiming; unfinished work is clearly labeled "in progress".

## Visual design & UX direction

- Light theme: soft off-white background, near-black/dark grey typography, calm green accent.
- Typography: Fraunces (serif headings) + Inter (body); balanced spacing, premium but minimal.
- Sticky navbar with active-page highlight (green underline), subtle hover effects, hamburger menu on mobile.
- Cards with gentle hover lift; sections fade in on scroll (IntersectionObserver-style animations).
- Contact form styled to match: stacked name/email/message fields with matching button styles; success/error feedback shown to the user.
- Deliberately avoid: gradients, glow, flashy 3D, purple, heavy animation.
- Consistent footer on every page with auto-updating year.
- Fully responsive; relative links (e.g. `about.html`) so it works locally and on GitHub Pages unchanged.

## Decisions, constraints & rationale

- Plain HTML/CSS/JS, no frameworks or libraries — beginner-friendly and deployable via GitHub Pages with no build complexity in output.
- One shared `style.css` and one `main.js` (mobile menu, footer year, scroll animations) across all six HTML files.
- Vite is present in the project; config builds all six pages plus form files; stylesheet/script load as plain files (not bundled) so local and production behave identically. A small copy plugin copies only site files (not internal folders).
- Supabase chosen for the contact-message database: `contact_messages` table with strong RLS — visitors can only insert (send) messages, never read/update/delete; owner reads via Supabase dashboard. Test message was inserted then removed.
- Connection settings live in `config.js` (Supabase URL/anon key only — no secrets), included in the deploy file list; only that file changes if the Supabase project changes. Never commit private keys.
- Build verified with all six pages plus form files included.

## Open questions & assumptions

- Real GitHub, LinkedIn, and email links not yet provided — placeholders in contact/projects pages await replacement.
- Assumes GitHub Pages with `/ (root)` on main branch as the deployment target.
- Possible future additions: private admin page to read messages, more projects/education/skills content slots.