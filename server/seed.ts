import { storage } from "./storage";

async function seed() {
  const existingMessage = await storage.getMessageByPublicId("example123");
  if (!existingMessage) {
    console.log("Seeding database...");
    await storage.createMessage({
      type: "birthday",
      recipientName: "Bestie",
      content: "Happy Birthday! Have a blast!",
    });
    console.log("Seeding complete.");
  } else {
    console.log("Database already seeded.");
  }
}

seed().catch(console.error);
