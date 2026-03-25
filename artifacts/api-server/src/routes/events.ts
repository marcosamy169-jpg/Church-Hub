import { Router, type IRouter } from "express";
import { db, eventsTable } from "@workspace/db";
import { eq, gte } from "drizzle-orm";

const router: IRouter = Router();

router.get("/events", async (req, res) => {
  try {
    const { upcoming } = req.query as { upcoming?: string };

    const items = upcoming === "true"
      ? await db.select().from(eventsTable).where(gte(eventsTable.startDate, new Date()))
      : await db.select().from(eventsTable);

    res.json(items);
  } catch (err) {
    req.log.error({ err }, "Error fetching events");
    res.status(500).json({ error: "internal_error", message: "Failed to fetch events" });
  }
});

router.post("/events", async (req, res) => {
  try {
    const { title, description, startDate, endDate, location, category, imageUrl, isRecurring } = req.body;
    if (!title || !startDate) {
      return res.status(400).json({ error: "validation_error", message: "title and startDate are required" });
    }

    const [item] = await db
      .insert(eventsTable)
      .values({
        title, description,
        startDate: new Date(startDate),
        endDate: endDate ? new Date(endDate) : undefined,
        location, category, imageUrl, isRecurring,
      })
      .returning();
    res.status(201).json(item);
  } catch (err) {
    req.log.error({ err }, "Error creating event");
    res.status(500).json({ error: "internal_error", message: "Failed to create event" });
  }
});

router.put("/events/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const { title, description, startDate, endDate, location, category, imageUrl, isRecurring } = req.body;
    const [updated] = await db
      .update(eventsTable)
      .set({
        title, description,
        startDate: startDate ? new Date(startDate) : undefined,
        endDate: endDate ? new Date(endDate) : undefined,
        location, category, imageUrl, isRecurring,
      })
      .where(eq(eventsTable.id, id))
      .returning();
    if (!updated) return res.status(404).json({ error: "not_found", message: "Event not found" });
    res.json(updated);
  } catch (err) {
    req.log.error({ err }, "Error updating event");
    res.status(500).json({ error: "internal_error", message: "Failed to update event" });
  }
});

router.delete("/events/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    await db.delete(eventsTable).where(eq(eventsTable.id, id));
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Error deleting event");
    res.status(500).json({ error: "internal_error", message: "Failed to delete event" });
  }
});

export default router;
