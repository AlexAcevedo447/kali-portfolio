# Next.js Skill

Use this skill for routes, layouts, metadata, rendering, fonts, and images.

- Use App Router conventions.
- Use Server Components by default.
- Add Client Components only for real browser interaction.
- Keep `page.tsx`, `layout.tsx`, `loading.tsx`, and `error.tsx` minimal.
- Place route composition in `src/composition`.
- Export metadata from composition-owned metadata modules when practical.
- Reserve dimensions for images and prefer Next image tooling when images are introduced.
- Choose rendering strategy intentionally.
- Do not place complex implementation directly in `src/app`.
