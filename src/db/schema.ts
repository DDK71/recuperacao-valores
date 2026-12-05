import { integer, pgTable, serial, text, timestamp } from "drizzle-orm/pg-core";

/**
 * Leads capturados pelo funil "Recuperação de Valores Esquecidos".
 * Todas as escritas usam Drizzle ORM (queries parametrizadas), o que
 * elimina o risco de SQL Injection por interpolação de string.
 *
 * Não há integração com API externa: o valor da análise é calculado no
 * servidor (src/lib/format.ts) e apenas registrado para acompanhamento.
 */
export const leads = pgTable("leads", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  cpf: text("cpf").notNull(),
  email: text("email").notNull(),
  phone: text("phone").notNull(),
  birthDate: text("birth_date").notNull(),
  protocol: text("protocol").notNull(),
  status: text("status").notNull().default("pending"),
  amount: text("amount"),
  source: text("source"),
  ip: text("ip"),
  userAgent: text("user_agent"),
  createdAt: timestamp("created_at", { withTimezone: true })
    .notNull()
    .defaultNow(),
  resolvedAt: timestamp("resolved_at", { withTimezone: true }),
});

export type Lead = typeof leads.$inferSelect;
export type NewLead = typeof leads.$inferInsert;

/** Contagem simples por chave (best-effort, em memória). */
export const rateBuckets = pgTable("rate_buckets", {
  id: serial("id").primaryKey(),
  key: text("key").notNull(),
  windowStart: timestamp("window_start", { withTimezone: true })
    .notNull()
    .defaultNow(),
  count: integer("count").notNull().default(0),
});
