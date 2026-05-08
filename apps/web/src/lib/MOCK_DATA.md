# Mock Data

All WEB mock data is centralized in `src/lib/mock-data.ts`.

Rules:

- Do not place mock records directly in pages, components, or hooks.
- Dashboard totals must be derived from the same structured records used by lists,
  menus, tables, and panels.
- If a screen says there are 4 active requisitions, the requisition collection
  must contain exactly 4 records with `status: "active"`.
- Toggle mock data with `NEXT_PUBLIC_USE_MOCK_DATA`.
- When live API integration replaces a mock slice, keep the same data ownership
  rule: one source, derived summaries.
