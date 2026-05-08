# Contributing

## Development Flow

1. Start local services with `pnpm docker:up`.
2. Run `pnpm check:workspace` before deeper debugging.
3. Keep API behavior, OpenAPI annotations, and generated client output in sync.
4. Run focused tests for the area changed, then run the relevant workspace gate.

## Pull Request Expectations

- Describe the domain and user workflow affected.
- Note API contract changes and include regenerated client files.
- Include test evidence or explain why a test was not practical.
- Keep generated shadcn primitives separate from Atomy-Q domain components.

## Ownership Rules

- Laravel Modules own backend domain behavior.
- `packages/api-client` owns generated API types and hooks.
- `packages/types` is for stable hand-authored shared types only.
- `apps/web/src/components/ui` is shadcn source code, not a domain layer.
- Domain-specific UI vocabulary belongs in features or domain components.
