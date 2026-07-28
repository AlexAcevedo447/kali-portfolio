# AGENTS.md

## Context

`kali-portfolio` is a professional portfolio project. The product is expected to become a sober, technological landing page with professional animation, strong visual polish, and careful content hierarchy.

Priorities are performance, SEO, accessibility, maintainability, and visual experience. The app uses Next.js App Router, React, strict TypeScript, and React Server Components by default. Use Client Components only when there is real browser interaction.

## Architectural Rules

- `src/app` is only the Next.js entry adapter.
- Next.js convention files such as `page.tsx`, `layout.tsx`, `loading.tsx`, and `error.tsx` render components created inside the project.
- Do not place complex visual implementation in `src/app`.
- Domain code must not import React, Next.js, GSAP, Motion, Lenis, browser APIs, or infrastructure.
- Application code must not depend on infrastructure implementations.
- External libraries stay behind adapters, facades, hooks, or own components.
- `composition` is the dependency assembly point.
- Do not create abstractions or folders without a real use case.
- Do not use `any`.
- Do not add dependencies without documenting purpose, location, and cost.
- Do not change important architectural decisions without an ADR.

## Required Flow

1. Read `AGENTS.md`.
2. Read the relevant documents in `.harness/context` and `.harness/contracts`.
3. Create a plan when the task affects several layers or important files.
4. Run validations before finishing.
5. Report modified files, decisions, validations, and pending risks.

## Required Commands

```bash
pnpm lint
pnpm typecheck
pnpm build
pnpm harness:check
```

When the unified script is appropriate, run:

```bash
pnpm quality
```

Do not declare a task complete while any required validation is failing.
