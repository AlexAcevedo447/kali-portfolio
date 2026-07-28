# Kali Portfolio

Next.js portfolio foundation available at:

```text
http://localhost:3023
```

## Local Development

```bash
nvm use
pnpm install
pnpm dev
```

## Docker Development

```bash
cp .env.example .env
pnpm docker:dev
```

## Docker Production

```bash
pnpm docker:build
pnpm docker:run
```

## Engineering Harness

The Engineering Harness is the repository guardrail for how humans and AI agents plan, modify, validate, and document `kali-portfolio`. It governs the development process; the product code continues to follow DDD, hexagonal architecture, strict TypeScript, and Next.js App Router conventions.

Harness documents live in `.harness/`, agent instructions live in `AGENTS.md`, reusable agent skills live in `.agents/skills/`, and architectural decisions live in `docs/architecture/adr/`.

Run the harness checks with:

```bash
pnpm harness:check
pnpm quality
```

Before modifying the repository, an agent must read `AGENTS.md` plus the relevant documents in `.harness/context` and `.harness/contracts`. Plans for multi-layer or high-impact changes belong in `docs/plans/`, and architectural decisions belong in `docs/architecture/adr/`.
