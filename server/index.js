import express from "express";
import cors from "cors";
import assistantRoute from "./routes/assistant.js";
import reminderRoutes from "./routes/reminder.js";
import { connectDB } from "./db.js";
import { startReminderJob } from "./jobs/reminderJob.js";
import "dotenv/config";

const app = express();

/* 🔥 FIX CORS PROPERLY */
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "https://voice-assistant-xi-nine.vercel.app",
    ],
    credentials: true,
  })
);


app.use(express.json());

connectDB();
startReminderJob();

/* ROUTES */
app.use("/api/assistant", assistantRoute);
app.use("/api/reminders", reminderRoutes);

/* TEST */
app.get("/", (req, res) => {
  res.send("VoicePilot Backend Running");
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
