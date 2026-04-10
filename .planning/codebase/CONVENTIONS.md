# Coding Conventions

**Analysis Date:** 2026-04-10

## Naming Patterns

**Files:**
- Use lowercase TypeScript filenames for modules and barrels, for example `apps/api/src/modules/health/health.routes.ts`, `packages/types/src/schemas/lead.ts`, and `packages/ui/src/index.ts`.
- Use PascalCase only for the main React component file when it represents a component, for example `apps/web/src/App.tsx`.

**Functions:**
- Use camelCase for exported functions such as `createServer` in `apps/api/src/server.ts` and `registerHealthRoutes` in `apps/api/src/modules/health/health.routes.ts`.

**Variables:**
- Use camelCase `const` bindings for values and parsed data, for example `sampleLead` in `apps/web/src/App.tsx` and `port` in `apps/api/src/server.ts`.

**Types:**
- Use PascalCase for props and inferred types, for example `ButtonProps` in `packages/ui/src/components/button.tsx` and `Lead` in `packages/types/src/schemas/lead.ts`.

## Code Style

**Formatting:**
- Prettier settings live in `packages/config/prettier/index.cjs`.
- Use semicolons, single quotes, trailing commas, and two-space indentation.

**Linting:**
- Shared ESLint config lives in `packages/config/eslint/index.cjs`.
- The current rule emphasis is light; the root config extends `turbo` and warns on `console` except `warn` and `error`.
- Each workspace currently treats `tsc --noEmit` as both lint and typecheck via local `package.json` scripts.

## Import Organization

**Order:**
1. External packages first, for example `fastify`, `react`, or `zod`
2. Workspace packages second, for example `@techvendas/ui` and `@techvendas/types`
3. Relative imports last, for example `./App` or `./modules/health/health.routes`

**Path Aliases:**
- `apps/web/tsconfig.json` defines `@/*` → `src/*`, but current files in `apps/web/src/` still use relative imports.

## Error Handling

**Patterns:**
- Wrap process startup in `try/catch` and log through the framework logger, as in `apps/api/src/server.ts`.
- Return plain JSON objects directly from simple route handlers, as in `apps/api/src/modules/health/health.routes.ts`.
- Validate shared sample/domain objects with Zod schemas, as in `apps/web/src/App.tsx` and `packages/types/src/schemas/lead.ts`.

## Logging

**Framework:** Fastify logger on the backend; no frontend logging framework detected.

**Patterns:**
- Enable request logging with `logger: true` in `apps/api/src/server.ts`.
- Prefer framework-managed logging instead of ad hoc `console.log` in backend code.

## Comments

**When to Comment:**
- Comments are sparse. The current codebase prefers expressive naming and very small files over inline commentary.

**JSDoc/TSDoc:**
- Not used in the current application and package source files under `apps/` and `packages/`.

## Function Design

**Size:** Keep functions and components short. Current source files such as `apps/api/src/modules/health/health.routes.ts` and `packages/ui/src/components/button.tsx` fit on a single screen.

**Parameters:** Pass framework objects or props explicitly, for example `registerHealthRoutes(app: FastifyInstance)` and `Button({ children, style, ...props }: ButtonProps)`.

**Return Values:** Return plain objects or JSX directly instead of introducing mapper/service indirection for simple cases.

## Module Design

**Exports:** Prefer named exports, for example `export function App`, `export function createServer`, and `export const leadSchema`.

**Barrel Files:** Use barrel files at package boundaries, as shown by `packages/types/src/index.ts` and `packages/ui/src/index.ts`.

---

*Convention analysis: 2026-04-10*
