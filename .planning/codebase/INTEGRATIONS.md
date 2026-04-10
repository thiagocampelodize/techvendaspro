# External Integrations

**Analysis Date:** 2026-04-10

## APIs & External Services

**HTTP application surface:**
- Local API service exposed by Fastify from `apps/api/src/server.ts`.
  - SDK/Client: `fastify` and `@fastify/cors`
  - Auth: Not implemented
- Frontend dev proxy from `apps/web/vite.config.ts` forwards `/api` requests to the API process during local development.
  - SDK/Client: Vite dev server
  - Auth: `VITE_API_URL`

**Product-planning references only:**
- The requirements document at `docs/TechVendasPro - Documento de Refinamento de Requisitos..docx.md` references future integrations such as WhatsApp, Google Calendar, RabbitMQ-driven messaging, Redis metadata, Twilio/Vonage, and webhooks.
  - SDK/Client: Not detected in current application source under `apps/` or `packages/`
  - Auth: Not implemented in code yet

## Data Storage

**Databases:**
- PostgreSQL is the only data store wired into application code through `packages/database/drizzle.config.ts`, `packages/database/src/schema/core.ts`, and `packages/database/src/schema/pipeline.ts`.
  - Connection: `DATABASE_URL`
  - Client: `drizzle-orm` with `postgres` and `@neondatabase/serverless`

**File Storage:**
- Local filesystem only. No S3, R2, Cloudinary, or similar client imports are present in `apps/` or `packages/`.

**Caching:**
- Redis is provisioned for local development in `docker/docker-compose.yml` and referenced in `.env.example`, but no Redis client usage is present in `apps/` or `packages/`.

## Authentication & Identity

**Auth Provider:**
- None detected.
  - Implementation: No auth middleware, session layer, JWT validation, or identity provider integration is present in `apps/api/src/server.ts` or `apps/web/src/`.

## Monitoring & Observability

**Error Tracking:**
- None detected. No Sentry, Datadog, LogRocket, or similar SDK imports are present in the application source.

**Logs:**
- Fastify request logging is enabled with `logger: true` in `apps/api/src/server.ts`.
- Frontend logging and structured domain telemetry are not implemented in `apps/web/src/`.

## CI/CD & Deployment

**Hosting:**
- Hosting platform not codified. The split between `apps/api/` and `apps/web/` suggests separate deployable units, but no deployment manifests are present.

**CI Pipeline:**
- GitHub Actions runs CI from `.github/workflows/ci.yml`.

## Environment Configuration

**Required env vars:**
- `DATABASE_URL` for the PostgreSQL connection documented by `.env.example` and consumed by `packages/database/drizzle.config.ts`.
- `REDIS_URL` and `RABBITMQ_URL` are documented in `.env.example`, but they are not consumed by current source files.
- `PORT` is consumed by `apps/api/src/server.ts`.
- `VITE_API_URL` is consumed by `apps/web/vite.config.ts`.

**Secrets location:**
- Secret-bearing environment files are present at `.env` and `packages/database/.env`.
- The repository also provides a non-secret template at `.env.example`.

## Webhooks & Callbacks

**Incoming:**
- None detected in the current API routes. The only registered routes are `/health` in `apps/api/src/modules/health/health.routes.ts` and `/api` in `apps/api/src/server.ts`.

**Outgoing:**
- None detected. No HTTP client, queue publisher, webhook sender, or callback emitter appears in `apps/` or `packages/`.

---

*Integration audit: 2026-04-10*
