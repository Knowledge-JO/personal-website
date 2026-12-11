# Decisions

Dated log. Newest decisions are added at the top of the list.

## 2026-12-11: Work on branches; merging is the owner's step

- Decision: all changes go on a branch. `main` deploys to production on Vercel, so merging to `main` is done only by the owner.
- Why: the live site at knowledgejo.vercel.app is what prospects see. Preview builds let the owner check a change before it goes live.
- Alternatives considered: committing straight to `main` (faster, but every mistake goes live at once).

## 2026-12-11: Update the existing site now, consider an immersive rebuild later

- Decision: reposition the current Next.js and Tailwind site now. Consider a later rebuild with Next.js, CSS Modules, Lenis and React Three Fiber.
- Why: outreach should not wait on a rebuild. The current site already works and only needed new copy, sections and a calmer UI.
- Alternatives considered: rebuilding first (delays outreach by weeks); never rebuilding (leaves the 3D and scroll work unshown).

## 2026-12-11: Keep the dark neon design, remove effects that delay or obscure content

- Decision: keep the dark void background and neon accents. Remove the first-visit boot screen, the CRT overlay and the glitch effect on the name.
- Why: the look is distinctive, but a client should read the offer in the first seconds without waiting or squinting.
- Alternatives considered: a full redesign (more work, no clear gain now); keeping every effect (slows first read, hurts accessibility).

## 2026-12-11: Nigerian clients quoted in naira

- Decision: the site says local projects are quoted in naira.
- Why: USD retainers do not fit most local budgets, and quoting in naira removes exchange-rate friction.
- Alternatives considered: USD for everyone (loses local work); a separate naira price list on the site (adds clutter).

## 2026-12-11: Dedicated tier shown, labelled for existing clients

- Decision: show the 80-hour Dedicated Engineering Partner package, labelled "For teams already working with me".
- Why: it anchors the other prices and shows the ceiling, while steering new clients to the pilot and the 40-hour package.
- Alternatives considered: hiding it (no anchor); offering it to anyone (too large a first commitment for both sides).

## 2026-12-11: Show prices publicly, no hourly figure

- Decision: show the pilot range and the three retainers on the site. Show no hourly figure. Extra hours are billed at the package rate.
- Why: public prices let clients qualify themselves before a call. Packages sell outcomes and a fixed scope rather than time.
- Alternatives considered: "Priced on a call" everywhere (still possible with `showPrices = false` in `data/services.js`); listing an hourly rate (invites comparison on rate alone).

## 2026-12-11: One engineer under his own name, not a studio brand

- Decision: present as one engineer, Knowledge Okhakumhe, not a company or studio.
- Why: agencies want one trusted engineer for white-label work; the case study write-ups already say sole engineer; and it is faster to launch with no new brand.
- Alternatives considered: a studio name (implies a team that does not exist and contradicts the write-ups).

## 2026-12-11: Light Cobalt rebrand on CSS Modules

- Context: the owner asked for a complete light rebrand with premium colours and readable fonts, a switch from Tailwind to CSS Modules, and an immersive but simple one-page experience with Lenis and Three.js. Two directions were mocked up (Cobalt; Stone and emerald).
- Decision: build Cobalt. White background, ink text, one cobalt accent, Inter Tight and Inter. Replace Tailwind with CSS Modules and tokens in `app/globals.css`. Add Lenis and a React Three Fiber hero (a sphere of linked points). Fold the home page into one page with a contact section; keep /projects and /contact routes so shared links still work.
- This replaces the 2026-12-11 decision to keep the dark neon design.
- Approved by the owner on 2026-12-11.

## 2026-12-11: Stone and emerald instead of Cobalt

- Context: the owner turned down the Cobalt build ("This is bad") and shared a motion-heavy landing page prompt to adapt, asking for stone and emerald in place of cobalt.
- Decision: keep the prompt's structure, type pairing and motion, filled with the portfolio's own content and original visuals (no copied names, copy or images). Use GSAP for the motion and drop Three.js and framer-motion. Cases show as designed colour tiles until real screenshots exist.
- Status: approved for a preview build on `light-rebrand` on 2026-12-11. Going live waits for the owner.
