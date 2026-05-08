# EvidenceVault Module

## Ownership

This module owns the EvidenceVault domain inside the Laravel API.

## Folder Contract

| Path                   | Purpose                                          |
| ---------------------- | ------------------------------------------------ |
| `app/Actions`          | Single-purpose application actions               |
| `app/Data`             | DTOs and input/output data objects               |
| `app/Http/Controllers` | HTTP entry points for this domain                |
| `app/Http/Requests`    | Validation and authorization for HTTP input      |
| `app/Http/Resources`   | API serialization for this domain                |
| `app/Models`           | Eloquent models owned by this domain             |
| `app/Policies`         | Authorization policies                           |
| `app/Services`         | Domain services that coordinate multiple actions |
| `database`             | Module migrations and seeders                    |
| `routes`               | Module route files                               |
| `tests`                | Module feature and unit tests                    |

## Rules

- Keep domain behavior in this module unless it is truly shared infrastructure.
- Add or update OpenAPI annotations when HTTP contracts change.
- Add feature tests for route behavior that changes user workflows.
