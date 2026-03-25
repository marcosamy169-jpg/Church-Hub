import { Router, type IRouter } from "express";
import { db, readingsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router: IRouter = Router();

router.get("/readings", async (req, res) => {
  try {
    const { date } = req.query as { date?: string };
    const targetDate = date || new Date().toISOString().split("T")[0];

    const items = await db
      .select()
      .from(readingsTable)
      .where(eq(readingsTable.date, targetDate))
      .orderBy(readingsTable.order);

    res.json(items);
  } catch (err) {
    req.log.error({ err }, "Error fetching readings");
    res.status(500).json({ error: "internal_error", message: "Failed to fetch readings" });
  }
});

router.post("/readings", async (req, res) => {
  try {
    const { date, title, reference, text, type, language, order } = req.body;
    if (!date || !title || !reference || !text || !type) {
      return res.status(400).json({ error: "validation_error", message: "date, title, reference, text, and type are required" });
    }

    const [item] = await db
      .insert(readingsTable)
      .values({ date, title, reference, text, type, language, order })
      .returning();
    res.status(201).json(item);
  } catch (err) {
    req.log.error({ err }, "Error creating reading");
    res.status(500).json({ error: "internal_error", message: "Failed to create reading" });
  }
});

router.put("/readings/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { date, title, reference, text, type, language, order } = req.body;
    const [updated] = await db
      .update(readingsTable)
      .set({ date, title, reference, text, type, language, order })
      .where(eq(readingsTable.id, id))
      .returning();
    if (!updated) return res.status(404).json({ error: "not_found", message: "Reading not found" });
    res.json(updated);
  } catch (err) {
    req.log.error({ err }, "Error updating reading");
    res.status(500).json({ error: "internal_error", message: "Failed to update reading" });
  }
});

router.delete("/readings/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(readingsTable).where(eq(readingsTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Error deleting reading");
    res.status(500).json({ error: "internal_error", message: "Failed to delete reading" });
  }
});

export default router;
