# API Modules

Backend domains are grouped with Laravel Modules. Each module should be small
enough to understand independently and explicit about the routes, data, policies,
and tests it owns.

Do not use `app/` as a dumping ground for domain logic. Use `app/` for shared
framework-level concerns and put business behavior in the owning module.
