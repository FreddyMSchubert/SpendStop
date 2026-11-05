.PHONY: dev dev-api dev-web run run-api run-web build build-api build-web start start-api start-web

.DEFAULT_GOAL := dev
dev:
	$(MAKE) -j2 dev-api dev-web
dev-api:
	cd apps/api && npm run dev
dev-web:
	cd apps/web && npm run dev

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
	cd apps/api && npm run build
build-web:
	cd apps/web && npm run build

start:
	$(MAKE) -j2 start-api start-web
start-api:
	cd apps/api && npm run start
start-web:
	cd apps/web && npm run start
