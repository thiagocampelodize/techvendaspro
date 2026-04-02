# Tech Vendas Pro

Monorepo inicial para o Tech Vendas Pro, organizado para sustentar um SaaS white-label com `apps/` executáveis e `packages/` compartilhados.

## Estrutura

```text
apps/
  api/  -> Fastify modular
  web/  -> React + Vite
packages/
  config/    -> TSConfig, ESLint e Prettier compartilhados
  database/  -> schema Drizzle/PostgreSQL
  types/     -> contratos Zod compartilhados
  ui/        -> componentes compartilháveis
```

## Primeiros passos

1. Habilite o `pnpm` com `corepack enable`.
2. Rode `corepack pnpm install`.
3. Suba a infra local com `docker compose -f docker/docker-compose.yml up -d`.
4. Rode `corepack pnpm dev`.

## Decisões atuais

- `apps/api` foi adotado no lugar de um diretório `backend/` para manter a convenção padrão de monorepo.
- O setup inicial prioriza a fase 1 do produto: base web, API, contratos, banco e infraestrutura local.
- O repositório mantém `turbo.json`, mas os scripts raiz usam fallback recursivo de `pnpm` porque o binário do Turborepo não se auto-resolve corretamente neste ambiente Windows com `corepack`.
