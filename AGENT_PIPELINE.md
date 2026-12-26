# Agent pipeline

This repository contains real hotel redesign concepts, evidence-led audits, and
publication tooling. It is an operating system for future agents and for
human-reviewed freelance outreach, not a source of invented hotel facts or
automated cold-messaging.

## Start here

1. Read [AGENTS.md](AGENTS.md).
2. Read the property brief, `MARKET_AUDIT.md`, and `PHOTO_SOURCES.md` when present.
3. Read the live official hotel site and clearly label primary facts as `observed`,
   `inferred`, or `unverified`.
4. Inspect 2-3 existing redesigns before choosing a direction, but do not clone
   one identity. Each property should have its own information architecture,
   typography, image logic, motion, and conversion approach.
5. Use [the agent handoff checklist](docs/agent-pipeline/AGENT_HANDOFF.md).

## Three workstreams

### 1. Rebuild a hotel website

- Understand the hotel's actual guest segments and customer jobs before styling.
- Use real, licensed/source-known photos; never present generated or fabricated
  hotel imagery as real.
- Preserve the existing stack and build conventions unless a documented reason
  supports a change.
- For TanStack sites, do not edit `src/routeTree.gen.ts`.
- For static Goa sites, edit source/build inputs and run the site's build tool;
  do not treat generated `public/*` pages as the only source.
- Keep the exact footer phrase
  `Independent design proposal. Not the official website.` and keep it only in
  footers, unless a documented legal/commercial review requires a change.

### 2. Produce an audit or SEO/GEO analysis

- Use public evidence and snapshot dates.
- Separate facts, interpretation, estimate, and unavailable data.
- Cover official digital funnel, search visibility, local discovery, reviews,
  customer journey, conversion friction, seasonality/festivals, distribution,
  and 90-day/12-month actions.
- For GEO/AI-search work, document which claims can be verified and which
  sources/third-party listings need correction.
- Never represent an inferred score or revenue estimate as an audited metric.

### 3. Support freelance outreach

- Use only public, business-appropriate contacts.
- Verify names and roles before addressing them.
- Human-review every message; do not send autonomously.
- Track consent, opt-out, follow-up, response, and next action.
- A response is not a sale; the goal is relevance and a useful conversation.
- Never spam, scrape private data, impersonate a hotel, or misuse credentials.

## Repository map

- `websites/<property>/`: property implementation, audit, source notes
- `docs/design/briefs/`: source-of-truth hotel briefs
- `docs/design/kit/`: shared design patterns
- `docs/design/site-check/`: screenshots/checks
- `docs/research/`: deeper market and contact research
- `docs/agent-pipeline/`: reusable agent, audit, and outreach workflows
- `REDESIGN_HANDOFF.md`: legacy handoff; use it with current repository state,
  not as automatic truth

## Definition of done

An agent task is done only when it includes:

- a concise evidence/status summary
- changed files and validation performed
- unresolved questions or source limitations
- for outreach, drafted messages and tracker updates without unauthorized sends
- for publication, a verified commit/push/deploy result if requested
