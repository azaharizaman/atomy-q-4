# Architecture

## Overview

The workspace is split into three primary layers:

- `apps/api`: Laravel API, grouped by business domain with Laravel Modules.
- `apps/web`: Next.js application, grouped by user-facing features.
- `packages/api-client`: generated TypeScript client from the API OpenAPI contract.

## Backend Boundaries

Each Laravel Module owns its controllers, requests, resources, actions, models,
policies, migrations, and tests for one domain. Shared framework glue can live
under `apps/api/app`, but domain behavior should not collect there.

## Frontend Boundaries

shadcn primitives live in `components/ui`. These files should stay generic.
Atomy-Q workflow components live in feature folders or domain/layout component
folders. Frontend server state should use generated API hooks or thin wrappers
around the generated client.

## Contract Flow

API annotations produce OpenAPI JSON. Orval consumes that JSON and writes
`packages/api-client`. Frontend code imports generated types and clients from
that package. Contract changes should include backend tests and generated client
updates in the same pull request.

## Local Services

Docker Compose provides Postgres, Redis, MinIO, and Mailpit. pgAdmin is
available through the optional `tools` profile.
