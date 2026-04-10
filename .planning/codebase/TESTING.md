# Testing Patterns

**Analysis Date:** 2026-04-10

## Test Framework

**Runner:**
- Vitest 3.x is declared in every executable/shared workspace `package.json`.
- Config: no dedicated `vitest.config.*` file is present; test execution currently relies on Vitest defaults plus per-package scripts.

**Assertion Library:**
- Vitest's built-in `expect` API is the intended assertion surface. No custom assertion helpers are defined under `apps/` or `packages/`.

**Run Commands:**
```bash
corepack pnpm test                                   # Run all workspace test scripts from the root
corepack pnpm --filter @techvendas/web exec vitest   # Start Vitest directly for an interactive package run
corepack pnpm --filter @techvendas/web exec vitest run --coverage   # Manual coverage attempt; no dedicated coverage setup is committed
```

## Test File Organization

**Location:**
- No first-party test files are currently committed under `apps/` or `packages/`.

**Naming:**
- No in-repo naming pattern is established yet. The expected future convention should be co-located `*.test.ts` and `*.test.tsx` files alongside source modules.

**Structure:**
```text
Not established yet.
Suggested by current layout:
- apps/api/src/modules/<feature>/<feature>.test.ts
- apps/web/src/<feature>/<feature>.test.tsx
- packages/<package>/src/**/*.test.ts
```

## Test Structure

**Suite Organization:**
```typescript
// No first-party suite structure exists yet in apps/ or packages/.
// Current packages expose "vitest run" scripts only.
```

**Patterns:**
- Setup pattern: not established
- Teardown pattern: not established
- Assertion pattern: not established beyond the declared Vitest dependency

## Mocking

**Framework:** None established.

**Patterns:**
```typescript
// No first-party mocking examples detected in apps/ or packages/.
```

**What to Mock:**
- No repository guideline is committed yet. Future tests should mock external boundaries such as HTTP clients, database adapters, and queue clients once they exist.

**What NOT to Mock:**
- Keep shared schema validation in `packages/types/src/schemas/lead.ts` real when possible, because it is a core contract boundary.

## Fixtures and Factories

**Test Data:**
```typescript
// No fixtures or factories are committed yet.
// The closest current example of domain-shaped sample data is `sampleLead`
// in `apps/web/src/App.tsx`.
```

**Location:**
- Not established.

## Coverage

**Requirements:** None enforced. `.github/workflows/ci.yml` runs install, lint, typecheck, and build, but it does not run tests or coverage.

**View Coverage:**
```bash
corepack pnpm --filter @techvendas/web exec vitest run --coverage
```

## Test Types

**Unit Tests:**
- Intended by package scripts, but not yet implemented in first-party source.

**Integration Tests:**
- Not detected.

**E2E Tests:**
- Not used. No Playwright, Cypress, or browser automation workspace is present.

## Common Patterns

**Async Testing:**
```typescript
// No first-party async test pattern is established.
// The main async runtime surface that will need coverage is createServer()
// in `apps/api/src/server.ts`.
```

**Error Testing:**
```typescript
// No first-party error-path test pattern is established.
// Backend startup failure handling currently lives in `apps/api/src/server.ts`.
```

---

*Testing analysis: 2026-04-10*
