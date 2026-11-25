install:
	npm ci

lint:
	npx oxlint .

lint-fix:
	npx oxlint . --fix

test:
	npm run test

test-coverage:
	npm run test:coverage