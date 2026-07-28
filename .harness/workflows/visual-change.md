# Visual Change Workflow

## When To Use

Use for layout, styling, animation, typography, responsive, and interaction-state changes.

## Information To Gather

- Visual objective.
- Desktop behavior.
- Mobile behavior.
- Interaction states.
- Reduced-motion behavior.
- Accessibility constraints.
- Performance budget.
- Screenshots or visual evidence when tooling exists.

## Minimum Plan

Define the intended visual outcome, update presentation code, verify mobile and desktop, confirm keyboard/focus behavior, check reduced motion, and validate performance-sensitive choices.

## Validations

Run `pnpm harness:check`, `pnpm lint`, `pnpm typecheck`, and `pnpm build`. Capture visual evidence when a browser or screenshot tool is available.

## Final Deliverable

Report visual result, affected components/styles, responsive notes, accessibility notes, validations, and remaining visual risks.
