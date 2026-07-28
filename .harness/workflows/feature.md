# Feature Workflow

## When To Use

Use for new product behavior, sections, routes, integrations, or user-facing capabilities.

## Information To Gather

- Feature objective.
- Affected portfolio context or module.
- Expected content and missing data markers.
- Whether a domain rule exists.
- Whether an application port or contract is needed.
- Visual, accessibility, SEO, and performance expectations.

## Minimum Plan

1. Define objective.
2. Identify context or module.
3. Determine if a domain rule exists.
4. Design a port or contract when necessary.
5. Implement.
6. Test.
7. Review architecture.
8. Review UX.
9. Review performance.
10. Document result.

## Validations

Run `pnpm harness:check`, `pnpm lint`, `pnpm typecheck`, and `pnpm build`. Use `pnpm quality` when a unified check is sufficient.

## Final Deliverable

Summarize behavior, files changed, architectural decisions, validations, risks, and follow-up work.
