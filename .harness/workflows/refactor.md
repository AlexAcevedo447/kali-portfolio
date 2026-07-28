# Refactor Workflow

## When To Use

Use when improving structure, naming, cohesion, duplication, or boundaries while preserving behavior.

## Information To Gather

- Debt or problem being addressed.
- Current behavior to preserve.
- Public API or file contracts that consumers depend on.
- Dependency direction before the change.
- Tests or checks available before and after.

## Minimum Plan

- State the behavior that must remain unchanged.
- Define the debt or design problem.
- Avoid public API changes unless documented.
- Run checks before and after when practical.
- Verify dependency direction and cycles.
- Compare the resulting structure against the original problem.

## Validations

Run `pnpm harness:check`, `pnpm lint`, `pnpm typecheck`, and `pnpm build`.

## Final Deliverable

Report preserved behavior, structural improvement, files changed, validations, and remaining debt.
