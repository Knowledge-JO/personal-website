# Changelog

## 2026-12-22: Residence case study corrected (branch `light-rebrand`, preview only)

- Asked for by the owner on 2026-12-22 ("correct the page"): the case study said they stopped duplicate rent reminders with a database rule, which they did not build.
- In their words, the work was a user problem: landlords and tenants both needed rent reminders without conflict, so scheduled reminders go to both on WhatsApp, important notices also go by email, and both sides stay in sync.
- Changed in `data/projects.js`: the Residence approach line and the "Reminders that cannot double-send" highlight.
- Same day, from the owner's answers: role now "Full stack developer · Residence Spaces", period March to November 2026; summary names what they worked on (admin dashboard, applications review screen, identity and income checks, scheduled reminders) in place of "primary author of the core domain services on a three-person team"; the approach no longer credits them with the application lifecycle; the "Approval as a multi-entity transition" highlight is removed because that work was not theirs. The owner then confirmed they built the whole admin dashboard, so the page says so and the line giving the admin-dashboard shell and subscription credits to a teammate is gone. Not live until the owner says so.
- Published the same day on the owner's "Settle the portfolio today", in a cautious form: every Residence claim they had not confirmed is removed (the identity-check retries and circuit breaker, the network workaround and photo compression, the Mono and Redis details, the one-time code for property changes, the five size figures, the "end to end" hooks and API client detail). The "By the numbers" block and the identity highlight are gone. The page credits the whole admin dashboard, work on the identity and income checks, connecting the outside identity service, and the reminders. Oré's role now reads "Full stack developer · Residence Spaces". The version before this is commit b4e4dd7; to restore it, promote the earlier production deployment in Vercel or reset `live` to that commit.

## 2026-12-15: knowledgejo.vercel.app is the main address

- Asked for by the owner on 2026-12-15 ("Switch it too"), after their outreach moved to linking knowledgejo.vercel.app.
- `SITE_URL` in `utils/seo.js` is now https://knowledgejo.vercel.app, so canonical links, the sitemap, robots.txt, link previews and structured data all point there. knowledge-okhakumhe.vercel.app still serves the same site and points search engines at knowledgejo.

## 2026-12-15: `main` brought level with `live`

- Asked for by the owner on 2026-12-15: merge the live branch into `main` so knowledgejo.vercel.app shows the new portfolio.
- `main` had no commits of its own past `live`, so this was a fast-forward and nothing on `main` was lost.
- knowledgejo.vercel.app was already serving the new site: its Vercel project builds production from `live`. Both addresses keep the canonical link on https://knowledge-okhakumhe.vercel.app.

## 2026-12-12: Fix crash when opening a case from Selected work (branch `light-rebrand`)

- Reported by the owner on 2026-12-12: on desktop, clicking a Selected work card opened an error page ("This page couldn't load").
- Cause: on desktop the Selected work section is pinned by GSAP, which moves the section into a pin-spacer. Leaving the page, React tried to remove the section from its old parent and threw "Failed to execute 'removeChild'".
- Fix: `components/sections/WorkStack.js` wraps the section in a plain div that React owns, so the pin-spacer lives inside it and React removes the wrapper instead. No visual change.

## 2026-12-11: SEO and content pass (branch `light-rebrand`)

- Asked for by the owner on 2026-12-11: an SEO and content check and optimization. Preview only.

What changed:

- The site's address for search engines and link previews is now https://knowledge-okhakumhe.vercel.app (one constant, `SITE_URL` in `utils/seo.js`). Before, every canonical and preview link pointed at the old knowledgejo.vercel.app.
- New `/sitemap.xml` (home, projects, nine case pages, contact) and `/robots.txt`.
- Every page has its own canonical link, title and description of about 155 characters. Case pages use "<name>: <subtitle>", or "<name> case study" where that would run past about 60 characters in search results.
- Link-preview images are generated from the brand colours: one for the site, and one per case in its tile colour. They replace the out-of-date `public/thumbnail.png`.
- Structured data for search: Person, WebSite and ProfessionalService with the pilot and packages on the home page; CreativeWork and breadcrumbs on each case page; a list of projects on /projects.
- Hero lead names who I work with (startups and agencies worldwide) and the first step (a small paid pilot). Case pages end with "See pilot and pricing" instead of a second link to all projects.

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
