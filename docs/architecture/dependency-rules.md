# Dependency Rules

Allowed direction:

```text
src/app
  -> src/composition
  -> presentation
  -> application
  -> domain
```

Infrastructure implements application ports and is assembled by composition. Product presentation may use React. Domain must not use React, Next.js, browser APIs, animation libraries, or infrastructure.

Rules:

- `src/app` imports project-owned components and global CSS only from the root layout.
- `composition` may wire metadata, pages, providers, and future adapters.
- Presentation may render UI and use React.
- Application may define use cases and ports.
- Domain may define business concepts without framework dependencies.
- Infrastructure may depend on external services but should not leak them into application or domain.
