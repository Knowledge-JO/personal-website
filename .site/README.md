# .site

The running record of this site: what it sells, what has changed, why, and what is next. People read it, and so do the agents in `.claude/agents`, before they touch the site.

## Files

- `CHANGELOG.md`: every change to the site, newest first, with branch, commit and status.
- `decisions.md`: dated decisions, each with the reason and the alternatives considered.
- `facts.md`: facts already checked and on the site, and facts that still need the owner.
- `offer.md`: the single source of truth for what is sold. Mirrors `data/services.js`.
- `brand.md`: voice, positioning line, visual system and motion rules.
- `backlog.md`: prioritised work still to do.

## The rule

Every change to the site adds a `CHANGELOG.md` entry and updates any file in this folder that it affects, in the same commit.
