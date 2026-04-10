# Architecture

**Analysis Date:** 2026-04-10

## Pattern Overview

**Overall:** TypeScript monorepo with app/package separation and very thin vertical slices.

**Key Characteristics:**
- Executable surfaces live under `apps/`, while reusable code lives under `packages/`.
- The backend is currently a lightweight Fastify server with a module folder per concern in `apps/api/src/modules/`.
- Shared contracts and UI primitives are exported through barrel files in `packages/types/src/index.ts` and `packages/ui/src/index.ts`.

## Layers

**Workspace orchestration layer:**
- Purpose: Coordinate install, build, lint, typecheck, and test across workspaces.
- Location: `package.json`, `pnpm-workspace.yaml`, `turbo.json`
- Contains: Root scripts, package selection rules, and task graph metadata.
- Depends on: pnpm, Turbo, each workspace package script.
- Used by: Local development and `.github/workflows/ci.yml`.

**API layer:**
- Purpose: Expose HTTP endpoints and server lifecycle.
- Location: `apps/api/src/`
- Contains: `createServer`, route registration, and process bootstrap code.
- Depends on: `fastify`, `@fastify/cors`, and module-local route registration.
- Used by: Local API runtime and any consumer hitting `/api` or `/health`.

**Web UI layer:**
- Purpose: Render the current frontend shell and consume shared packages.
- Location: `apps/web/src/`
- Contains: React entrypoint, root component, and page-level CSS.
- Depends on: `react`, `react-dom`, `@techvendas/ui`, and `@techvendas/types`.
- Used by: The Vite-built browser application.

**Shared domain/contracts layer:**
- Purpose: Hold cross-app schemas and reusable presentation primitives.
- Location: `packages/types/src/` and `packages/ui/src/`
- Contains: Zod schemas, inferred types, and presentational React components.
- Depends on: `zod` or `react`, depending on the package.
- Used by: `apps/web/` today, and available to future API modules.

**Data/schema layer:**
- Purpose: Define the relational model and database tooling.
- Location: `packages/database/src/` and `packages/database/drizzle.config.ts`
- Contains: Drizzle table declarations, exports, and migration config.
- Depends on: `drizzle-orm`, `postgres`, and environment configuration.
- Used by: Future API code and schema tooling; no current runtime import from `apps/api/` is present.

## Data Flow

**Frontend render flow:**

1. `apps/web/src/main.tsx` mounts `<App />` into `#root`.
2. `apps/web/src/App.tsx` imports `Button` from `@techvendas/ui` and `leadSchema` from `@techvendas/types`.
3. The UI renders static marketing/status content with one parsed sample lead and no remote fetch.

**API request flow:**

1. `apps/api/src/server.ts` creates a Fastify instance with logging enabled.
2. The same file registers CORS and then delegates route setup to `registerHealthRoutes` from `apps/api/src/modules/health/health.routes.ts`.
3. Route handlers return plain JSON objects directly, with no service or repository layer in between.

**Schema authoring flow:**

1. `packages/database/drizzle.config.ts` points Drizzle Kit at `packages/database/src/schema/*.ts`.
2. Table declarations live in `packages/database/src/schema/core.ts` and `packages/database/src/schema/pipeline.ts`.
3. `packages/database/src/index.ts` re-exports schema modules for workspace consumption.

**State Management:**
- Frontend state is local and static inside `apps/web/src/App.tsx`.
- Backend state is request-scoped only; no cache, session, queue, or background worker is wired into `apps/api/src/`.

## Key Abstractions

**Server factory:**
- Purpose: Centralize Fastify construction and plugin registration.
- Examples: `apps/api/src/server.ts`
- Pattern: Exported `createServer()` async factory plus top-level bootstrap.

**Route module:**
- Purpose: Group endpoint registration by concern.
- Examples: `apps/api/src/modules/health/health.routes.ts`
- Pattern: `registerXRoutes(app)` function that receives `FastifyInstance`.

**Shared schema contract:**
- Purpose: Validate and type domain-shaped payloads once for all consumers.
- Examples: `packages/types/src/schemas/lead.ts`
- Pattern: Zod schema plus exported inferred TypeScript type.

**Shared UI primitive:**
- Purpose: Reuse small presentational components across apps.
- Examples: `packages/ui/src/components/button.tsx`
- Pattern: Named functional component re-exported through `packages/ui/src/index.ts`.

## Entry Points

**API entry point:**
- Location: `apps/api/src/server.ts`
- Triggers: `pnpm dev`, `pnpm build`, runtime process start
- Responsibilities: Build the Fastify app, register middleware/routes, listen on `PORT`

**Web entry point:**
- Location: `apps/web/src/main.tsx`
- Triggers: Vite dev server or production bundle boot
- Responsibilities: Mount the React app and load global styles

**Database tooling entry point:**
- Location: `packages/database/drizzle.config.ts`
- Triggers: Drizzle CLI execution
- Responsibilities: Point schema generation at the right files and connection variable

## Error Handling

**Strategy:** Minimal inline handling.

**Patterns:**
- Process startup wraps `app.listen` in a `try/catch` and logs through Fastify before exiting in `apps/api/src/server.ts`.
- Route handlers return success payloads directly and do not use domain error wrappers in `apps/api/src/modules/health/health.routes.ts`.
- Frontend validation is eager and synchronous through `leadSchema.parse(...)` in `apps/web/src/App.tsx`.

## Cross-Cutting Concerns

**Logging:** Fastify request logging only, configured in `apps/api/src/server.ts`.
**Validation:** Zod schema validation in `packages/types/src/schemas/lead.ts`.
**Authentication:** Not implemented in `apps/api/src/` or `apps/web/src/`.

---

*Architecture analysis: 2026-04-10*
