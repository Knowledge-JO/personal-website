# Facts

## Checked

Facts already on the site, and where they come from.

- ChainPaye: backend engineer, 3-engineer team at CapitaDApps, Nov 2025 to Jan 2026. Source: `data/projects.js`.
- Amani: sole engineer, Jan to Aug 2026. Source: `data/projects.js`.
- Optimus Gate: sole engineer, Jun to Jul 2026. Source: `data/projects.js`.
- Case study service lines: ChainPaye is backend engineering, Amani is AI integration, Optimus Gate is full-stack product. Source: `serviceLine` in `data/projects.js`.
- Site address: https://knowledge-okhakumhe.vercel.app, served from the `live` branch since 2026-12-11 at the owner's request. It is the canonical URL in `utils/seo.js`. knowledgejo.vercel.app serves the same site: its Vercel project (personal-website) builds production from `live`, checked 2026-12-15. Both addresses point search engines at knowledge-okhakumhe.vercel.app. `main` was brought level with `live` on 2026-12-15 at the owner's request.
- Location: Lagos, Nigeria, working worldwide. Source: `data/profile.js`.
- Time zone: Lagos, UTC+1. Source: `availability` in `data/services.js`.
- Call overlap: 3 to 5 PM Lagos time, which is 9 to 11 AM in New York and 2 to 4 PM in London in winter. Source: `availability` in `data/services.js`.
- Public links (GitHub, LinkedIn, X) and the public contact email. Source: `data/profile.js`.

## Needs the owner

- A client-facing result for each case study (users, transactions, time saved): ChainPaye, Amani, Optimus Gate, Residence and the Amani MCP layer. Goes in the `outcome` field and shows as "Result" on the case page.
- A screenshot or short screen recording for each case page (`imageSrc` in `data/projects.js`). Only Sentinel Finance has one.
- Permission to name each client.
- Live links or demo videos for the case studies. Every project but Sentinel Finance has none, so its page shows the private-source note.
- A booking link (Cal.com or Calendly) for `bookingUrl` in `data/services.js`.
- Whether a custom domain will replace knowledge-okhakumhe.vercel.app (change `SITE_URL` in `utils/seo.js`), and which of knowledge-okhakumhe.vercel.app or knowledgejo.vercel.app is the main address (both serve the same site; canonical is knowledge-okhakumhe until the owner chooses).
- A testimonial after the first pilot.
