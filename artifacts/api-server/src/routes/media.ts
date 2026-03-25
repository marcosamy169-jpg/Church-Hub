import { Router, type IRouter } from "express";
import { db, mediaTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router: IRouter = Router();

router.get("/media", async (req, res) => {
  try {
    const { type, category } = req.query as { type?: string; category?: string };

    let query = db.select().from(mediaTable);
    const conditions = [];

    if (type && type !== "all") {
      conditions.push(eq(mediaTable.type, type));
    }
    if (category) {
      conditions.push(eq(mediaTable.category, category));
    }

    const items = conditions.length > 0
      ? await db.select().from(mediaTable).where(and(...conditions))
      : await db.select().from(mediaTable);

    res.json(items);
  } catch (err) {
    req.log.error({ err }, "Error fetching media");
    res.status(500).json({ error: "internal_error", message: "Failed to fetch media" });
  }
});

router.post("/media", async (req, res) => {
  try {
    const { type, title, description, url, thumbnailUrl, category, duration, tags } = req.body;
    if (!type || !title || !url) {
      return res.status(400).json({ error: "validation_error", message: "type, title, and url are required" });
    }

    const [item] = await db
      .insert(mediaTable)
      .values({
        type,
        title,
        description,
        url,
        thumbnailUrl,
        category,
        duration,
        tags,
        updatedAt: new Date(),
      })
      .returning();
    res.status(201).json(item);
  } catch (err) {
    req.log.error({ err }, "Error creating media");
    res.status(500).json({ error: "internal_error", message: "Failed to create media" });
  }
});

router.get("/media/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [item] = await db.select().from(mediaTable).where(eq(mediaTable.id, id));
    if (!item) return res.status(404).json({ error: "not_found", message: "Media not found" });
    res.json(item);
  } catch (err) {
    req.log.error({ err }, "Error fetching media item");
    res.status(500).json({ error: "internal_error", message: "Failed to fetch media item" });
  }
});

router.put("/media/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { title, description, url, thumbnailUrl, category, duration, tags } = req.body;
    const [updated] = await db
      .update(mediaTable)
      .set({ title, description, url, thumbnailUrl, category, duration, tags, updatedAt: new Date() })
      .where(eq(mediaTable.id, id))
      .returning();
    if (!updated) return res.status(404).json({ error: "not_found", message: "Media not found" });
    res.json(updated);
  } catch (err) {
    req.log.error({ err }, "Error updating media");
    res.status(500).json({ error: "internal_error", message: "Failed to update media" });
  }
});

router.delete("/media/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(mediaTable).where(eq(mediaTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Error deleting media");
    res.status(500).json({ error: "internal_error", message: "Failed to delete media" });
  }
});

export default router;
