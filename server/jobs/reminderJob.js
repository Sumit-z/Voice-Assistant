import cron from "node-cron";
import Reminder from "../models/reminder.js";

export function startReminderJob() {
  cron.schedule("* * * * *", async () => {
    try {
      const now = new Date();
      console.log("⏰ Cron tick:", now.toLocaleTimeString());

      const reminders = await Reminder.find({
        triggerAt: { $lte: now },
        done: false
      });

      if (!reminders.length) return;

      for (const r of reminders) {
        console.log("🔔 REMINDER READY:", r.text);

        r.done = true;
        await r.save();
      }
    } catch (err) {
      console.error("❌ Reminder cron error:", err);
    }
  });

  console.log("⏰ Reminder cron started");
}
