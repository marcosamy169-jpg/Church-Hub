import { Router, type IRouter } from "express";
import { db, livestreamTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

router.get("/livestream", async (req, res) => {
  try {
    const [row] = await db.select().from(livestreamTable).limit(1);
    if (!row) {
      const [created] = await db
        .insert(livestreamTable)
        .values({
          isLive: false,
          title: "Sunday Divine Liturgy",
          updatedAt: new Date(),
        })
        .returning();
      return res.json(created);
    }
    res.json(row);
  } catch (err) {
    req.log.error({ err }, "Error fetching livestream");
    res.status(500).json({ error: "internal_error", message: "Failed to fetch livestream" });
  }
});

router.put("/livestream", async (req, res) => {
  try {
    const { isLive, title, youtubeUrl, description, thumbnailUrl, viewerCount } = req.body;
    const [existing] = await db.select().from(livestreamTable).limit(1);

    if (!existing) {
      const [created] = await db
        .insert(livestreamTable)
        .values({
          isLive: isLive ?? false,
          title: title ?? "Sunday Divine Liturgy",
          youtubeUrl,
          description,
          thumbnailUrl,
          viewerCount,
          startedAt: isLive ? new Date() : undefined,
          updatedAt: new Date(),
        })
        .returning();
      return res.json(created);
    }

    const [updated] = await db
      .update(livestreamTable)
      .set({
        isLive: isLive ?? existing.isLive,
        title: title ?? existing.title,
        youtubeUrl: youtubeUrl ?? existing.youtubeUrl,
        description: description ?? existing.description,
        thumbnailUrl: thumbnailUrl ?? existing.thumbnailUrl,
        viewerCount: viewerCount ?? existing.viewerCount,
        startedAt: isLive && !existing.isLive ? new Date() : existing.startedAt,
        updatedAt: new Date(),
      })
      .where(eq(livestreamTable.id, existing.id))
      .returning();
    res.json(updated);
  } catch (err) {
    req.log.error({ err }, "Error updating livestream");
    res.status(500).json({ error: "internal_error", message: "Failed to update livestream" });
  }
});

export default router;
