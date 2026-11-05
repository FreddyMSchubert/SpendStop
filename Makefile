.PHONY: dev dev-api dev-web run run-api run-web build build-api build-web start start-api start-web

.DEFAULT_GOAL := dev
dev:
	$(MAKE) -j2 dev-api dev-web
dev-api:
	pnpm --dir apps/api dev
dev-web:
	pnpm --dir apps/web dev

run:
	$(MAKE) build
	$(MAKE) start
run-api:
	$(MAKE) build-api
	$(MAKE) start-api
run-web:
	$(MAKE) build-web
	$(MAKE) start-web

build:
	$(MAKE) -j2 build-api build-web
build-api:
	pnpm --dir apps/api build
build-web:
	pnpm --dir apps/web build

start:
	$(MAKE) -j2 start-api start-web
start-api:
	pnpm --dir apps/api start
start-web:
	pnpm --dir apps/web start
