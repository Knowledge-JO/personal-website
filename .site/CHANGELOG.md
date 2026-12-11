# Changelog

## 2026-12-11: Case study pages (branch `light-rebrand`)

- Asked for by the owner on 2026-12-11: the "View case" cards in Selected work should open a page of their own. Preview only.

What changed:

- New page for every project at `/projects/<id>`, built only from `data/projects.js`: name and brief, a colour panel in the case's tile colour with role, period, scope and domain, the numbers, problem and approach, engineering highlights, stack, links (or the private-source note), the next case and a call to book a call.
- Sections with no data (result, picture, links) are left out rather than shown as placeholders. The missing facts are listed under "Needs the owner" in `facts.md`.
- "View case" on the home page and "Read the case study" on /projects now go to these pages. Old `/projects#<id>` links forward to the matching page. The pop-up write-up on /projects is no longer used.

## 2026-12-11: Hero animated background (branch `light-rebrand`)

- Asked for by the owner on 2026-12-11: take away the mouse-follow project card in the hero and use an animated background instead. Preview only.

What changed:

- Hero: the cursor project card is gone. Behind the headline, soft emerald, mint, brass and sand light drifts slowly over stone, two thin ring outlines turn, and a faint dot field breathes. It does not follow the pointer.
- The background pauses while the hero is off screen and stands still under reduced motion.

## 2026-12-11: Layout fixes from the browser check (branch `light-rebrand`)

- Approved by the owner on 2026-12-11 ("Fix all four"), preview only. Found by checking the preview in a real browser on desktop and phone.

What changed:

- Hero card: waits for the cursor to move before it appears and fades after a short rest, so a resting cursor never covers the headline.
- Nav bar: a frosted backing in the page colour (night green on the dark section) fades in once the page scrolls, so the name and buttons no longer sit on top of content.
- Serif words: Playfair optical size lowered from 120 to 60. At 120 the thin crossbar of "H" vanished on ordinary screens ("SHIP" read as "SI IIP").
- "Selected work": the intro column is wider and each word stays whole, so "SELECTED" no longer splits into "SELECT / ED".

## 2026-12-11: Stone and emerald redesign (branch `light-rebrand`)

- Approved by the owner on 2026-12-11 ("Rebuild it"), preview only. Replaces the Cobalt build on the same branch, which the owner turned down.

What changed:

- Stone page, ink text, emerald accent, night green dark section; Archivo uppercase headlines with light Playfair words, Playfair body.
- GSAP motion layer in `components/motion/`: load wipe, letter reveals, drawn underlines, weight that follows the cursor, theme switch, Lenis on the GSAP ticker.
- Home page: hero with a cursor project card, tool marquee, pinned stack of five case tiles, "Start small, then stay" dark section with rising cards, packages, contact.
- Packages added: gsap. Removed: three, @react-three/fiber, framer-motion.

## 2026-12-11: Light Cobalt rebrand (turned down, replaced) (branch `light-rebrand`)

- Approved by the owner on 2026-12-11 (direction and new packages).

What changed:

- New light brand: white background, cobalt accent, Inter Tight and Inter. Tokens in `app/globals.css`.
- Tailwind removed; every component now has its own CSS Module. Shared `Button` in `components/ui/`.
- One home page: hero, services, selected work, pricing, agencies, call to action, contact.
- Hero 3D scene (three and @react-three/fiber): a slowly turning sphere of linked points that leans toward the cursor; still frame under reduced motion; pauses off screen.
- Lenis smooth scrolling with in-page anchors.
- Project write-ups open in an accessible dialog on cards; `/projects#id` opens one directly.
- Removed: dark neon styling, glitch and scramble text, boot screen, marquee, counters.
- Packages added: lenis, three, @react-three/fiber. Removed: tailwindcss, postcss, autoprefixer.

Newest first. Each entry gives the date, branch, commit and status.

## 2026-12-11: Running record and agents

- Branch: `freelance-client-site`
- Status: on a branch, not merged, not live.

Added:

- `.claude/agents` with six agents.
- `.site` folder (this record).
- `CLAUDE.md`.
- A pull request template.

## 2026-12-11: Site repositioned for client work

- Branch: `freelance-client-site`
- Commit: `a0b2636` (Pitch the site to clients: services, case studies, pricing)
- Status: on a branch, not merged, not live. Vercel preview build passed.
- Approved by the owner on 2026-12-11.

What changed:

- Repositioned the site from job hunting to client work.
- Hero: new positioning line, "Available for new clients", and two buttons, "Book a 15-minute call" and "See pricing".
- "Who you'll work with" replaces "Who you're hiring".
- New Services section: backend engineering, AI integration, full-stack product.
- Case studies ChainPaye, Amani and Optimus Gate, each labelled by service line, with an optional `outcome` field.
- How I work and pricing section: 15-minute call, paid pilot ($600 to $1,000), retainers at $800 for 20 hours, $1,600 for 40 hours (marked "Start here") and $3,200 for 80 hours (for teams already working with him).
- White-label section for agencies.
- Closing call to action.
- Contact page and footer copy.
- Page metadata.
- Calmer UI: removed the first-visit boot screen, the CRT overlay and the glitch effect on the name; plain labels.
