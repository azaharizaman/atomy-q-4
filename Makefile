.PHONY: setup docker-up docker-down docker-tools api-migrate api-test web-test test build lint typecheck generate-api health

setup:
	pnpm setup

docker-up:
	pnpm docker:up

docker-down:
	pnpm docker:down

docker-tools:
	pnpm docker:tools

api-migrate:
	cd apps/api && php artisan migrate

api-test:
	pnpm test:api

web-test:
	pnpm test:web

test:
	pnpm test

build:
	pnpm build

lint:
	pnpm lint

typecheck:
	pnpm typecheck

generate-api:
	pnpm generate:api

health:
	pnpm check:workspace
