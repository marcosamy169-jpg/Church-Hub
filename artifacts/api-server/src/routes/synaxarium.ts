import { Router, type IRouter } from "express";
import { db, synaxariumTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router: IRouter = Router();

router.get("/synaxarium", async (req, res) => {
  try {
    const { month, day } = req.query as { month?: string; day?: string };

    const conditions = [];
    if (month) conditions.push(eq(synaxariumTable.copticMonth, parseInt(month)));
    if (day) conditions.push(eq(synaxariumTable.copticDay, parseInt(day)));

    const items = conditions.length > 0
      ? await db.select().from(synaxariumTable).where(and(...conditions))
      : await db.select().from(synaxariumTable);

    res.json(items);
  } catch (err) {
    req.log.error({ err }, "Error fetching synaxarium");
    res.status(500).json({ error: "internal_error", message: "Failed to fetch synaxarium" });
  }
});

router.post("/synaxarium", async (req, res) => {
  try {
    const { copticMonth, copticDay, copticMonthName, title, saint, content, imageUrl, language } = req.body;
    if (!copticMonth || !copticDay || !title || !saint || !content) {
      return res.status(400).json({ error: "validation_error", message: "copticMonth, copticDay, title, saint, and content are required" });
    }

    const [item] = await db
      .insert(synaxariumTable)
      .values({ copticMonth, copticDay, copticMonthName, title, saint, content, imageUrl, language })
      .returning();
    res.status(201).json(item);
  } catch (err) {
    req.log.error({ err }, "Error creating synaxarium entry");
    res.status(500).json({ error: "internal_error", message: "Failed to create synaxarium entry" });
  }
});

router.get("/synaxarium/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const [item] = await db.select().from(synaxariumTable).where(eq(synaxariumTable.id, id));
    if (!item) return res.status(404).json({ error: "not_found", message: "Synaxarium entry not found" });
    res.json(item);
  } catch (err) {
    req.log.error({ err }, "Error fetching synaxarium entry");
    res.status(500).json({ error: "internal_error", message: "Failed to fetch synaxarium entry" });
  }
});

router.put("/synaxarium/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { copticMonth, copticDay, copticMonthName, title, saint, content, imageUrl, language } = req.body;
    const [updated] = await db
      .update(synaxariumTable)
      .set({ copticMonth, copticDay, copticMonthName, title, saint, content, imageUrl, language })
      .where(eq(synaxariumTable.id, id))
      .returning();
    if (!updated) return res.status(404).json({ error: "not_found", message: "Synaxarium entry not found" });
    res.json(updated);
  } catch (err) {
    req.log.error({ err }, "Error updating synaxarium entry");
    res.status(500).json({ error: "internal_error", message: "Failed to update synaxarium entry" });
  }
});

router.delete("/synaxarium/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(synaxariumTable).where(eq(synaxariumTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Error deleting synaxarium entry");
    res.status(500).json({ error: "internal_error", message: "Failed to delete synaxarium entry" });
  }
});

export default router;
