# Features

Each feature folder owns the pages, hooks, components, schemas, and tests for one
user-facing workflow.

Suggested shape:

```text
src/features/<feature>/
  components/
  hooks/
  schemas/
  utils/
  __tests__/
```

Use generated API types from `@atomy-q/api-client` instead of duplicating backend
payload types.
