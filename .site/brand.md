# Brand

## Voice

- First person singular: "I", never "we".
- Plain words. Confident, no hype.
- No invented numbers. Every figure must be in `facts.md` under Checked.
- Escape apostrophes in JSX (`&apos;` or `{"'"}`) so lint passes.

## Positioning line

"Backend-focused full-stack engineer who helps startups and agencies build, integrate and scale software, including AI features."

## Visual

- Background: dark void.
- Neon accents: cyan, magenta, violet, lime, amber.
- Fonts: Orbitron (display), Rajdhani (body), JetBrains Mono (labels).
- Use the existing utility classes in `app/globals.css` (for example `panel`, `panel-hover`, `hud-label`, `rule-neon`, `clip-hud`, `clip-notch`, `clip-tag`, `text-glow-cyan`, `text-glow-magenta`, `text-chrome`, `grid-fine`) and the Tailwind theme in `tailwind.config.js` before adding new ones.

## Motion

- Motion must never delay or hide content. No boot screens, overlays or effects that obscure text.
- Respect reduced motion: use framer-motion's `useReducedMotion` and the `prefers-reduced-motion` rules in `app/globals.css`.
