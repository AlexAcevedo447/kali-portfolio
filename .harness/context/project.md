# Project Context

- Name: `kali-portfolio`
- Repository path: `/Users/jhon/Documents/Personal/Front/kali-portfolio`
- Objective: build a professional portfolio foundation with a sober technological landing page, strong performance, SEO, accessibility, maintainability, and future animation discipline.
- Stack: Next.js 16 App Router, React 19, TypeScript strict mode, ESLint, pnpm, Docker Compose.
- Node: `24.18.0` through `.nvmrc` and `package.json` engines.
- pnpm: `11.10.0` through `packageManager`.
- Docker: multistage `Dockerfile`; `compose.yaml` runs development target.
- Local URL: `http://localhost:3023`.
- Internal Next.js port in Docker: `3000`.

## Main Commands

```bash
nvm use
pnpm install
pnpm dev
pnpm lint
pnpm typecheck
pnpm build
pnpm harness:check
pnpm quality
pnpm docker:dev
pnpm docker:build
pnpm docker:run
```

## Current Implementation

The visible product is a minimal home page. `src/app` delegates to `composition`, which renders the portfolio presentation page through `HomeRoute` and `HomePage`. Docker and environment files are already configured for local development on port `3023`.

## Non-Negotiable Decisions

- Keep `src/app` minimal.
- Keep React inside presentation and route adapters.
- Keep external integrations localized behind project-owned boundaries.
- Keep `.env` private and `.env.example` versionable.
- Do not introduce animation, 3D, or scrolling libraries until a real feature justifies them.
- Architectural process rules belong to the harness; product code still follows DDD and hexagonal architecture.
