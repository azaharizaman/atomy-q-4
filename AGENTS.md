# AGENTS.md

This repository is meant to be maintainable by ordinary developers, not only by
the original maintainer or AI agents.

## Working Rules

- Read the closest README before editing a folder.
- Keep backend domain code inside the owning Laravel Module.
- Keep frontend workflow code inside the owning feature folder.
- Do not place product logic in shadcn primitives.
- Do not hand-edit generated Orval output unless debugging a generator issue.
- Regenerate `packages/api-client` after API contract changes.
- Prefer small, reviewable changes with test evidence.

## Verification

- API behavior: `pnpm test:api`
- Web behavior: `pnpm test:web`
- Generated client drift: `pnpm generate:api`
- Workspace health: `pnpm check:workspace`
