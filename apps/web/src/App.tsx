import { Button } from '@techvendas/ui';
import { leadSchema } from '@techvendas/types';

const sampleLead = leadSchema.parse({
  id: 'lead-001',
  name: 'Closer Demo',
  stage: 'qualificacao',
  score: 88
});

export function App() {
  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">Tech Vendas Pro</p>
        <h1>Monorepo base para CRM comercial AI-first</h1>
        <p className="description">
          Estrutura inicial com apps de web e API, contratos compartilhados e base
          de banco preparada para a fase 1 do produto.
        </p>
        <div className="actions">
          <Button>Ver pipeline</Button>
          <span className="hint">Lead exemplo: {sampleLead.name}</span>
        </div>
      </section>

      <section className="grid">
        <article className="card">
          <h2>Apps</h2>
          <p>`apps/web` e `apps/api` separados para deploy e ownership claros.</p>
        </article>
        <article className="card">
          <h2>Packages</h2>
          <p>`types`, `database`, `ui` e `config` organizam a base compartilhada.</p>
        </article>
        <article className="card">
          <h2>Próxima etapa</h2>
          <p>Expandir módulos de mensageria, pipeline, agenda e dashboard.</p>
        </article>
      </section>
    </main>
  );
}
