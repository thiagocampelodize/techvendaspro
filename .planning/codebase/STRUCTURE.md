# Codebase Structure

**Analysis Date:** 2026-04-10

## Directory Layout

```text
techvendas/
├── apps/               # Executable surfaces (`api` and `web`)
├── packages/           # Shared code and build configuration
├── docker/             # Local infrastructure manifests
├── docs/               # Product and requirements documents
├── .github/            # CI workflow definitions
├── .claude/worktrees/  # Secondary worktree snapshot created by Claude tooling
├── archive_extracted/  # Imported reference artifacts, not app runtime code
├── package.json        # Root task orchestration
├── pnpm-workspace.yaml # Workspace membership
└── turbo.json          # Turbo task graph
```

## Directory Purposes

**`apps/api`:**
- Purpose: Backend HTTP application.
- Contains: Fastify bootstrap, route modules, compiled `dist/`, and package-local config.
- Key files: `apps/api/src/server.ts`, `apps/api/src/modules/health/health.routes.ts`, `apps/api/package.json`

**`apps/web`:**
- Purpose: Frontend application.
- Contains: React entrypoint, root app component, global CSS, Vite config, and built assets.
- Key files: `apps/web/src/main.tsx`, `apps/web/src/App.tsx`, `apps/web/vite.config.ts`

**`packages/config`:**
- Purpose: Shared TypeScript, ESLint, and Prettier presets.
- Contains: JSON/CJS config files only.
- Key files: `packages/config/typescript/base.json`, `packages/config/eslint/index.cjs`, `packages/config/prettier/index.cjs`

**`packages/database`:**
- Purpose: Database schema package and Drizzle tooling.
- Contains: Table definitions, Drizzle config, generated `dist/`, and local database env support.
- Key files: `packages/database/src/schema/core.ts`, `packages/database/src/schema/pipeline.ts`, `packages/database/drizzle.config.ts`

**`packages/types`:**
- Purpose: Shared Zod contracts and inferred TypeScript types.
- Contains: Schema modules and barrel exports.
- Key files: `packages/types/src/schemas/lead.ts`, `packages/types/src/index.ts`

**`packages/ui`:**
- Purpose: Shared React UI primitives.
- Contains: Component implementation, barrel export, and compiled `dist/`.
- Key files: `packages/ui/src/components/button.tsx`, `packages/ui/src/index.ts`

## Key File Locations

**Entry Points:**
- `apps/api/src/server.ts`: API process bootstrap and route registration
- `apps/web/src/main.tsx`: Browser app bootstrap

**Configuration:**
- `package.json`: Root workspace task runner
- `pnpm-workspace.yaml`: Workspace package globs
- `turbo.json`: Turbo dependency graph
- `.github/workflows/ci.yml`: CI verification workflow
- `.env.example`: Non-secret environment variable names

**Core Logic:**
- `apps/api/src/modules/health/health.routes.ts`: Current backend module pattern
- `packages/types/src/schemas/lead.ts`: Current shared contract pattern
- `packages/database/src/schema/core.ts`: Current relational model entrypoint
- `packages/ui/src/components/button.tsx`: Current shared UI pattern

**Testing:**
- No first-party `*.test.*` or `*.spec.*` files were detected under `apps/`, `packages/`, `docker/`, or `docs/`.

## Naming Conventions

**Files:**
- API feature files use lowercase plus dots or kebab-style segments, for example `health.routes.ts`.
- Shared package barrels use `index.ts`.
- React root component files use PascalCase for the top-level component file, for example `apps/web/src/App.tsx`.

**Directories:**
- Workspace folders are lowercase and singular by responsibility, for example `apps/api`, `packages/types`, and `packages/ui`.
- API feature modules group under `apps/api/src/modules/<feature>/`.

## Where to Add New Code

**New backend feature:**
- Primary code: `apps/api/src/modules/<feature>/`
- Tests: add co-located files such as `apps/api/src/modules/<feature>/<feature>.test.ts`

**New frontend feature:**
- Primary code: `apps/web/src/` with a new feature folder when the app grows beyond `App.tsx`
- Tests: co-locate `*.test.tsx` files under the same feature folder in `apps/web/src/`

**New shared component/module:**
- UI implementation: `packages/ui/src/components/`
- Shared schema/contracts: `packages/types/src/schemas/`
- Shared database schema: `packages/database/src/schema/`

**Utilities:**
- Shared helpers should live in a dedicated package under `packages/` instead of being duplicated between `apps/api/` and `apps/web/`.

## Special Directories

**`dist/` folders:**
- Purpose: Compiled JavaScript and type output for several workspaces
- Generated: Yes
- Committed: Yes, currently present in `apps/api/dist`, `packages/database/dist`, `packages/types/dist`, and `packages/ui/dist`

**`.claude/worktrees/`:**
- Purpose: Tool-managed secondary worktree snapshot
- Generated: Yes
- Committed: No

**`archive_extracted/`:**
- Purpose: Imported reference material such as `archive_extracted/Monorepo Architecture.md`
- Generated: No
- Committed: No, per `.gitignore`

---

*Structure analysis: 2026-04-10*
