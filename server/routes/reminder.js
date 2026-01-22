import express from "express";
import Reminder from "../models/reminder.js";

const router = express.Router();

/* Get pending reminders */
router.get("/pending", async (req, res) => {
  const { sessionId } = req.query;

  if (!sessionId) {
    return res.status(400).json({ error: "Missing sessionId" });
  }

  const now = new Date();

  const reminders = await Reminder.find({
    sessionId,
    triggerAt: { $lte: now },
    done: false
  });

  res.json(reminders);
});

/* Mark reminder as done */
router.post("/done", async (req, res) => {
  const { id } = req.body;

  await Reminder.findByIdAndUpdate(id, { done: true });

  res.json({ success: true });
});

export default router;
