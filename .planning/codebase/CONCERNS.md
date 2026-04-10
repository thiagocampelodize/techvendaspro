# Codebase Concerns

**Analysis Date:** 2026-04-10

## Tech Debt

**Committed build artifacts:**
- Issue: Generated `dist/` output is present alongside source code, which increases review noise and risks stale compiled artifacts diverging from `src/`.
- Files: `apps/api/dist`, `packages/database/dist`, `packages/types/dist`, `packages/ui/dist`
- Impact: Source-of-truth becomes ambiguous during reviews and merges, especially when build output is not regenerated in lockstep.
- Fix approach: Treat `src/` as canonical, remove compiled output from version control, and regenerate in CI or release packaging only.

**Duplicate workspace snapshot inside the repo:**
- Issue: `.claude/worktrees/vigilant-gates/` mirrors the project structure and can pollute searches, static analysis, and tool-assisted code navigation.
- Files: `.claude/worktrees/vigilant-gates/package.json`, `.claude/worktrees/vigilant-gates/apps/`, `.claude/worktrees/vigilant-gates/packages/`
- Impact: Code searches can return duplicate hits and confuse future automation that expects one authoritative tree.
- Fix approach: Exclude `.claude/worktrees/` from repo-level searches and keep mapping/planning commands focused on the root workspace tree.

**Turbo configured but bypassed in daily scripts:**
- Issue: `turbo.json` exists, but the root scripts intentionally fall back to recursive pnpm execution because Turbo resolution is unreliable in this Windows setup.
- Files: `package.json`, `turbo.json`, `README.md`
- Impact: The repo carries two orchestration stories and does not currently benefit from Turbo caching or a single standard workflow.
- Fix approach: Decide whether to standardize on Turbo or pnpm recursion, then align scripts and documentation around one supported path.

## Known Bugs

**No reproducible runtime bug was confirmed from static review alone:**
- Symptoms: The codebase is very small, so most risk is missing capability rather than a known broken path.
- Files: `apps/api/src/server.ts`, `apps/web/src/App.tsx`, `packages/database/src/index.ts`
- Trigger: Static analysis only; no failing runtime scenario was exercised during this mapping pass.
- Workaround: Add first-party tests before expanding features so concrete regressions become observable.

## Security Considerations

**Open API surface with permissive CORS and no auth:**
- Risk: The backend currently accepts requests from any origin and exposes routes without authentication or authorization.
- Files: `apps/api/src/server.ts`, `apps/api/src/modules/health/health.routes.ts`
- Current mitigation: None beyond the minimal route surface.
- Recommendations: Add explicit allowed-origin configuration, authentication middleware, and role-aware authorization before exposing business endpoints.

**Secret-bearing env files exist locally:**
- Risk: Root `.env` and `packages/database/.env` hold runtime configuration and can be mishandled if copied into docs, logs, or commits.
- Files: `.env`, `packages/database/.env`, `.env.example`
- Current mitigation: `.gitignore` excludes `.env` and `.env.local`.
- Recommendations: Keep using template-only docs, load secrets through the runtime environment, and avoid duplicating values in committed artifacts.

## Performance Bottlenecks

**Single-process API with no queue or cache integration:**
- Problem: The current API is a single Fastify process and does not yet consume Redis or RabbitMQ even though the product requirements target very high messaging throughput.
- Files: `apps/api/src/server.ts`, `docker/docker-compose.yml`, `docs/TechVendasPro - Documento de Refinamento de Requisitos..docx.md`
- Cause: Infrastructure is provisioned locally, but no worker, queue consumer, or cache-backed workflow exists in application code.
- Improvement path: Introduce explicit worker services or queue modules before implementing high-volume messaging flows.

## Fragile Areas

**Shared database surface:**
- Files: `packages/database/src/index.ts`, `packages/database/src/schema/core.ts`, `packages/database/src/schema/pipeline.ts`
- Why fragile: The package already mixes schema exports with an additional `usersTable` definition in `packages/database/src/index.ts`, so future consumers can end up choosing inconsistent table definitions.
- Safe modification: Keep schema declarations inside `packages/database/src/schema/` and use `src/index.ts` only as a thin barrel.
- Test coverage: No first-party tests protect schema exports.

**Frontend root component:**
- Files: `apps/web/src/App.tsx`, `packages/types/src/schemas/lead.ts`
- Why fragile: `leadSchema.parse(...)` executes at module load time, so a schema mismatch can fail the page before React renders any fallback UI.
- Safe modification: Move validation closer to real data-fetch or demo-data setup, and keep module-scope code side-effect free.
- Test coverage: No frontend tests exercise render or validation failures.

## Scaling Limits

**Messaging and CRM feature scope:**
- Current capacity: The live code implements one Fastify process, one static React shell, and schema packages only.
- Limit: The current implementation does not include queues, background jobs, multi-tenant request handling, or persistence usage from the API layer.
- Scaling path: Add service boundaries for database access, queue-backed workers, tenant-aware auth, and asynchronous integrations before loading the system with production traffic.

## Dependencies at Risk

**Tooling split between Turbo and pnpm recursion:**
- Risk: Build tooling intent is split between `turbo.json` and the root fallback scripts, which makes onboarding and CI expectations less predictable.
- Impact: Contributors may run different commands locally from what the repo architecture suggests, reducing reproducibility.
- Migration plan: Either fix Turbo resolution on Windows and use it everywhere, or remove the unused layer and simplify around pnpm recursion.

## Missing Critical Features

**Requirements-to-code gap:**
- Problem: The requirements document defines multi-tenant CRM modules for messaging, kanban, agenda, dashboard, and AI, but the current codebase only provides a starter API health route, a static marketing shell, shared schemas, and base database tables.
- Blocks: End-to-end product delivery, integration validation, and realistic non-functional testing.
- Files: `docs/TechVendasPro - Documento de Refinamento de Requisitos..docx.md`, `apps/api/src/server.ts`, `apps/web/src/App.tsx`, `packages/database/src/schema/`

## Test Coverage Gaps

**Entire first-party application surface is untested:**
- What's not tested: API route registration, frontend render behavior, shared schema validation, shared UI components, and database exports.
- Files: `apps/api/src/server.ts`, `apps/api/src/modules/health/health.routes.ts`, `apps/web/src/App.tsx`, `packages/types/src/schemas/lead.ts`, `packages/ui/src/components/button.tsx`, `packages/database/src/index.ts`
- Risk: Regressions can land without detection because CI currently skips tests and there are no committed suites.
- Priority: High

---

*Concerns audit: 2026-04-10*
