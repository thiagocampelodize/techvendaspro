import {
  AnyPgColumn,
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

export const membershipRoleEnum = pgEnum('membership_role', ['admin', 'manager', 'closer']);
export const contactStatusEnum = pgEnum('contact_status', ['active', 'archived', 'blocked']);
export const contactChannelTypeEnum = pgEnum('contact_channel_type', [
  'whatsapp',
  'email',
  'instagram',
  'phone'
]);
export const whatsappQualityStatusEnum = pgEnum('whatsapp_quality_status', [
  'unknown',
  'green',
  'yellow',
  'red'
]);
export const whatsappConnectionStatusEnum = pgEnum('whatsapp_connection_status', [
  'pending',
  'connected',
  'disconnected',
  'degraded'
]);
export const conversationStatusEnum = pgEnum('conversation_status', [
  'new',
  'open',
  'waiting_customer',
  'waiting_team',
  'closed',
  'archived'
]);
export const assignmentModeEnum = pgEnum('assignment_mode', [
  'round_robin',
  'least_load',
  'manual_only',
  'skill_based'
]);
export const messageDirectionEnum = pgEnum('message_direction', ['inbound', 'outbound']);
export const messageTypeEnum = pgEnum('message_type', [
  'text',
  'image',
  'audio',
  'video',
  'document',
  'template_hsm',
  'system'
]);
export const messageDeliveryStatusEnum = pgEnum('message_delivery_status', [
  'queued',
  'sent',
  'delivered',
  'read',
  'failed'
]);
export const inboundSourceTypeEnum = pgEnum('inbound_source_type', [
  'whatsapp_webhook',
  'form_webhook',
  'payment_webhook',
  'manual',
  'import'
]);
export const webhookEventStatusEnum = pgEnum('webhook_event_status', [
  'received',
  'processing',
  'processed',
  'failed',
  'discarded'
]);
export const webhookDeliveryStatusEnum = pgEnum('webhook_delivery_status', [
  'pending',
  'delivering',
  'delivered',
  'failed',
  'dead_letter'
]);
export const httpMethodEnum = pgEnum('http_method', ['GET', 'POST', 'PUT', 'PATCH', 'DELETE']);

export const users = pgTable(
  'users',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    authProvider: varchar('authProvider', { length: 64 }).notNull(),
    authSubject: varchar('authSubject', { length: 255 }).notNull(),
    email: varchar('email', { length: 255 }).notNull(),
    name: varchar('name', { length: 255 }).notNull(),
    avatarUrl: text('avatarUrl'),
    isActive: integer('isActive').default(1).notNull(),
    lastLoginAt: timestamp('lastLoginAt', { withTimezone: true }),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    authProviderSubjectUnique: uniqueIndex('users_auth_provider_subject_unique').on(
      table.authProvider,
      table.authSubject
    ),
    emailUnique: uniqueIndex('users_email_unique').on(table.email)
  })
);

export const memberships = pgTable(
  'memberships',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('userId')
      .notNull()
      .references(() => users.id),
    role: membershipRoleEnum('role').notNull(),
    displayName: varchar('displayName', { length: 255 }),
    isActive: integer('isActive').default(1).notNull(),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    userIdIndex: index('memberships_user_id_idx').on(table.userId)
  })
);

export const appSettings = pgTable('app_settings', {
  id: uuid('id').defaultRandom().primaryKey(),
  brandingSettings: jsonb('brandingSettings'),
  featureFlags: jsonb('featureFlags'),
  createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow().notNull()
});

export const whatsappAccounts = pgTable(
  'whatsapp_accounts',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    phoneE164: varchar('phoneE164', { length: 30 }).notNull(),
    waPhoneNumberId: varchar('waPhoneNumberId', { length: 255 }).notNull(),
    wabaId: varchar('wabaId', { length: 255 }),
    qualityStatus: whatsappQualityStatusEnum('qualityStatus').default('unknown').notNull(),
    connectionStatus: whatsappConnectionStatusEnum('connectionStatus')
      .default('pending')
      .notNull(),
    isActive: integer('isActive').default(1).notNull(),
    metadata: jsonb('metadata'),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    phoneUnique: uniqueIndex('whatsapp_accounts_phone_e164_unique').on(table.phoneE164),
    waPhoneNumberUnique: uniqueIndex('whatsapp_accounts_wa_phone_number_id_unique').on(
      table.waPhoneNumberId
    )
  })
);

export const whatsappAccountMemberships = pgTable(
  'whatsapp_account_memberships',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    whatsappAccountId: uuid('whatsappAccountId')
      .notNull()
      .references(() => whatsappAccounts.id),
    membershipId: uuid('membershipId')
      .notNull()
      .references(() => memberships.id),
    grantedByMembershipId: uuid('grantedByMembershipId').references(() => memberships.id),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    whatsappMembershipUnique: uniqueIndex('whatsapp_account_memberships_unique').on(
      table.whatsappAccountId,
      table.membershipId
    ),
    membershipIdIndex: index('whatsapp_account_memberships_membership_id_idx').on(
      table.membershipId
    )
  })
);

export const contacts = pgTable('contacts', {
  id: uuid('id').defaultRandom().primaryKey(),
  displayName: varchar('displayName', { length: 255 }).notNull(),
  firstName: varchar('firstName', { length: 255 }),
  lastName: varchar('lastName', { length: 255 }),
  avatarUrl: text('avatarUrl'),
  status: contactStatusEnum('status').default('active').notNull(),
  notesSummary: text('notesSummary'),
  createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
  updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow().notNull()
});

export const contactChannels = pgTable(
  'contact_channels',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    contactId: uuid('contactId')
      .notNull()
      .references(() => contacts.id),
    channelType: contactChannelTypeEnum('channelType').notNull(),
    externalId: varchar('externalId', { length: 255 }),
    displayValue: varchar('displayValue', { length: 255 }),
    normalizedValue: varchar('normalizedValue', { length: 255 }),
    isPrimary: integer('isPrimary').default(0).notNull(),
    isActive: integer('isActive').default(1).notNull(),
    metadata: jsonb('metadata'),
    lastInboundAt: timestamp('lastInboundAt', { withTimezone: true }),
    lastOutboundAt: timestamp('lastOutboundAt', { withTimezone: true }),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    contactIdIndex: index('contact_channels_contact_id_idx').on(table.contactId),
    normalizedValueIndex: index('contact_channels_normalized_value_idx').on(table.normalizedValue),
    channelExternalUnique: uniqueIndex('contact_channels_channel_type_external_id_unique').on(
      table.channelType,
      table.externalId
    )
  })
);

export const conversations = pgTable(
  'conversations',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    contactId: uuid('contactId')
      .notNull()
      .references(() => contacts.id),
    whatsappAccountId: uuid('whatsappAccountId')
      .notNull()
      .references(() => whatsappAccounts.id),
    status: conversationStatusEnum('status').default('new').notNull(),
    assignedMembershipId: uuid('assignedMembershipId').references(() => memberships.id),
    openedAt: timestamp('openedAt', { withTimezone: true }),
    closedAt: timestamp('closedAt', { withTimezone: true }),
    archivedAt: timestamp('archivedAt', { withTimezone: true }),
    lastMessageAt: timestamp('lastMessageAt', { withTimezone: true }),
    lastInboundAt: timestamp('lastInboundAt', { withTimezone: true }),
    lastOutboundAt: timestamp('lastOutboundAt', { withTimezone: true }),
    unreadCount: integer('unreadCount').default(0).notNull(),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    contactWhatsappUnique: uniqueIndex('conversations_contact_whatsapp_account_unique').on(
      table.contactId,
      table.whatsappAccountId
    ),
    assignedMembershipIndex: index('conversations_assigned_membership_id_idx').on(
      table.assignedMembershipId
    ),
    statusIndex: index('conversations_status_idx').on(table.status)
  })
);

export const conversationAssignments = pgTable(
  'conversation_assignments',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    conversationId: uuid('conversationId')
      .notNull()
      .references(() => conversations.id),
    membershipId: uuid('membershipId')
      .notNull()
      .references(() => memberships.id),
    assignedByMembershipId: uuid('assignedByMembershipId').references(() => memberships.id),
    assignmentMode: assignmentModeEnum('assignmentMode').notNull(),
    reason: text('reason'),
    startedAt: timestamp('startedAt', { withTimezone: true }).defaultNow().notNull(),
    endedAt: timestamp('endedAt', { withTimezone: true }),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    conversationIdIndex: index('conversation_assignments_conversation_id_idx').on(
      table.conversationId
    ),
    membershipIdIndex: index('conversation_assignments_membership_id_idx').on(table.membershipId)
  })
);

export const messages = pgTable(
  'messages',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    conversationId: uuid('conversationId')
      .notNull()
      .references(() => conversations.id),
    contactChannelId: uuid('contactChannelId')
      .notNull()
      .references(() => contactChannels.id),
    direction: messageDirectionEnum('direction').notNull(),
    messageType: messageTypeEnum('messageType').notNull(),
    senderMembershipId: uuid('senderMembershipId').references(() => memberships.id),
    externalMessageId: varchar('externalMessageId', { length: 255 }),
    replyToMessageId: uuid('replyToMessageId').references((): AnyPgColumn => messages.id),
    bodyText: text('bodyText'),
    mediaUrl: text('mediaUrl'),
    mimeType: varchar('mimeType', { length: 255 }),
    fileName: varchar('fileName', { length: 255 }),
    templateName: varchar('templateName', { length: 255 }),
    templateLanguage: varchar('templateLanguage', { length: 20 }),
    templatePayload: jsonb('templatePayload'),
    deliveryStatus: messageDeliveryStatusEnum('deliveryStatus').default('queued').notNull(),
    errorCode: varchar('errorCode', { length: 100 }),
    errorMessage: text('errorMessage'),
    metadata: jsonb('metadata'),
    sentAt: timestamp('sentAt', { withTimezone: true }),
    receivedAt: timestamp('receivedAt', { withTimezone: true }),
    deliveredAt: timestamp('deliveredAt', { withTimezone: true }),
    readAt: timestamp('readAt', { withTimezone: true }),
    failedAt: timestamp('failedAt', { withTimezone: true }),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    conversationCreatedAtIndex: index('messages_conversation_created_at_idx').on(
      table.conversationId,
      table.createdAt
    ),
    externalMessageUnique: uniqueIndex('messages_external_message_id_unique').on(
      table.externalMessageId
    )
  })
);

export const integrationInboundSources = pgTable(
  'integration_inbound_sources',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    name: varchar('name', { length: 255 }).notNull(),
    sourceType: inboundSourceTypeEnum('sourceType').notNull(),
    provider: varchar('provider', { length: 255 }),
    whatsappAccountId: uuid('whatsappAccountId').references(() => whatsappAccounts.id),
    isActive: integer('isActive').default(1).notNull(),
    config: jsonb('config'),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp('updatedAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    sourceTypeIndex: index('integration_inbound_sources_source_type_idx').on(table.sourceType),
    whatsappAccountIdIndex: index('integration_inbound_sources_whatsapp_account_id_idx').on(
      table.whatsappAccountId
    )
  })
);

export const webhookEventsIn = pgTable(
  'webhook_events_in',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    inboundSourceId: uuid('inboundSourceId')
      .notNull()
      .references(() => integrationInboundSources.id),
    providerEventId: varchar('providerEventId', { length: 255 }),
    eventType: varchar('eventType', { length: 255 }).notNull(),
    dedupeKey: varchar('dedupeKey', { length: 255 }),
    status: webhookEventStatusEnum('status').default('received').notNull(),
    payload: jsonb('payload').notNull(),
    errorMessage: text('errorMessage'),
    receivedAt: timestamp('receivedAt', { withTimezone: true }).defaultNow().notNull(),
    processedAt: timestamp('processedAt', { withTimezone: true }),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    inboundSourceIdIndex: index('webhook_events_in_inbound_source_id_idx').on(table.inboundSourceId),
    statusIndex: index('webhook_events_in_status_idx').on(table.status),
    providerEventIdIndex: index('webhook_events_in_provider_event_id_idx').on(
      table.providerEventId
    ),
    dedupeKeyIndex: index('webhook_events_in_dedupe_key_idx').on(table.dedupeKey)
  })
);

export const webhookDeliveries = pgTable(
  'webhook_deliveries',
  {
    id: uuid('id').defaultRandom().primaryKey(),
    eventType: varchar('eventType', { length: 255 }).notNull(),
    aggregateType: varchar('aggregateType', { length: 100 }),
    aggregateId: uuid('aggregateId'),
    targetUrl: text('targetUrl').notNull(),
    httpMethod: httpMethodEnum('httpMethod').default('POST').notNull(),
    requestPayload: jsonb('requestPayload').notNull(),
    requestHeaders: jsonb('requestHeaders'),
    status: webhookDeliveryStatusEnum('status').default('pending').notNull(),
    responseStatusCode: integer('responseStatusCode'),
    responseBody: text('responseBody'),
    attemptCount: integer('attemptCount').default(0).notNull(),
    lastAttemptAt: timestamp('lastAttemptAt', { withTimezone: true }),
    nextRetryAt: timestamp('nextRetryAt', { withTimezone: true }),
    deliveredAt: timestamp('deliveredAt', { withTimezone: true }),
    failedAt: timestamp('failedAt', { withTimezone: true }),
    createdAt: timestamp('createdAt', { withTimezone: true }).defaultNow().notNull()
  },
  (table) => ({
    statusIndex: index('webhook_deliveries_status_idx').on(table.status),
    aggregateIndex: index('webhook_deliveries_aggregate_idx').on(table.aggregateType, table.aggregateId)
  })
);
