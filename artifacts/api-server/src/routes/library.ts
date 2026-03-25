import { Router, type IRouter } from "express";
import { db, libraryTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router: IRouter = Router();

router.get("/library", async (req, res) => {
  try {
    const { type, category } = req.query as { type?: string; category?: string };

    const conditions = [];
    if (type && type !== "all") conditions.push(eq(libraryTable.type, type));
    if (category) conditions.push(eq(libraryTable.category, category));

    const items = conditions.length > 0
      ? await db.select().from(libraryTable).where(and(...conditions))
      : await db.select().from(libraryTable);

    res.json(items);
  } catch (err) {
    req.log.error({ err }, "Error fetching library");
    res.status(500).json({ error: "internal_error", message: "Failed to fetch library" });
  }
});

router.post("/library", async (req, res) => {
  try {
    const { type, title, author, description, fileUrl, coverImageUrl, category, language, pageCount, tags } = req.body;
    if (!type || !title || !fileUrl) {
      return res.status(400).json({ error: "validation_error", message: "type, title, and fileUrl are required" });
    }

    const [item] = await db
      .insert(libraryTable)
      .values({
        type, title, author, description, fileUrl, coverImageUrl,
        category, language, pageCount, tags, updatedAt: new Date(),
      })
      .returning();
    res.status(201).json(item);
  } catch (err) {
    req.log.error({ err }, "Error creating library item");
    res.status(500).json({ error: "internal_error", message: "Failed to create library item" });
  }
});

router.get("/library/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [item] = await db.select().from(libraryTable).where(eq(libraryTable.id, id));
    if (!item) return res.status(404).json({ error: "not_found", message: "Library item not found" });

    await db.update(libraryTable)
      .set({ downloadCount: (item.downloadCount || 0) + 1 })
      .where(eq(libraryTable.id, id));

    res.json(item);
  } catch (err) {
    req.log.error({ err }, "Error fetching library item");
    res.status(500).json({ error: "internal_error", message: "Failed to fetch library item" });
  }
});

router.put("/library/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { title, author, description, fileUrl, coverImageUrl, category, language, pageCount, tags } = req.body;
    const [updated] = await db
      .update(libraryTable)
      .set({ title, author, description, fileUrl, coverImageUrl, category, language, pageCount, tags, updatedAt: new Date() })
      .where(eq(libraryTable.id, id))
      .returning();
    if (!updated) return res.status(404).json({ error: "not_found", message: "Library item not found" });
    res.json(updated);
  } catch (err) {
    req.log.error({ err }, "Error updating library item");
    res.status(500).json({ error: "internal_error", message: "Failed to update library item" });
  }
});

router.delete("/library/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(libraryTable).where(eq(libraryTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Error deleting library item");
    res.status(500).json({ error: "internal_error", message: "Failed to delete library item" });
  }
});

export default router;
