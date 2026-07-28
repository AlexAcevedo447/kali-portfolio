# Architecture Contract

Rules that can be reviewed manually now and automated over time:

- `src/app` contains no business logic.
- `src/app` does not import animation libraries directly.
- Route convention files render project-owned components.
- Domain code imports no frameworks.
- Application code imports no infrastructure implementations.
- Presentation code does not import external implementations directly.
- `composition` is the assembly point for dependencies.
- Cycles are not allowed.
- Generic folders such as `utils`, `helpers`, or `misc` are not allowed in `src` without a concrete responsibility and better name.
- Dependencies point toward the core: presentation can depend inward, domain depends on nothing outward.
- Relevant architectural changes require an ADR in `docs/architecture/adr`.
