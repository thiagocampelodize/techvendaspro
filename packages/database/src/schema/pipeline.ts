import {
  index,
  integer,
  jsonb,
  pgEnum,
  pgTable,
  text,
  timestamp,
  uniqueIndex,
  uuid,
  varchar
} from 'drizzle-orm/pg-core';

import {
  assignmentModeEnum,
  contacts,
  conversations,
  integrationInboundSources,
  memberships,
  whatsappAccounts
} from './core';

export const dealReusePolicyEnum = pgEnum('deal_reuse_policy', ['reuse_active', 'always_create']);
export const pipelineStageTypeEnum = pgEnum('pipeline_stage_type', ['open', 'won', 'lost']);
export const stageWebhookTriggerTypeEnum = pgEnum('stage_webhook_trigger_type', ['entry', 'exit']);
export const leadStatusEnum = pgEnum('lead_status', ['active', 'archived']);
export const leadSourceTypeEnum = pgEnum('lead_source_type', [
  'whatsapp',
  'webhook',
  'manual',
  'import'
]);
export const dealStatusEnum = pgEnum('deal_status', ['active', 'won', 'lost', 'archived']);
export const stageTransitionSourceEnum = pgEnum('stage_transition_source', [
  'manual',
  'webhook',
  'ai',
  'automation'
]);
export const taskStatusEnum = pgEnum('task_status', ['todo', 'in_progress', 'done']);
export const timelineActorTypeEnum = pgEnum('timeline_actor_type', [
  'membership',
  'system',
  'webhook',
  'ai'
]);

export const pipelines = pgTable(
  'pipelines',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    key: varchar('key', { length: 100 }).notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    description: text('description'),
    isActive: integer('isActive').default(1).notNull(),
    leadLockEnabled: integer('leadLockEnabled').default(0).notNull(),
    defaultAssignmentMode: assignmentModeEnum('defaultAssignmentMode')
      .default('manual_only')
      .notNull(),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    keyUnique: uniqueIndex('pipelines_key_unique').on(table.key)
  })
);

export const pipelineStages = pgTable(
  'pipeline_stages',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    pipelineId: uuid('pipelineId')
      .notNull()
      .references(() => pipelines.id),
    key: varchar('key', { length: 100 }).notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    color: varchar('color', { length: 50 }),
    position: integer('position').notNull(),
    stageType: pipelineStageTypeEnum('stageType').default('open').notNull(),
    isActive: integer('isActive').default(1).notNull(),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    pipelineKeyUnique: uniqueIndex('pipeline_stages_pipeline_key_unique').on(
      table.pipelineId,
      table.key
    ),
    pipelinePositionUnique: uniqueIndex('pipeline_stages_pipeline_position_unique').on(
      table.pipelineId,
      table.position
    ),
    pipelineIdIndex: index('pipeline_stages_pipeline_id_idx').on(table.pipelineId)
  })
);

export const crmSettings = pgTable('crm_settings', {
  id: uuid('id').defaultRandom().primaryKey(),
  defaultInboundPipelineId: uuid('defaultInboundPipelineId').references(() => pipelines.id),
  defaultDealReusePolicy: dealReusePolicyEnum('defaultDealReusePolicy')
    .default('reuse_active')
    .notNull(),
  createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow().notNull()
});

export const stageWebhookSubscriptions = pgTable(
  'stage_webhook_subscriptions',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    stageId: uuid('stageId')
      .notNull()
      .references(() => pipelineStages.id),
    triggerType: stageWebhookTriggerTypeEnum('triggerType').notNull(),
    targetUrl: text('targetUrl').notNull(),
    secret: varchar('secret', { length: 255 }),
    payloadTemplate: jsonb('payloadTemplate'),
    isActive: integer('isActive').default(1).notNull(),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    stageIdIndex: index('stage_webhook_subscriptions_stage_id_idx').on(table.stageId)
  })
);

export const assignmentRules = pgTable(
  'assignment_rules',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    pipelineId: uuid('pipelineId').references(() => pipelines.id),
    whatsappAccountId: uuid('whatsappAccountId').references(() => whatsappAccounts.id),
    mode: assignmentModeEnum('mode').notNull(),
    config: jsonb('config'),
    isActive: integer('isActive').default(1).notNull(),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    pipelineIdIndex: index('assignment_rules_pipeline_id_idx').on(table.pipelineId),
    whatsappAccountIdIndex: index('assignment_rules_whatsapp_account_id_idx').on(
      table.whatsappAccountId
    )
  })
);

export const inboundRoutingRules = pgTable(
  'inbound_routing_rules',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    integrationInboundSourceId: uuid('integrationInboundSourceId').references(
      () => integrationInboundSources.id
    ),
    whatsappAccountId: uuid('whatsappAccountId').references(() => whatsappAccounts.id),
    pipelineId: uuid('pipelineId')
      .notNull()
      .references(() => pipelines.id),
    dealReusePolicy: dealReusePolicyEnum('dealReusePolicy').default('reuse_active').notNull(),
    isActive: integer('isActive').default(1).notNull(),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    pipelineIdIndex: index('inbound_routing_rules_pipeline_id_idx').on(table.pipelineId),
    sourceIdIndex: index('inbound_routing_rules_integration_inbound_source_id_idx').on(
      table.integrationInboundSourceId
    ),
    whatsappAccountIdIndex: index('inbound_routing_rules_whatsapp_account_id_idx').on(
      table.whatsappAccountId
    )
  })
);

export const leads = pgTable(
  'leads',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    contactId: uuid('contactId')
      .notNull()
      .references(() => contacts.id),
    ownerMembershipId: uuid('ownerMembershipId').references(() => memberships.id),
    originConversationId: uuid('originConversationId').references(() => conversations.id),
    status: leadStatusEnum('status').default('active').notNull(),
    sourceType: leadSourceTypeEnum('sourceType').default('whatsapp').notNull(),
    sourceLabel: varchar('sourceLabel', { length: 255 }),
    sourceMetadata: jsonb('sourceMetadata'),
    score: integer('score').default(0).notNull(),
    scoreBreakdown: jsonb('scoreBreakdown'),
    notesSummary: text('notesSummary'),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow().notNull(),
    archivedAt: timestamp('archivedAt', { withTimezone: true })
  },
  (table) => ({
    contactIdIndex: index('leads_contact_id_idx').on(table.contactId),
    ownerMembershipIdIndex: index('leads_owner_membership_id_idx').on(table.ownerMembershipId),
    originConversationIdIndex: index('leads_origin_conversation_id_idx').on(
      table.originConversationId
    )
  })
);

export const deals = pgTable(
  'deals',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    leadId: uuid('leadId')
      .notNull()
      .references(() => leads.id),
    pipelineId: uuid('pipelineId')
      .notNull()
      .references(() => pipelines.id),
    currentStageId: uuid('currentStageId')
      .notNull()
      .references(() => pipelineStages.id),
    ownerMembershipId: uuid('ownerMembershipId').references(() => memberships.id),
    status: dealStatusEnum('status').default('active').notNull(),
    title: varchar('title', { length: 255 }),
    valueCents: integer('valueCents'),
    currency: varchar('currency', { length: 3 }),
    openedAt: timestamp('openedAt', { withTimezone: true }),
    wonAt: timestamp('wonAt', { withTimezone: true }),
    lostAt: timestamp('lostAt', { withTimezone: true }),
    archivedAt: timestamp('archivedAt', { withTimezone: true }),
    lastInteractionAt: timestamp('lastInteractionAt', { withTimezone: true }),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    leadStatusIndex: index('deals_lead_id_status_idx').on(table.leadId, table.status),
    pipelineStageIndex: index('deals_pipeline_stage_idx').on(table.pipelineId, table.currentStageId),
    ownerMembershipIdIndex: index('deals_owner_membership_id_idx').on(table.ownerMembershipId)
  })
);

export const dealStageTransitions = pgTable(
  'deal_stage_transitions',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    dealId: uuid('dealId')
      .notNull()
      .references(() => deals.id),
    fromStageId: uuid('fromStageId').references(() => pipelineStages.id),
    toStageId: uuid('toStageId')
      .notNull()
      .references(() => pipelineStages.id),
    movedByMembershipId: uuid('movedByMembershipId').references(() => memberships.id),
    triggerSource: stageTransitionSourceEnum('triggerSource').default('manual').notNull(),
    reason: text('reason'),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    dealIdIndex: index('deal_stage_transitions_deal_id_idx').on(table.dealId),
    toStageIdIndex: index('deal_stage_transitions_to_stage_id_idx').on(table.toStageId)
  })
);

export const tasks = pgTable(
  'tasks',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    dealId: uuid('dealId')
      .notNull()
      .references(() => deals.id),
    conversationId: uuid('conversationId').references(() => conversations.id),
    assignedMembershipId: uuid('assignedMembershipId').references(() => memberships.id),
    createdByMembershipId: uuid('createdByMembershipId').references(() => memberships.id),
    title: varchar('title', { length: 255 }).notNull(),
    description: text('description'),
    status: taskStatusEnum('status').default('todo').notNull(),
    dueAt: timestamp('dueAt', { withTimezone: true }),
    completedAt: timestamp('completedAt', { withTimezone: true }),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    assignedStatusDueIndex: index('tasks_assigned_status_due_idx').on(
      table.assignedMembershipId,
      table.status,
      table.dueAt
    ),
    dealIdIndex: index('tasks_deal_id_idx').on(table.dealId)
  })
);

export const notes = pgTable(
  'notes',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    authorMembershipId: uuid('authorMembershipId').references(() => memberships.id),
    contactId: uuid('contactId').references(() => contacts.id),
    conversationId: uuid('conversationId').references(() => conversations.id),
    leadId: uuid('leadId').references(() => leads.id),
    dealId: uuid('dealId').references(() => deals.id),
    body: text('body').notNull(),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    contactIdIndex: index('notes_contact_id_idx').on(table.contactId),
    conversationIdIndex: index('notes_conversation_id_idx').on(table.conversationId),
    leadIdIndex: index('notes_lead_id_idx').on(table.leadId),
    dealIdIndex: index('notes_deal_id_idx').on(table.dealId)
  })
);

export const callLogs = pgTable(
  'call_logs',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    conversationId: uuid('conversationId').references(() => conversations.id),
    leadId: uuid('leadId').references(() => leads.id),
    dealId: uuid('dealId').references(() => deals.id),
    ownerMembershipId: uuid('ownerMembershipId').references(() => memberships.id),
    provider: varchar('provider', { length: 100 }),
    externalCallId: varchar('externalCallId', { length: 255 }),
    direction: varchar('direction', { length: 50 }),
    status: varchar('status', { length: 50 }),
    startedAt: timestamp('startedAt', { withTimezone: true }),
    endedAt: timestamp('endedAt', { withTimezone: true }),
    durationSeconds: integer('durationSeconds'),
    recordingUrl: text('recordingUrl'),
    transcriptText: text('transcriptText'),
    summary: text('summary'),
    metadata: jsonb('metadata'),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    conversationIdIndex: index('call_logs_conversation_id_idx').on(table.conversationId),
    dealIdIndex: index('call_logs_deal_id_idx').on(table.dealId),
    externalCallIdUnique: uniqueIndex('call_logs_external_call_id_unique').on(table.externalCallId)
  })
);

export const timelineEvents = pgTable(
  'timeline_events',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    eventType: varchar('eventType', { length: 100 }).notNull(),
    actorType: timelineActorTypeEnum('actorType').notNull(),
    actorMembershipId: uuid('actorMembershipId').references(() => memberships.id),
    contactId: uuid('contactId').references(() => contacts.id),
    conversationId: uuid('conversationId').references(() => conversations.id),
    leadId: uuid('leadId').references(() => leads.id),
    dealId: uuid('dealId').references(() => deals.id),
    sourceTable: varchar('sourceTable', { length: 100 }),
    sourceId: uuid('sourceId'),
    payload: jsonb('payload'),
    occurredAt: timestamp('occurredAt', { withTimezone: true }).defaultNow().notNull(),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    contactOccurredAtIndex: index('timeline_events_contact_occurred_at_idx').on(
      table.contactId,
      table.occurredAt
    ),
    conversationOccurredAtIndex: index('timeline_events_conversation_occurred_at_idx').on(
      table.conversationId,
      table.occurredAt
    ),
    dealOccurredAtIndex: index('timeline_events_deal_occurred_at_idx').on(
      table.dealId,
      table.occurredAt
    )
  })
);

export const tags = pgTable(
  'tags',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    key: varchar('key', { length: 100 }).notNull(),
    label: varchar('label', { length: 255 }).notNull(),
    color: varchar('color', { length: 50 }),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    keyUnique: uniqueIndex('tags_key_unique').on(table.key)
  })
);

export const contactTags = pgTable(
  'contact_tags',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    contactId: uuid('contactId')
      .notNull()
      .references(() => contacts.id),
    tagId: uuid('tagId')
      .notNull()
      .references(() => tags.id),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    contactTagUnique: uniqueIndex('contact_tags_contact_id_tag_id_unique').on(
      table.contactId,
      table.tagId
    )
  })
);

export const conversationTags = pgTable(
  'conversation_tags',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    conversationId: uuid('conversationId')
      .notNull()
      .references(() => conversations.id),
    tagId: uuid('tagId')
      .notNull()
      .references(() => tags.id),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    conversationTagUnique: uniqueIndex('conversation_tags_conversation_id_tag_id_unique').on(
      table.conversationId,
      table.tagId
    )
  })
);

export const leadTags = pgTable(
  'lead_tags',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    leadId: uuid('leadId')
      .notNull()
      .references(() => leads.id),
    tagId: uuid('tagId')
      .notNull()
      .references(() => tags.id),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    leadTagUnique: uniqueIndex('lead_tags_lead_id_tag_id_unique').on(table.leadId, table.tagId)
  })
);
