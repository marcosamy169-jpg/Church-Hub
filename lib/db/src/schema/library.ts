import { pgTable, serial, text, integer, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const libraryTable = pgTable("library", {
  id: serial("id").primaryKey(),
  type: text("type").notNull(), // 'book' | 'presentation'
  title: text("title").notNull(),
  author: text("author"),
  description: text("description"),
  fileUrl: text("file_url").notNull(),
  coverImageUrl: text("cover_image_url"),
  category: text("category"),
  language: text("language").default("en"),
  pageCount: integer("page_count"),
  tags: text("tags").array(),
  downloadCount: integer("download_count").default(0),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export const insertLibrarySchema = createInsertSchema(libraryTable).omit({ id: true, createdAt: true, updatedAt: true });
export type InsertLibrary = z.infer<typeof insertLibrarySchema>;
export type LibraryItem = typeof libraryTable.$inferSelect;
