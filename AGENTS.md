Motion lives in `src/lib/motion.ts` (Lenis driven by the GSAP ticker; pages opt in via `data-reveal`, `data-split`, `data-stagger`, `data-parallax`, `data-theme` attributes) so every page shares one scroll engine.
Hover transforms go on inner `.zoom`/`.lift` elements, never on the element GSAP animates, so hover and scroll-linked transforms never fight.
The header inks itself from `html[data-ink]`, set by section scroll triggers, so no React state re-renders on scroll.

Do not edit auto-generated files (e.g. `src/routeTree.gen.ts`). Do not put secret values in the repo.

## Repository entry point

Start with `AGENT_PIPELINE.md` and `docs/agent-pipeline/AGENT_HANDOFF.md`.
Before a new hotel redesign or audit, read the property brief,
`MARKET_AUDIT.md`, photo/source notes, and 2-3 existing concepts.

New concepts must remain property-specific: understand guest segments and
customer jobs before styling, use real/source-known media, and avoid copying
another site's identity. Follow the existing stack and build conventions unless
a documented reason supports a change.

Agents may draft outreach and campaign plans, but must not send messages,
publish, or deploy without explicit authorization. Use public business
information, verify roles/names, distinguish observed facts from inference, and
never invent review, revenue, occupancy, or performance claims.