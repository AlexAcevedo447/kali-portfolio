# Dependency Change Workflow

## When To Use

Use before adding, removing, or upgrading dependencies.

## Information To Gather

- Problem the dependency solves.
- Alternatives evaluated.
- Bundle or runtime impact.
- Compatibility with Next.js 16 and React 19.
- License.
- Architectural location.
- Adapter or facade design.
- Replacement strategy.
- Lockfile impact.

## Minimum Plan

Document why the dependency is necessary, where it is isolated, how it can be replaced, and what validations prove it is safe.

## Validations

Run `pnpm install` only when the lockfile must change, then run `pnpm quality` and any dependency-specific smoke checks.

## Final Deliverable

Report purpose, cost, location, lockfile change, validations, and migration risk.
