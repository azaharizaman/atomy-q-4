# atomy-q

atomy-q is an Atomy-Q monorepo scaffold with a Laravel API, Next.js frontend,
shared Orval-generated API client, shadcn/ui primitives, and local Docker
services.

## Workspace Layout

| Path                  | Purpose                                                           |
| --------------------- | ----------------------------------------------------------------- |
| `apps/api`            | Laravel API grouped by domain modules                             |
| `apps/web`            | Next.js app using shadcn/ui primitives                            |
| `packages/api-client` | Orval-generated shared TypeScript client and types                |
| `packages/config`     | Shared config conventions and future package presets              |
| `packages/types`      | Hand-authored cross-app TypeScript types, only when not generated |
| `docs`                | Architecture notes, decisions, and operating guidance             |

## First Run

```bash
pnpm setup
pnpm dev
```

## Common Commands

```bash
pnpm docker:up
pnpm docker:tools
pnpm generate:api
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm check:workspace
```

## Contracts

- Backend domains live in Laravel Modules under `apps/api/Modules`.
- Frontend product code is grouped by feature under `apps/web/src/features`.
- shadcn-owned primitives live in `apps/web/src/components/ui`.
- Atomy-Q composites live outside `components/ui`, usually in
  `components/domain`, `components/layout`, or a feature folder.
- Frontend/backend contracts flow through OpenAPI and `packages/api-client`.
- Generated API client changes must be committed with the backend contract
  change that caused them.
