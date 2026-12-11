# Brand

The site uses the Stone and emerald direction, approved by the owner on 2026-12-11 (it replaced Cobalt, which the owner turned down). The editable design plan lives in a Claude Doc, "Portfolio rebrand design plan"; this file is the copy that ships with the code.

## Voice

- First person singular: "I", never "we".
- Plain words. Confident, no hype.
- No invented numbers. Every figure must be in `facts.md` under Checked.
- Escape apostrophes in JSX (`&apos;` or `{"'"}`) so lint passes.

## Positioning line

"Backend-focused full-stack engineer who helps startups and agencies build, integrate and scale software, including AI features."

## Colour

All colours are CSS variables in `app/globals.css`. Components never hard-code new colours.

| Token | Value | Use |
| --- | --- | --- |
| `--stone` | #F5F2EC | Page background |
| `--ink` | #16181B | Text, the Optimus Gate tile |
| `--muted` | #5E625F | Secondary text |
| `--line` | #E4DFD5 | Hairlines, card borders |
| `--emerald` | #0E6B52 | Buttons, links, underlines, the package to start with |
| `--emerald-deep` | #0B5A45 | Button hover |
| `--night` | #0E3B30 | The dark "How I work" section, footer |
| `--brass` | #C59A50 | Small accents, the Amani tile |
| `--mint` | #7FB8A4 | Text and focus on night green, the Residence tile |
| `--sand` | #D9CFBE | The Amani MCP tile |

## Type

- Archivo (variable): headlines in uppercase, weight 700, width 72, line height 0.8em. Hero 9rem, sections 8rem.
- Playfair (variable): light serif words inside headlines (`.alt`, weight 300), body and lead text (`.para`), eyebrows in sentence case.
- The root font size is fluid (100vw/90, capped at 21.333px; 100vw/60 up to 991px; 100vw/24.375 up to 600px), so everything is sized in rem.

## Motion

GSAP with ScrollTrigger, SplitText, DrawSVG, Inertia and Draggable, and Lenis smooth scrolling on the GSAP ticker. The shared layer is `components/motion/`; page-wide effects are switched on with data attributes (see `components/motion/effects.js`):

- Load: emerald scribble wipes away once fonts are in; hero text rises in by letter.
- `data-scroll-reveal`, `data-draw-line`, `data-font-weight-hover` (letters near the cursor change weight), `data-page-theme="dark"` (page turns night green), `data-cursor-marquee-text` (cursor label).
- Section motion: hero animated background (drifting emerald, mint and brass light, turning ring outlines, a breathing dot field; no cursor follow), tool marquee that flips with scroll direction, pinned 3D work stack with a rotating badge, rising cards you can flick in the dark section.

## Phones and access

- No pinning, cursor effects or dragging below 992px or without a mouse; sections stack.
- Under `prefers-reduced-motion` nothing moves and everything shows at once. If GSAP fails, a 4-second failsafe shows all content.
- Visible focus everywhere (emerald on stone, mint on night green). Split text keeps a hidden copy for screen readers.
