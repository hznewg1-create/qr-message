import { pgTable, text, serial, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// === TABLE DEFINITIONS ===
export const messages = pgTable("messages", {
  id: serial("id").primaryKey(),
  publicId: text("public_id").notNull().unique(), // NanoID or UUID for URL
  type: text("type").notNull(), // 'birthday', 'love', 'crush', 'appreciation'
  recipientName: text("recipient_name").notNull(),
  content: text("content"),
  createdAt: timestamp("created_at").defaultNow(),
});

// === BASE SCHEMAS ===
export const insertMessageSchema = createInsertSchema(messages).omit({
  id: true,
  createdAt: true,
  publicId: true, // Generated server-side
});

// === EXPLICIT API CONTRACT TYPES ===
export type Message = typeof messages.$inferSelect;
export type InsertMessage = z.infer<typeof insertMessageSchema>;

export type CreateMessageRequest = InsertMessage;
export type MessageResponse = Message;

// Define valid message types for frontend validation
export const MESSAGE_TYPES = ["birthday", "love", "crush", "appreciation"] as const;
export type MessageType = (typeof MESSAGE_TYPES)[number];
