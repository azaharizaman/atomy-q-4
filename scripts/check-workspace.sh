#!/usr/bin/env bash

set -euo pipefail

failures=0

check_command() {
  if command -v "$1" >/dev/null 2>&1; then
    printf 'ok: %s\n' "$1"
  else
    printf 'missing: %s\n' "$1"
    failures=$((failures + 1))
  fi
}

check_file() {
  if [[ -f "$1" ]]; then
    printf 'ok: %s\n' "$1"
  else
    printf 'missing: %s\n' "$1"
    failures=$((failures + 1))
  fi
}

check_dir() {
  if [[ -d "$1" ]]; then
    printf 'ok: %s\n' "$1"
  else
    printf 'missing: %s\n' "$1"
    failures=$((failures + 1))
  fi
}

check_command docker
check_command php
check_command composer
check_command node
check_command pnpm

check_file .env.docker
check_file docker-compose.yml
check_file apps/api/.env
check_file apps/api/composer.json
check_file apps/web/package.json
check_file packages/api-client/package.json
check_file orval.config.ts

check_dir apps/api/Modules
check_dir apps/web/src/features
check_dir packages/api-client/src/generated

if bash scripts/docker-compose.sh config >/dev/null 2>&1; then
  printf 'ok: docker compose config\n'
else
  printf 'failed: docker compose config\n'
  failures=$((failures + 1))
fi

if [[ "$failures" -gt 0 ]]; then
  printf '\nworkspace check failed: %s issue(s)\n' "$failures"
  exit 1
fi

printf '\nworkspace check passed\n'
