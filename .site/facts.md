# Facts

## Checked

Facts already on the site, and where they come from.

- ChainPaye: backend engineer, 3-engineer team at CapitaDApps, Nov 2025 to Jan 2026. Source: `data/projects.js`.
- Amani: sole engineer, Jan to Aug 2026. Source: `data/projects.js`.
- Optimus Gate: sole engineer, Jun to Jul 2026. Source: `data/projects.js`.
- Case study service lines: ChainPaye is backend engineering, Amani is AI integration, Optimus Gate is full-stack product. Source: `serviceLine` in `data/projects.js`.
- Main site address: https://knowledgejo.vercel.app, chosen by the owner on 2026-12-15 ("Switch it too"). It is the canonical URL in `utils/seo.js`. Its Vercel project (personal-website) builds production from `live`. https://knowledge-okhakumhe.vercel.app (Vercel project knowledge-okhakumhe, also from `live`) serves the same site and points search engines at knowledgejo. `main` is kept level with `live` at the owner's request.
- Location: Lagos, Nigeria, working worldwide. Source: `data/profile.js`.
- Time zone: Lagos, UTC+1. Source: `availability` in `data/services.js`.
- Call overlap: 3 to 5 PM Lagos time, which is 9 to 11 AM in New York and 2 to 4 PM in London in winter. Source: `availability` in `data/services.js`.
- Public links (GitHub, LinkedIn, X) and the public contact email. Source: `data/profile.js`.

## Needs the owner

- Residence (owner, 2026-12-22): role is full stack developer at Residence Spaces, March to November 2026 (not to be called industrial training). They built the whole admin dashboard ("I built everything"), including the applications review screen, worked on the identity checks (and connected the outside identity service themselves), the income checks and the scheduled rent reminders for landlord and tenant on WhatsApp and email. Not theirs: the approval-to-tenancy steps, rental applications beyond the reminders, the duplicate-reminder database rule. Not confirmed, so not to be claimed: "primary author", "three-person team".
- Residence, removed from the page on 2026-12-22 because the owner had not confirmed them (add back only on their word): the five size figures (107 core API routes, 22 Prisma models, 40 migrations, 3 apps, 8 admin API routes), Dojah circuit breaker, retries, IPv4 workaround and sharp compression, Mono webhooks with Redis-cached account IDs, OTP-gated property mutations, "applications table, hooks and API client, end to end". The stack list still names Redis and Mono.
- A client-facing result for each case study (users, transactions, time saved): ChainPaye, Amani, Optimus Gate, Residence and the Amani MCP layer. Goes in the `outcome` field and shows as "Result" on the case page.
- A screenshot or short screen recording for each case page (`imageSrc` in `data/projects.js`). Only Sentinel Finance has one.
- Permission to name each client.
- Live links or demo videos for the case studies. Every project but Sentinel Finance has none, so its page shows the private-source note.
- A booking link (Cal.com or Calendly) for `bookingUrl` in `data/services.js`.
- Whether a custom domain will replace knowledgejo.vercel.app (change `SITE_URL` in `utils/seo.js`).
- A testimonial after the first pilot.
