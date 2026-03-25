import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const synaxariumTable = pgTable("synaxarium", {
  id: serial("id").primaryKey(),
  copticMonth: integer("coptic_month").notNull(),
  copticDay: integer("coptic_day").notNull(),
  copticMonthName: text("coptic_month_name"),
  title: text("title").notNull(),
  saint: text("saint").notNull(),
  content: text("content").notNull(),
  imageUrl: text("image_url"),
  language: text("language").default("en"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

export const insertSynaxariumSchema = createInsertSchema(synaxariumTable).omit({ id: true, createdAt: true });
export type InsertSynaxarium = z.infer<typeof insertSynaxariumSchema>;
export type SynaxariumEntry = typeof synaxariumTable.$inferSelect;
