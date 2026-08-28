import { jsonb, pgTable, text, timestamp, uuid } from 'drizzle-orm/pg-core'

export const weddingRsvps = pgTable('wedding_rsvps', {
  id: uuid('id').defaultRandom().primaryKey(),
  guestId: uuid('guest_id').notNull(),
  householdId: uuid('household_id').notNull(),
  responses: jsonb('responses').notNull(),
  dietaryRestrictions: text('dietary_restrictions'),
  songRequest: text('song_request'),
  submittedAt: timestamp('submitted_at', { withTimezone: true }).defaultNow().notNull(),
})
