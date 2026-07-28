# Architecture Skill

Use this skill when reviewing or changing product structure.

- Read `AGENTS.md` and `.harness/context/architecture.md`.
- Identify the affected layer before editing.
- Confirm dependencies point toward the core.
- Keep `src/app` as a Next.js adapter.
- Keep ports in application when a real integration boundary exists.
- Keep adapters in infrastructure or presentation-specific integration wrappers.
- Apply SOLID through small responsibilities and substitutable boundaries.
- Avoid abstractions until a real use case needs them.
- For important decisions, create or update an ADR in `docs/architecture/adr`.
