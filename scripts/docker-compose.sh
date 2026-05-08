#!/usr/bin/env bash

set -euo pipefail

if docker compose version >/dev/null 2>&1; then
  exec docker compose --env-file .env.docker "$@"
fi

if command -v docker-compose >/dev/null 2>&1; then
  exec docker-compose --env-file .env.docker "$@"
fi

cat >&2 <<'MSG'
Docker Compose is not available.

Install the Docker Compose v2 plugin (`docker compose`) or the legacy
`docker-compose` binary, then rerun the command.
MSG

exit 127
