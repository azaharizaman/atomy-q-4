# Components

## Folder Contract

- `ui`: shadcn-generated primitives. Keep these generic.
- `domain`: reusable Atomy-Q product components.
- `layout`: shell, navigation, page layout, and workspace layout components.

Do not put business workflow logic in `ui`. Feature-specific components should
live in the owning feature folder first.
