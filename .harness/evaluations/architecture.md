# Architecture Evaluation

Use before merge or handoff:

- `src/app` stays minimal.
- Route files render project-owned components.
- No business logic was added to route adapters.
- No external library was imported from the wrong layer.
- Domain remains framework-free.
- Application remains independent from infrastructure implementations.
- Presentation owns React UI details.
- Composition assembles routes, providers, metadata, and integrations.
- No `utils`, `helpers`, or `misc` folder was introduced in `src`.
- No dependency cycles were introduced.
- Required ADRs were added for relevant architectural decisions.
- Harness checks pass.
