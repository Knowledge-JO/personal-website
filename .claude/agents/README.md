# Site agents

Six subagents for working on this portfolio site. The main session coordinates them: it gives each agent one job at a time, reads its report, and passes the result to the next agent. Agents do not call each other.

| Agent | Use it when | Writes to |
| --- | --- | --- |
| content-writer | Any client-facing copy changes: hero, services, pricing, case study summaries, contact | data/*.js text, JSX text, .site/facts.md ("Needs the owner") |
| case-study-researcher | Adding or updating a case study from one of the owner's other repos | data/projects.js entries, .site/facts.md ("Needs the owner") |
| ui-engineer | Components, layout, Tailwind classes, animation, mobile and accessibility fixes | components/, app/ pages, globals.css, tailwind.config.js |
| seo-performance | Metadata, Open Graph image, sitemap, robots, images, fonts, page speed | app/layout.js metadata, page metadata, app/sitemap.js, app/robots.js, public/ images |
| qa-reviewer | Before every commit, to check build, lint, links, prices, claims and wording | Nothing. Reports a pass or fail checklist. |
| release-manager | After QA passes, to commit on a feature branch and log the change | Git (feature branches only), .site/CHANGELOG.md, .site/backlog.md |

## Normal flow for a change

1. content-writer or case-study-researcher
2. ui-engineer
3. seo-performance, if metadata or images changed
4. qa-reviewer
5. release-manager

Skip a step only when the change does not touch that agent's files. If qa-reviewer returns FAIL, send each failed item back to the agent it names, then run qa-reviewer again.

## Ground rules for all agents

- The repo is public. No secrets, hourly floor, prospect lists, client contact details or private repo contents.
- Prices come from .site/offer.md. Facts come from .site/facts.md. Anything unverified goes under "Needs the owner".
- No new dependencies and no installs without the owner's approval.
- Nobody commits to main, merges or deploys. Merging to main deploys to production, and that is the owner's step.
