**TECH VENDAS PRO — DEF CRM**

Especificação de Requisitos Funcionais & Refinamento Técnico

Fase 1 — Escopo de 75 dias  |  Dizevolv  |  2026

# **1\. Resumo Executivo**

O Tech Vendas Pro (DEF CRM) é uma Plataforma de Gestão Comercial, desenvolvida para operar em alta volumetria (8+ milhões de conversas/mês) e com arquitetura multi-tenant em formato SaaS. O produto substitui e unifica quatro sistemas legados — SmartZap, NossoCRM, Cockpit e JobsPro — consolidando Mensageria Omnichannel, Pipeline/Kanban, Agenda, Dashboard e Camada de IA em um único ambiente operacional.

Este documento descreve os Requisitos Funcionais (RF), Não Funcionais (RNF), Regras de Negócio (RN) e Restrições (REST) do escopo de Fase 1, junto ao Refinamento Técnico detalhado de cada módulo. O objetivo é eliminar qualquer ambiguidade que impeça o início e o andamento da implementação.

Escopo da Fase 1 abrange 5 módulos críticos: M1 — Mensageria Omnichannel, M2 — Pipeline/Kanban, M3 — Agenda Integrada, M4 — Dashboard & Métricas, e M5 — Camada de IA Copilot \+ Gestora. Módulos M6 (CS/NPS) e M7 (Campanhas) estão mapeados como Fase 2 e M8 (Marketplace de Talentos) como Fase 3\.

# **2\. Atores do Sistema**

| Ator | Papel | Acesso Principal |
| :---- | :---- | :---- |
| Closer / Vendedor | Usuário operacional diário — atende leads, avança cards, consulta agenda | M1, M2, M3, M5 (Copilot) |
| Gestor Comercial | Supervisiona time, analisa funil, intervém em operações travadas | M2, M4, M5 (Gestora) |
| Administrador da Conta | Configura pipelines, usuários, integrações e White Label | Todos os módulos \+ Settings |
| IA Copilot | Agente de sugestão de respostas em tempo real durante atendimento | M1, M5 |
| IA Gestora | Agente analítico — gera insights, move cards, ordena lead score | M2, M4, M5 |
| Sistema Externo (Webhooks) | Plataformas de pagamento, agendamento, e-mail marketing | M1, M2 (triggers de entrada) |

# **3\. Tabela Geral de Requisitos**

Legenda de prioridade: Must Have (MH) \= bloqueador de MVP | Should Have (SH) \= importante | Could Have (CH) \= desejável | Won't Have (WH) \= Fase 2/3.

## **3.1 Requisitos Funcionais — M1: Mensageria Omnichannel**

| ID | Requisito | Prioridade | Descrição |
| :---- | :---- | :---- | :---- |
| RF-001 | Integração WhatsApp Business API Oficial (Meta) | MH | Conectar via API oficial Meta com suporte a multi-número (mín. 2 números desde o dia 1: vendas e suporte). Suportar templates HSM e mensagens dentro de janela de sessão aberta. |
| RF-002 | Fila de mensagens com processamento paralelo | MH | Arquitetura de filas (RabbitMQ) com Redis para metadados. Eliminar travamento de front com 15+ vendedores simultâneos. Processamento paralelo por closer. |
| RF-003 | Atribuição automática de leads a closers | MH | Algoritmo de distribuição de leads baseado em: disponibilidade do closer, carga atual, regras configuráveis por gestor (round-robin, habilidade, produto). |
| RF-004 | Histórico completo de diálogo por contato | MH | Registro permanente de todas as interações (WhatsApp, ligações, notas) acessível via card do Kanban. Suporte a busca e filtro por data, tipo, closer. |
| RF-005 | Tarefas nativas por atendimento | MH | Criar, atribuir e concluir tarefas diretamente no contexto de um lead/card. Hoje inexistente no white label atual. |
| RF-006 | VOIP embarcado com transcrição automática | SH | Chamadas via API (Twilio ou Vonage). Transcrição nativa da ligação. Síntese automática gerada pela IA ao final da chamada. Resultado registrado no histórico do card. |
| RF-007 | Integração Instagram Direct via ManyChat | CH | App no marketplace interno. ManyChat gerencia a conversa no Instagram; a integração espelha os dados no CRM sem reescrever o canal. |
| RF-008 | Filtros em tempo real na caixa de mensagens | MH | Filtrar conversas por: closer responsável, status (novo, aguardando, respondido), etapa do funil, data, tag. Resposta de filtragem em menos de 500ms. |
| RF-009 | Notificações push mobile e in-app | SH | Alertas de nova mensagem, no-show, lead de alto score não abordado, menção em nota interna. PWA push \+ in-app badge. |
| RF-010 | Suporte a múltiplos números por conta | MH | Cada conta SaaS pode adicionar múltiplos números WhatsApp. Cada número tem caixa de entrada separada com controle de acesso por equipe. |

## **3.2 Requisitos Funcionais — M2: Pipeline / Kanban**

| ID | Requisito | Prioridade | Descrição |
| :---- | :---- | :---- | :---- |
| RF-011 | Múltiplos pipelines independentes | MH | Conta pode ter N pipelines (ex: pré-qualificação, sessão estratégica, aplicação, vendas diretas). Cada pipeline tem etapas configuráveis, cor, e permissão de acesso por perfil. |
| RF-012 | Movimentação automática de cards via triggers | MH | Cards se movem automaticamente quando: (a) lead interage via WhatsApp com palavra-chave ou responde formulário; (b) evento de pagamento é recebido via webhook; (c) agendamento/reagendamento/cancelamento/no-show é detectado. |
| RF-013 | Views individuais por closer | MH | Cada closer vê somente seus próprios leads no Kanban. Gestor tem visão global. View pode ser alternada entre Kanban (colunas) e Lista. Referência: Close CRM. |
| RF-014 | Personalização de campos visíveis no card | SH | Closer define quais campos de dados do lead são exibidos no card do Kanban. Campos configuráveis: nome, produto de interesse, origem, score, última interação, próximo passo. |
| RF-015 | Visualização em modo funil (vertical) | MH | Visão alternativa do pipeline em formato funil com: volume de leads por etapa, taxa de conversão etapa a etapa, taxa de perda acumulada. |
| RF-016 | Sistema de Lead Scoring visível no card | MH | Cálculo de lead Scoring extraída do “nossocrm”, validar a utilização dele |
| RF-017 | Lead Lock — priorização de leads | MH | Closer visualiza apenas o lead com maior score até interagir com ele. Após interação, o próximo é desbloqueado. Configurável por pipeline. Baseado na lógica Close CRM. |
| RF-018 | Webhook de entrada e saída por etapa | SH | Cada etapa do pipeline pode ter webhooks configuráveis: (a) entrada — ao mover um card para esta etapa, disparar webhook para sistema externo; (b) saída — ao sair da etapa, disparar webhook. Payload JSON configurável. |
| RF-019 | Campos customizados por pipeline | MH | Gestor cria campos extras (texto, número, dropdown, data, checkbox) em qualquer pipeline. Campos aparecem no card e no detalhe do lead. |
| RF-020 | Tags em leads e cards | MH | Criação e atribuição de tags coloridas a leads. Filtro do Kanban por tag. Base para segmentação de campanhas (Fase 2). |

## **3.3 Requisitos Funcionais — M3: Agenda Integrada**

| ID | Requisito | Prioridade | Descrição |
| :---- | :---- | :---- | :---- |
| RF-021 | Embed do Google Calendar (visualização interativa) | MH | Tela nativa de agenda com Google Calendar embutido via API. Closer visualiza sua semana, cria e move reuniões diretamente. Bidirecional: criação no CRM reflete no Google e vice-versa. |
| RF-022 | Tela de agendamentos nativa com filtros | MH | Listagem de agendamentos filtráveis por: closer, status (confirmado, pendente, cancelado, no-show), data, produto. Exportável. |
| RF-023 | Trigger automático de no-show | MH | X minutos após o horário marcado sem check-in detectado, o sistema notifica o closer para confirmar no-show com 1 clique. Se confirmado, card move para etapa configurada. Tempo X configurável por pipeline. |
| RF-024 | Lembretes de agenda (push \+ in-app) | SH | Notificação automática ao closer Y minutos antes do agendamento. Y configurável. Envio opcional de lembrete via WhatsApp ao lead (template HSM de utilidade). |
| RF-025 | Agendamento nativo sem Google Calendar | CH | Agenda criada diretamente no CRM sem depender de conta Google. Para casos em que o closer não usa Google Calendar. Sincronização manual ou exportação .ics. |
| RF-026 | Link de agendamento público por closer | SH | Cada closer tem link único de auto-agendamento (estilo Calendly). Quando lead agenda, card é criado/movido automaticamente no pipeline correto. |

## **3.4 Requisitos Funcionais — M4: Dashboard & Métricas**

| ID | Requisito | Prioridade | Descrição |
| :---- | :---- | :---- | :---- |
| RF-027 | Funil comercial com volumetria e taxas | MH | Gráfico de funil mostrando: volume de leads por etapa, taxa de conversão etapa a etapa, taxa de perda com motivo categorizado, tempo médio de permanência por etapa. |
| RF-028 | Motivos de perda categorizados por IA | SH | IA analisa conversas de leads perdidos e extrai e categoriza motivos de perda automaticamente (preço, concorrência, sem necessidade, sem urgência, etc.). Exibidos no funil. |
| RF-029 | Ranking de performance do time | MH | Tabela por closer: volume de vendas fechadas, taxa de conversão, SLA de primeira resposta, SLA intermediário (tempo entre interações), produto com maior volume. Filtro por período. |
| RF-030 | Análise de SLA de resposta | MH | Tempo médio de primeira resposta por closer e por equipe. Alertas quando SLA ultrapassa threshold configurável. Identificado como gap crítico no sistema atual. |
| RF-031 | Captura de UTMs e atribuição ponta a ponta | MH | UTMs capturados na entrada do lead (formulário ou webhook). Rastreamento: criativo → closer → produto → fechamento. Relatório de ROI por origem. |
| RF-032 | Análise RFM (Recência, Frequência, Monetário) | SH | Segmentação da base por score RFM. Diferencial competitivo — ausente em todos os CRMs pesquisados. Exibido em tab separada no dashboard. |
| RF-033 | Métricas de recorrência (MRR, ARR, Churn) | SH | Para contas com produtos de assinatura: MRR, ARR, Churn rate, % de recompra. Visão em tabs separadas. Alimentado via webhooks de plataformas de pagamento. |
| RF-034 | Filtros globais no dashboard | MH | Filtrar todo o dashboard por: período, closer, produto, pipeline, tag, origem UTM. Filtros combinados. Exportação em CSV/PDF. |

## **3.5 Requisitos Funcionais — M5: Camada de IA**

| ID | Requisito | Prioridade | Descrição |
| :---- | :---- | :---- | :---- |
| RF-035 | IA Copilot — leitura em tempo real da conversa | MH | IA lê a conversa do WhatsApp em tempo real. Exibe sugestão de próxima resposta baseada na metodologia DEF. Exibição em painel lateral não-invasivo ao lado da conversa. |
| RF-036 | Sugestão de resposta com metodologia DEF | MH | Quando objeção é detectada na mensagem do lead, a IA sugere resposta seguindo o framework DEF. Closer pode: aceitar (1 clique), editar, ou ignorar a sugestão. |
| RF-037 | Matriz de objeções dinâmica e aprendizado | SH | A IA aprende com cada fechamento bem-sucedido e alimenta a base de objeções. Base compartilhada pela equipe. Gestor pode curar, adicionar e remover entradas. |
| RF-038 | Síntese automática de ligações via VOIP | SH | Ao encerrar chamada VOIP, IA gera: resumo dos pontos discutidos, objeções identificadas, próximos passos, sugestão de movimentação de card. Registrado automaticamente no card. |
| RF-039 | Seleção de framework de vendas | CH | Closer ou gestor seleciona o framework ativo: DEF (padrão), BANT, SPIN. A IA adapta sugestões conforme o framework selecionado. |
| RF-040 | IA Gestora — análise de lead score | MH | IA calcula e atualiza o score de cada lead em tempo real com base em: engajamento (abertura, resposta), perfil demográfico, origem, histórico de compra, tempo sem interação. |
| RF-041 | IA Gestora — detecção de padrões de perda | SH | IA detecta padrões entre leads perdidos (tempo na etapa, quantidade de interações, origem, perfil) e gera recomendações proativas ao gestor. |
| RF-042 | IA Gestora — movimentação automática de cards | MH | IA detecta eventos em conversas (agendamento confirmado, interesse em produto, pagamento realizado) e move cards automaticamente, sem input manual do vendedor. |
| RF-043 | Sugestão proativa de métricas (IA Gestora) | SH | A IA sugere análises relevantes com base nos dados disponíveis, sem o usuário precisar saber o que é RFM, churn ou cohort. Exibida como card de insight no dashboard. |

# **4\. Requisitos Não Funcionais**

| ID | Tipo | Prioridade | Descrição |
| :---- | :---- | :---- | :---- |
| RNF-001 | Escalabilidade | MH | A arquitetura deve suportar 8 milhões de conversas/mês em regime normal, com picos de até \+7M em semanas de lançamento, sem degradação de UX. |
| RNF-002 | Performance — Caixa de Mensagens | MH | A caixa de mensagens deve renderizar e filtrar conversas com 15+ closers simultâneos em menos de 500ms. Atual: travamento detectado em produção. |
| RNF-003 | Performance — APIs de IA | SH | Sugestões do IA Copilot devem aparecer em até 3 segundos após a mensagem do lead ser recebida. SLA de latência aceitável para fluxo de conversa em tempo real. |
| RNF-004 | Disponibilidade | MH | SLA mínimo de 99,5% de uptime para os módulos M1 e M2 (críticos para operação comercial). Plano de disaster recovery documentado. |
| RNF-005 | Multi-tenancy e Isolamento de Dados | MH | Arquitetura multi-tenant com isolamento total de dados entre contas. RLS (Row Level Security) refeito do NossoCRM — identificado como débito técnico crítico. |
| RNF-006 | White Label | MH | Customização por conta: logo, cores primárias, domínio próprio (CNAME). Módulos visíveis configuráveis por conta. Sem exposição da marca Dizevolv na interface do cliente. |
| RNF-007 | Responsividade Mobile (PWA) | MH | Interface 100% responsiva para uso mobile via PWA. Closers frequentemente acessam pelo celular. App nativo iOS/Android planejado para Fase 2\. |
| RNF-008 | Segurança e LGPD | MH | Dados de leads e conversas sob conformidade LGPD. Logs de acesso por usuário. Criptografia em trânsito (TLS 1.2+) e em repouso. Exportação e exclusão de dados pessoais a pedido. |
| RNF-009 | Auditoria de Ações | SH | Log imutável de: movimentações de cards, alterações de dados de lead, envio de mensagens em massa, alterações de configuração. Acessível pelo Administrador. |
| RNF-010 | Tempo de Onboarding | SH | Um novo closer deve conseguir fazer seu primeiro atendimento em até 30 minutos após criação de conta, sem treinamento presencial. |

# **5\. Regras de Negócio**

| ID | Regra | Tipo | Descrição |
| :---- | :---- | :---- | :---- |
| RN-001 | Lead Lock — desbloqueio sequencial | FATO | Um closer visualiza apenas o lead com maior score até realizar a primeira interação. Após interação, o próximo lead de maior score é desbloqueado. Aplica-se por pipeline. |
| RN-002 | Atribuição de lead a closer | FATO | Lead pode ser atribuído manualmente pelo gestor ou automaticamente pelo sistema. No modo automático: round-robin, por habilidade, ou por menor carga. Configurável por pipeline. |
| RN-003 | Movimentação de card por trigger de pagamento | FATO | Ao receber evento de pagamento confirmado via webhook (Hotmart, Kiwify, Eduzz, Ticto, Guru, Pagarme), o card do lead deve ser movido automaticamente para a etapa 'Fechado/Ganho'. |
| RN-004 | Trigger de no-show | FATO | X minutos após horário de agendamento sem confirmação de presença, o sistema dispara notificação ao closer. Closer confirma ou nega o no-show. Se confirmado, card move para etapa configurada (ex: 'No-Show'). |
| RN-005 | Score de lead — fatores de cálculo | HIPÓTESE | Score baseado em: engajamento (abertura, resposta), fit de perfil (cargo, empresa, segmento), origem (UTM), comportamento no funil (tempo na etapa, quantidade de interações). Pesos configuráveis. |
| RN-006 | Janela de sessão WhatsApp | FATO | Após 24h sem interação iniciada pelo lead, a janela de sessão fecha. Novas mensagens só podem ser enviadas via template HSM aprovado. A IA Copilot deve sinalizar esta condição ao closer. |
| RN-007 | Isolamento de dados por tenant | FATO | Nenhum dado de um tenant (empresa cliente) pode ser acessível por outro tenant. RLS aplicado a nível de banco de dados (PostgreSQL), não apenas em camada de aplicação. |
| RN-008 | Matriz de objeções — curadoria | HIPÓTESE | Sugestões da IA que resultam em fechamento são automaticamente candidatas a entrar na base de objeções. Gestor recebe notificação para aprovar ou rejeitar a entrada. |
| RN-009 | Permissões por perfil | FATO | Perfis: Closer (acesso a próprios leads, agenda própria, caixa própria), Gestor (visão global, configuração de pipeline, relatórios), Admin (configurações da conta, usuários, integrações, White Label). |
| RN-010 | Campanha de disparo — aprovação (Fase 2\) | WH | Nenhum disparo em massa pode ser enviado sem aprovação do Administrador, para evitar violação dos termos Meta e risco de ban do número. |

# **6\. Restrições do Projeto**

| ID | Restrição | Tipo | Impacto |
| :---- | :---- | :---- | :---- |
| REST-001 | Prazo de 75 dias para Fase 1 | Prazo | M1 a M5 devem estar funcionais em 75 dias corridos. Módulos M6, M7, M8 são explicitamente fora deste escopo. |
| REST-002 | API WhatsApp apenas via canal oficial Meta | Técnica | Proibido uso de soluções não-oficiais (baileys, whatsapp-web.js) para escala. Risco de ban permanente do número em alta volumetria. |
| REST-003 | Aproveitamento de código legado | Técnica | SmartZap (Alto reuso — mensageria/filas), NossoCRM (Moderado — services/RLS a refazer), Cockpit (Parcial — cálculos OK, actions a refatorar), JobsPro (Alto — internalizar no ecossistema). |
| REST-004 | RLS do NossoCRM deve ser refeito | Técnica / Segurança | RLS atual identificado como inadequado para multi-tenancy em produção. Reescrita obrigatória antes de qualquer dado de produção ser migrado. |
| REST-005 | Stack front-end: React \+ PWA | Técnica | App nativo iOS/Android em Fase 2\. Fase 1 entrega PWA com experiência mobile-first. |
| REST-006 | Sem publicação em lojas (Fase 1\) | Técnica | PWA distribuído via URL. App Store e Play Store apenas na Fase 2 com app nativo. |
| REST-007 | Integrações de pagamento via webhook | Técnica | Não desenvolver SDKs proprietários de gateway. Todos os eventos (compra, abandono, assinatura) via webhook padrão. Plataformas: Hotmart, Kiwify, Eduzz, Ticto, Guru, Pagarme. |
| REST-008 | IA: decisão de modelo após benchmark | Técnica | Arquitetura multi-model planejada: Claude API (conversas longas) \+ GPT-4o (tempo real). Modelo final definido após POC/benchmark interno — não travar arquitetura em um único provider. |
| REST-009 | VOIP: decisão Twilio vs Vonage após POC | Técnica | Não iniciar desenvolvimento de VOIP embarcado sem POC comparativo de latência e custo entre Twilio e Vonage no contexto da volumetria do cliente. |

# **7\. Refinamentos Técnicos por Módulo**

## **Refinamento Técnico — M1: Mensageria Omnichannel**

### **Objetivo**

Substituir o sistema de mensageria atual (SmartZap) por uma arquitetura que suporte 8M+ conversas/mês sem travamento de front-end, com multi-número, fila paralela e atribuição automática de leads.

### **Escopo — Inclui**

* Integração WhatsApp Business API Oficial com suporte a multi-número desde o dia 1

* Fila de processamento paralelo (RabbitMQ \+ Redis) eliminando gargalo atual

* Caixa de mensagens com filtros em tempo real (closer, status, etapa, tag, data)

* Atribuição automática de leads com algoritmo configurável

* Histórico completo de diálogo por contato linkado ao card do Kanban

* Tarefas nativas por atendimento (criar, atribuir, concluir)

* Notificações push mobile (PWA) e in-app

### **Escopo — Não inclui**

* Instagram Direct (app ManyChat — Fase 1 como marketplace, Fase 2 nativo)

* VOIP embarcado com transcrição (depende do POC Twilio vs Vonage — pode ser paralelo)

* Disparos em massa / campanhas (Fase 2 — M7)

### **Critérios de Aceite**

* \[ \] Conta consegue conectar 2 números WhatsApp distintos e operar simultaneamente

* \[ \] Com 15 closers ativos na caixa, o carregamento de conversas ocorre em menos de 500ms

* \[ \] Lead recebido via webhook externo é criado e atribuído a closer em menos de 5 segundos

* \[ \] Histórico de conversa com 500+ mensagens carrega sem paginação quebrada

* \[ \] Template HSM é enviado corretamente após janela de sessão expirada

* \[ \] Tarefa criada no atendimento aparece na lista de tarefas do closer responsável

### **Casos de Borda**

* Lead envia mensagem enquanto está sendo atribuído — sistema deve enfileirar sem perder

* Dois closers abrem o mesmo lead simultaneamente — sistema deve aplicar lock otimista

* Número WhatsApp é desconectado durante operação — alertar admin sem derrubar outros números

* Janela de sessão vence durante digitação do closer — sistema deve alertar antes de enviar

### **Riscos**

* ⚠️ RISCO DE PRODUÇÃO: migração de conversas do SmartZap para o novo sistema em ambiente ativo — planejar janela de migração ou operação dual por período de transição

* ⚠️ Custo variável Meta por conversa — volumetria de 8M+ pode gerar custo significativo; definir alerta de gasto com cliente

## **Refinamento Técnico — M2: Pipeline / Kanban**

### **Objetivo**

Criar o motor central da operação comercial: pipelines independentes, movimentação automática de cards via triggers, Lead Lock, Lead Score visual e views individuais por closer.

### **Critérios de Aceite**

* \[ \] Gestor cria pipeline com etapas customizadas em menos de 3 minutos

* \[ \] Card move automaticamente ao receber webhook de pagamento confirmado em menos de 10 segundos

* \[ \] Closer vê somente seus próprios leads na view padrão

* \[ \] Lead Lock: segundo lead só aparece após interação com o primeiro

* \[ \] Score do lead é atualizado e refletido no card em menos de 30 segundos após nova interação

* \[ \] Funil vertical exibe taxas de conversão corretamente para período selecionado

* \[ \] Webhook de saída de etapa é disparado corretamente ao mover card

### **Casos de Borda**

* Lead tem cards em dois pipelines ao mesmo tempo — sistema deve suportar e manter históricos independentes

* Trigger de pagamento recebido para lead sem card no pipeline — criar card automaticamente ou alertar admin?

* Closer desativado tem cards — redistribuir automaticamente ou manter sem dono? (Regra a definir)

* Pipeline com 10.000+ cards — paginação e performance da view Kanban devem ser testadas

### **Perguntas em Aberto**

* \[DÚVIDA\] Qual o limite de etapas por pipeline? Há limite de pipelines por conta?

* \[DÚVIDA\] O Lead Lock é configurável (ligar/desligar) por pipeline ou é global?

* \[HIPÓTESE\] Cards perdidos ficam visíveis na coluna 'Perdido' por 30 dias antes de serem arquivados — confirmar com cliente

## **Refinamento Técnico — M3: Agenda Integrada**

### **Objetivo**

Criar visibilidade de agenda dentro do CRM, hoje completamente ausente. Closer deve ver sua semana, criar compromissos e receber alertas de no-show sem sair da plataforma.

### **Critérios de Aceite**

* \[ \] Closer visualiza calendário semanal com eventos do Google Calendar dentro do CRM

* \[ \] Evento criado no CRM aparece no Google Calendar do closer em menos de 30 segundos

* \[ \] Trigger de no-show dispara notificação após X minutos (X configurável) sem check-in

* \[ \] Card move para etapa configurada ao closer confirmar no-show com 1 clique

* \[ \] Gestor visualiza agenda de todos os closers com filtro por data e status

### **Riscos**

* \[HIPÓTESE\] Nem todos os closers têm conta Google — avaliar se agenda nativa (sem Google) é obrigatória para MVP ou pode ser Fase 1.5

* ⚠️ Escopo de autenticação OAuth do Google deve ser mínimo (somente calendar) — não solicitar acesso a e-mail ou outros dados

## **Refinamento Técnico — M4: Dashboard & Métricas**

### **Objetivo**

Dashboard consultado diariamente por gestores e closers. O atual 'não leva a lugar nenhum' — o novo deve ser a principal ferramenta de tomada de decisão comercial.

### **Critérios de Aceite**

* \[ \] Funil comercial exibe volume, taxa de conversão e tempo médio por etapa para qualquer período selecionado

* \[ \] Ranking de closers mostra volume fechado, conversão e SLA de resposta

* \[ \] UTMs capturados na entrada do lead são rastreados até o fechamento com atribuição correta

* \[ \] Análise RFM segmenta a base e exibe score por contato

* \[ \] Dashboard carrega em menos de 3 segundos para período de 30 dias

* \[ \] Exportação CSV disponível para todas as tabelas de dados

### **Perguntas em Aberto**

* \[DÚVIDA\] Os motivos de perda são: (a) lista pré-definida pelo gestor, (b) campo livre preenchido pelo closer, ou (c) extraídos automaticamente pela IA? O escopo menciona as três — qual é a prioridade para MVP?

* \[DÚVIDA\] Métricas de recorrência (MRR/ARR) são obrigatórias para todos os clientes ou apenas para contas com produtos de assinatura? Como o sistema identifica qual modelo cada conta usa?

## **Refinamento Técnico — M5: Camada de IA**

### **Objetivo**

A IA não é feature — é premissa arquitetural. O Copilot suporta o closer em tempo real. A Gestora automatiza movimentações e gera inteligência proativa para o gestor.

### **Critérios de Aceite**

* \[ \] Sugestão de resposta da IA aparece em até 3 segundos após mensagem do lead

* \[ \] Closer pode aceitar sugestão com 1 clique e enviar sem edição

* \[ \] IA detecta agendamento em conversa e move card automaticamente

* \[ \] Síntese de ligação VOIP é gerada e registrada no card em até 60 segundos após encerramento

* \[ \] Score de lead é atualizado em até 30 segundos após nova interação

* \[ \] Gestor recebe sugestão proativa de análise RFM sem precisar solicitar

### **Riscos**

* ⚠️ RISCO DE CUSTO: custo por token com GPT-4o ou Claude API pode ser significativo em 8M conversas/mês — definir estratégia de cache, prompts curtos e processamento assíncrono para controle de custo

* \[HIPÓTESE\] A detecção de objeções em tempo real exige latência \<3s — avaliar se streaming de resposta (SSE) é viável no contexto de uso

* \[DÚVIDA\] A metodologia DEF está documentada de forma que possa ser convertida em system prompt? Quem é o responsável por manter o prompt da IA atualizado?

# **8\. Matriz de Inconsistências e Perguntas aos Stakeholders**

| ID Req. | Criticidade | Ponto em Aberto | Pergunta Sugerida |
| :---- | :---- | :---- | :---- |
| RF-003 / RN-002 | 🔴 CRÍTICO | Algoritmo de atribuição de leads não especificado em detalhes suficientes para desenvolvimento | Qual a lógica exata de atribuição? Round-robin puro, por menor carga (número de leads abertos), por habilidade (tag no perfil do closer), ou o gestor escolhe por pipeline? |
| RF-005 / RN-001 | 🔴 CRÍTICO | Lead Lock: comportamento quando o closer está offline ou de folga não foi definido | Se o closer 'dono' do lead com maior score está offline, o próximo lead fica bloqueado para toda a equipe ou reatribuído para outro closer disponível? |
| RF-035 / RF-036 | 🔴 CRÍTICO | A metodologia DEF não está documentada no dossiê — essencial para construção do prompt da IA Copilot | A metodologia DEF está documentada em algum lugar? Quem na equipe do cliente pode nos passar os frameworks de resposta a objeções para construirmos o system prompt? |
| RF-006 / REST-009 | 🟡 IMPORTANTE | VOIP embarcado: POC Twilio vs Vonage ainda não realizado, mas VOIP está no escopo de 75 dias | O VOIP é obrigatório no prazo de 75 dias ou pode ser entregue como incremento logo após a largada? A transcrição de ligações é bloqueante para o MVP da IA Copilot? |
| RF-027 / RF-028 | 🟡 IMPORTANTE | Motivos de perda: 3 fontes diferentes mencionadas (lista predefinida, campo livre, IA) sem hierarquia definida | Para o MVP do Dashboard, os motivos de perda são extraídos pela IA automaticamente ou preenchidos manualmente pelo closer ao mover um card para 'Perdido'? |
| RNF-005 / REST-004 | 🔴 CRÍTICO | RLS do NossoCRM identificado como inadequado — plano de reescrita e migração não detalhado | Existe documentação do schema atual do NossoCRM? Qual é o tamanho da base de dados atual a ser migrada? Há dados de produção que precisam ser preservados na migração? |
| RF-033 / RN-003 | 🟡 IMPORTANTE | Métricas de recorrência (MRR, Churn) dependem de identificar contas com produtos de assinatura — critério não definido | Todas as contas do SaaS terão acesso às métricas de recorrência ou é uma feature de plano superior? Como o sistema sabe se uma conta vende produto avulso ou assinatura? |
| RF-026 / RF-021 | 🟡 IMPORTANTE | Link de agendamento público por closer (RF-026) pode criar duplicata com embed Google Calendar (RF-021) | O link de auto-agendamento (estilo Calendly) é uma integração com o Google Calendar ou uma solução nativa do CRM? O cliente já usa alguma ferramenta de agendamento hoje? |
| REST-008 | 🟡 IMPORTANTE | Decisão de modelo de IA (Claude vs GPT-4o) não pode travar a arquitetura — mas o prazo de 75 dias não comporta POC demorado | Existe previsão de quando o benchmark de modelo de IA será concluído? Qual é a data limite para esta decisão sem impactar o prazo de entrega? |
| RF-007 | 🟢 DESEJÁVEL | Integração Instagram via ManyChat: não fica claro se o marketplace interno de apps existe ou será construído do zero | O marketplace interno de apps (onde o ManyChat seria instalado) está previsto para Fase 1 ou Fase 2? O cliente já usa ManyChat hoje? |

# **9\. Subtarefas Sugeridas — Sequência de Implementação**

Ordem recomendada baseada em dependências técnicas e impacto em operação:

### **Sprint 0 — Fundação (Dias 1–10)**

* Definir e documentar schema de banco de dados multi-tenant com RLS refeito

* Configurar RabbitMQ \+ Redis em ambiente de desenvolvimento e staging

* Configurar conta Meta Business e obter acesso à WhatsApp Business API

* Criar estrutura base do projeto React \+ PWA com autenticação e permissões por perfil

* Definir e documentar os endpoints da API interna (contrato REST/GraphQL)

### **Sprint 1 — M1: Mensageria Core (Dias 11–25)**

* Migrar lógica de filas do SmartZap para nova arquitetura RabbitMQ

* Implementar caixa de mensagens com multi-número e filtros em tempo real

* Algoritmo de atribuição automática de leads

* Histórico de conversa linkado ao lead

* Tarefas nativas por atendimento

### **Sprint 2 — M2: Pipeline / Kanban (Dias 20–35)**

* CRUD de pipelines e etapas configuráveis

* View Kanban com filtros por closer

* Engine de triggers (webhook de pagamento → mover card)

* Lead Score (cálculo inicial, badge no card)

* Lead Lock (lógica de desbloqueio sequencial)

### **Sprint 3 — M3: Agenda \+ M4: Dashboard (Dias 30–50)**

* Google Calendar OAuth \+ embed interativo

* Trigger de no-show com notificação

* Funil comercial com volumetria e taxas

* Ranking de closers e análise de SLA

* Captura de UTMs e relatório de atribuição

### **Sprint 4 — M5: Camada de IA (Dias 40–65)**

* Integração com API de IA (Claude/GPT-4o) — streaming de sugestões

* IA Copilot: sugestão de resposta em tempo real com metodologia DEF

* IA Gestora: cálculo de score e movimentação automática de cards

* Análise RFM e insights proativos no dashboard

### **Sprint 5 — Integração e Hardening (Dias 60–75)**

* Testes de carga (8M conversas simuladas)

* QA de todos os módulos e critérios de aceite

* White Label: logo, cores, domínio custom

* Documentação de onboarding para novos clientes

* Deploy em produção e monitoramento

Documento gerado por Dizevolv — Tech Vendas Pro / DEF CRM — Fase 1 — 2025