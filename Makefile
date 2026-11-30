.PHONY: help setup dev test check build start clean

help:
	@echo "Home Studio"
	@echo "  setup  - install dependencies (npm ci)"
	@echo "  dev    - start the development server"
	@echo "  test   - run the unit tests"
	@echo "  check  - typecheck, lint and test"
	@echo "  build  - production build"
	@echo "  start  - serve the production build"
	@echo "  clean  - remove build output"

setup:
	npm ci

dev:
	npm run dev

test:
	npm test

check:
	npm run typecheck
	npm run lint
	npm test

build:
	npm run build

start:
	npm start

clean:
	rm -rf .next
