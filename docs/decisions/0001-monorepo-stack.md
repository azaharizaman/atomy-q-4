# ADR 0001: Monorepo Stack

## Status

Accepted

## Decision

Use a pnpm/turbo monorepo with Laravel for the API, Next.js for the frontend,
Laravel Modules for backend domain grouping, shadcn/ui for frontend primitives,
and Orval for generated shared API clients and types.

## Rationale

This structure makes domain ownership explicit, keeps product-specific UI out of
primitive components, and gives frontend/backend integration a concrete contract
through OpenAPI generation.

## Consequences

- API modules must stay coherent and documented.
- OpenAPI annotations are part of backend delivery.
- Generated client drift is treated as a build/review issue.
- Developers can start the full local service stack with Docker Compose.
