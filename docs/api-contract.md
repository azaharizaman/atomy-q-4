# API Contract Workflow

## Source of Truth

The Laravel API behavior and OpenAPI annotations are the source of truth.
Generated TypeScript clients are derived artifacts.

## Change Process

1. Change the Laravel route/controller/request/resource behavior.
2. Update or add OpenAPI annotations.
3. Run `pnpm generate:api`.
4. Use the generated types/hooks from `@atomy-q/api-client` in the frontend.
5. Commit backend changes and generated client changes together.

## Rules

- Do not create parallel handwritten frontend API types when Orval can generate
  the contract.
- Do not edit generated files as the permanent fix.
- If generated output looks wrong, fix the OpenAPI source.
