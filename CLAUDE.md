# Knowledge Okhakumhe: portfolio site

Client-facing site for a backend-focused full-stack engineer who works with startups and agencies as a monthly development partner. Live at https://knowledge-okhakumhe.vercel.app/ from the `live` branch through Vercel; https://knowledgejo.vercel.app/ serves the same site (its Vercel project builds production from `live` too), and `main` matches `live` since 2026-12-15.

## Stack

- Next.js 16 (App Router), React 19, JavaScript (no TypeScript)
- CSS Modules: one `Name.module.css` next to each component; brand tokens as CSS variables in `app/globals.css`. No Tailwind.
- GSAP (ScrollTrigger, SplitText, DrawSVG, Inertia, Draggable) and Lenis, set up once in `components/motion/` (`MotionProvider`, `effects.js`); page-wide effects are data attributes, section motion lives in `components/sections/*`
- Fonts through `next/font`: Archivo (uppercase headlines) and Playfair (serif words, body). Brand rules in `.site/brand.md`
- Node 24 (see `.nvmrc`)

## Where things live

- `data/services.js`: services, engagement steps, pilot, packages, pricing notes, agency section, time zone, `showPrices`, `bookingUrl`
- `data/profile.js`: name, roles, tagline, bio, stats, principles, stack
- `data/projects.js`: case studies; `workStack` picks the five tiles in the home page stack (with their colour); `outcome` shows a result line when filled
- `app/page.js` is the single home page (hero, services, work, pricing, agencies, call to action, contact); `app/projects/page.js` lists every project; `app/contact/page.js` keeps old /contact links working; shared button in `components/ui/Button.js`
- `.site/`: the running record (changelog, decisions, facts, offer, brand, backlog)
- `.claude/agents/`: one agent per job; see `.claude/agents/README.md`

Copy belongs in `data/` files, not hard-coded in components.

## Rules

1. Work on a feature branch. Never commit to `main`, never merge, never deploy. Merging to `main` puts the site live, and that is the owner's step.
2. Every change adds a dated entry to `.site/CHANGELOG.md` and updates any other `.site/` file it affects.
3. Prices change in `.site/offer.md` and `data/services.js` in the same commit.
4. Never invent client names, results, numbers, testimonials or promises. Unverified facts go under "Needs the owner" in `.site/facts.md`.
5. The repo is public. No secrets, hourly rate, prospect lists, client contact details or private repo contents, in code or in `.site/`.
6. Write as one engineer ("I", never "we"), in plain words. Escape apostrophes in JSX with `&apos;`.
7. Motion must never delay or hide content, and must respect `prefers-reduced-motion`.
8. Do not add dependencies without the owner's approval.

## Normal flow for a change

content-writer or case-study-researcher, then ui-engineer, then seo-performance (if metadata or images changed), then qa-reviewer, then release-manager. The main session coordinates and gives each agent one job at a time.

## Commands

- `npm run dev`, `npm run build`, `npm run lint`
