# Technology Stack

**Analysis Date:** 2026-04-10

## Languages

**Primary:**
- TypeScript 5.8.x is the implementation language across `apps/api/package.json`, `apps/web/package.json`, `packages/database/package.json`, `packages/types/package.json`, and `packages/ui/package.json`.

**Secondary:**
- CSS is used for the current web styling in `apps/web/src/styles.css`.
- Markdown is used for product and repository documentation in `README.md` and `docs/TechVendasPro - Documento de Refinamento de Requisitos..docx.md`.
- YAML is used for workspace and CI configuration in `pnpm-workspace.yaml` and `.github/workflows/ci.yml`.

## Runtime

**Environment:**
- Node.js is the target runtime for the monorepo. CI pins Node 24 in `.github/workflows/ci.yml`, while the TypeScript targets ES2022 in `packages/config/typescript/base.json`.

**Package Manager:**
- pnpm 10.8.1 is declared in `package.json`.
- Lockfile: present in `pnpm-lock.yaml`.

## Frameworks

**Core:**
- Fastify 5.x powers the API server in `apps/api/src/server.ts`.
- React 19.x powers the frontend app in `apps/web/src/main.tsx` and `apps/web/src/App.tsx`.
- Drizzle ORM 0.41.x defines PostgreSQL schema in `packages/database/src/schema/core.ts` and `packages/database/src/schema/pipeline.ts`.
- Zod 3.x defines shared contracts in `packages/types/src/schemas/lead.ts`.

**Testing:**
- Vitest 3.x is the test runner exposed by every workspace package in their local `package.json` files.

**Build/Dev:**
- Vite 6.x drives frontend dev/build in `apps/web/package.json` and `apps/web/vite.config.ts`.
- `tsx` drives API development mode in `apps/api/package.json`.
- TypeScript `tsc` emits build output for the API and shared packages into `dist/` folders via each workspace `tsconfig.json`.
- Turborepo is configured in `turbo.json`, but the root scripts currently use recursive pnpm execution as documented in `README.md`.

## Key Dependencies

**Critical:**
- `fastify` and `@fastify/cors` provide the current HTTP surface in `apps/api/src/server.ts`.
- `react` and `react-dom` provide the current client runtime in `apps/web/src/main.tsx`.
- `drizzle-orm`, `postgres`, and `@neondatabase/serverless` define the database package surface in `packages/database/package.json`.
- `zod` provides shared runtime validation in `packages/types/src/schemas/lead.ts`.

**Infrastructure:**
- Docker Compose provisions PostgreSQL, Redis, and RabbitMQ locally in `docker/docker-compose.yml`.
- GitHub Actions verifies install, lint, typecheck, and build in `.github/workflows/ci.yml`.

## Configuration

**Environment:**
- Root environment configuration is expected via `.env` and `.env.example`; package-specific database environment configuration is also present at `packages/database/.env`.
- Required variable names are documented in `.env.example`: `DATABASE_URL`, `REDIS_URL`, `RABBITMQ_URL`, `PORT`, and `VITE_API_URL`.

**Build:**
- Root orchestration lives in `package.json`, `pnpm-workspace.yaml`, and `turbo.json`.
- Shared compiler and style settings live in `packages/config/typescript/base.json`, `packages/config/typescript/node.json`, `packages/config/typescript/react.json`, `packages/config/eslint/index.cjs`, and `packages/config/prettier/index.cjs`.
- Frontend-specific build behavior lives in `apps/web/vite.config.ts`.
- Database generation settings live in `packages/database/drizzle.config.ts`.

## Platform Requirements

**Development:**
- Corepack/pnpm is required, per `README.md`.
- A Node.js runtime compatible with ES2022 output is required by `packages/config/typescript/base.json`.
- Docker is required to start the local PostgreSQL, Redis, and RabbitMQ services from `docker/docker-compose.yml`.

**Production:**
- Deployment targets are not codified yet, but the repo structure in `apps/api/` and `apps/web/` assumes separate API and web deployment units.
- The current build outputs rely on generated `dist/` artifacts in `apps/api/dist`, `packages/database/dist`, `packages/types/dist`, and `packages/ui/dist`.

---

*Stack analysis: 2026-04-10*
