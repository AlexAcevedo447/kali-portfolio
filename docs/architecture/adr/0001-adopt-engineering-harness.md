# 0001 Adopt Engineering Harness

## Status

Accepted

## Date

2026-07-27

## Context

`kali-portfolio` will be modified by humans and AI agents. The product architecture already points toward Next.js App Router, DDD, hexagonal architecture, strict TypeScript, and localized integrations. The repository needs a small process layer that explains how to make changes consistently and validates the most important rules.

## Decision

Adopt an Engineering Harness made of repository instructions, context documents, contracts, workflows, templates, evaluations, skills, and lightweight Node.js checks.

Harness Architecture governs the development process. DDD and hexagonal architecture govern product code. The harness does not enter the production bundle.

## Alternatives Considered

- Rely only on README instructions: simpler, but too easy to miss during agent-driven work.
- Add full dependency-rule tooling immediately: stronger, but premature before real domain/application/infrastructure code exists.
- Keep rules only in conversation: fast, but not durable or auditable.

## Positive Consequences

- Reduces dispersion across changes.
- Reduces inconsistent agent behavior.
- Makes architecture expectations explicit.
- Creates a path from manual rules to executable checks.
- Helps avoid accidental coupling.

## Negative Consequences

- Adds initial documentation overhead.
- Requires ongoing maintenance when architecture evolves.
- Does not yet enforce every boundary automatically.

## Resulting Rules

- Important architectural decisions require ADRs.
- Product code continues to follow DDD and hexagonal architecture.
- Harness checks must run before completion.
- Important manual rules should evolve into executable verifications.
- Do not add dependencies or layers without a real case.
