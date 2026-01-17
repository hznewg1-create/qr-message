import { db } from "./db";
import { messages, type InsertMessage, type Message } from "@shared/schema";
import { eq } from "drizzle-orm";
import { nanoid } from "nanoid";

export interface IStorage {
  createMessage(message: InsertMessage): Promise<Message>;
  getMessageByPublicId(publicId: string): Promise<Message | undefined>;
}

export class DatabaseStorage implements IStorage {
  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const publicId = nanoid(10); // Generate a short, URL-friendly ID
    const [message] = await db
      .insert(messages)
      .values({ ...insertMessage, publicId })
      .returning();
    return message;
  }

  async getMessageByPublicId(publicId: string): Promise<Message | undefined> {
    const [message] = await db
      .select()
      .from(messages)
      .where(eq(messages.publicId, publicId));
    return message;
  }
}

export const storage = new DatabaseStorage();
