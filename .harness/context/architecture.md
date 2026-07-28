# Architecture Context

## Dependency Direction

```text
app
  ↓
composition
  ↓
presentation
  ↓
application
  ↓
domain

infrastructure implements application ports
composition assembles implementations
```

The Engineering Harness governs how development work is planned, validated, and documented. It does not replace DDD or hexagonal architecture in the product code.

## Layer Notes

- `src/app` is a Next.js entry adapter.
- `composition` assembles route components, metadata, providers, and future dependency implementations.
- React belongs to presentation.
- Domain stays framework-free.
- Application owns use cases and ports when they are needed.
- Infrastructure implements ports and contains external service details.
- Services and external libraries remain localized behind project-owned boundaries.
- Future animation libraries must be wrapped by project-owned integrations, hooks, or components before use.

Do not add empty `domain`, `application`, or `infrastructure` folders until a real use case needs them.
