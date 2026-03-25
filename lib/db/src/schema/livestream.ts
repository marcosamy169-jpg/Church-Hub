import { pgTable, serial, text, boolean, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const livestreamTable = pgTable("livestream", {
  id: serial("id").primaryKey(),
  isLive: boolean("is_live").notNull().default(false),
  title: text("title").notNull().default("Sunday Divine Liturgy"),
  youtubeUrl: text("youtube_url"),
  description: text("description"),
  thumbnailUrl: text("thumbnail_url"),
  viewerCount: integer("viewer_count").default(0),
  startedAt: timestamp("started_at"),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertLivestreamSchema = createInsertSchema(livestreamTable).omit({ id: true });
export type InsertLivestream = z.infer<typeof insertLivestreamSchema>;
export type Livestream = typeof livestreamTable.$inferSelect;
