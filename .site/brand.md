# Brand

The site uses the Cobalt direction, approved by the owner on 2026-12-11. The editable design plan lives in a Claude Doc, "Portfolio rebrand design plan"; this file is the copy that ships with the code.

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
| `--bg` | #FFFFFF | Page background |
| `--bg-soft` | #F6F7FB | Pricing band |
| `--panel` | #EEF1FF | Soft cobalt chips and tiles |
| `--ink` | #0B0D12 | Text, dark package card |
| `--muted` | #5B6170 | Secondary text |
| `--line` / `--line-strong` | #E7E9F0 / #D3D7E3 | Hairlines, card borders |
| `--field-border` | #8A91A3 | Form fields (3:1 against white) |
| `--accent` | #2F4BFF | Buttons, links, the recommended package, the call-to-action band |
| `--accent-2` | #13B8A6 | Occasional teal points in the 3D hero only |
| `--live` | #16A34A | "Taking on new clients" dot |

One accent leads. Cobalt marks what matters: buttons, links and the package to start with.

## Type

- Headings: Inter Tight 600 to 700, tracking -0.02em, line height 1.08.
- Body: Inter, 17px, line height 1.6; lead text up to 19px.
- Labels at least 13px, sentence case. No tracked capitals, no monospace labels.
- JetBrains Mono only for code.

## Layout

- One long home page; content up to 1200px wide, gutters of at least 16px.
- Three-column grids collapse to one column below 900px.
- Cards: white, 18px radius, hairline border, soft shadow.

## Motion

- Motion must never delay or hide content. The headline paints at once; the 3D scene loads after it.
- Lenis smooth scrolling and the 3D scene switch off under `prefers-reduced-motion`; the scene then shows one still frame.
- The 3D scene pauses when the hero is off screen and uses fewer points on small screens.
- Reveals: fade and rise about 18px, once.
