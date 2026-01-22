import express from "express";
import { detectIntent } from "../services/intentDetector.js";
import { handleChat } from "../services/chatEngine.js";
import { handleSearch } from "../services/searchEngine.js";
import { handleTask } from "../services/taskEngine.js";
import { createReminder } from "../services/reminderService.js";
import { aiFallback } from "../services/aiEngine.js";
import { getSession, saveSession } from "../services/sessionService.js";
import { extractEntity } from "../services/entityExtractor.js";
import { handleCommand } from "../services/commandEngine.js";


const router = express.Router();

router.post("/", async (req, res) => {
  const { text, sessionId } = req.body;

  if (!text || !sessionId) {
    return res.status(400).json({ reply: "Missing text or sessionId" });
  }

  const session = await getSession(sessionId);

  // 🧠 Detect intent
  const detected = detectIntent(text);
  const intent = detected.intent;
  const confidence = detected.confidence ?? 0;
  const { entity } = extractEntity(text);

  let finalIntent = intent;
  let reply = "";

  const hasPronoun = /\b(he|his|him|she|her|they|their|it|that)\b/i.test(text);
  const isReminderText = /\b(remind me|set a reminder|reminder)\b/i.test(text);

  try {
    if (intent === "COMMAND" && confidence >= 0.8 && !entity) {
      reply = handleCommand(text);
      finalIntent = "COMMAND";
    } else if (isReminderText) {

    /* ================= REMINDER ================= */
      const reminder = await createReminder(sessionId, text);

      if (reminder?.error === "PAST_TIME") {
        reply = "I can’t set reminders in the past.";
        finalIntent = "REMINDER";
      } else if (reminder) {
        reply = "Okay. I’ll remind you.";
        finalIntent = "REMINDER";
      } else {
        reply = "When should I remind you?";
        finalIntent = "REMINDER";
      }
    } else if (intent === "TASK" && confidence >= 0.75) {

    /* ================= TASK ================= */
      reply = handleTask(text);
      finalIntent = "TASK";
    } else if (intent === "TASK") {
      reply = await aiFallback(text, session);
      finalIntent = "AI";
    } else if (intent === "SEARCH") {

    /* ================= SEARCH ================= */
      if (hasPronoun && session.lastEntity) {
        reply = await aiFallback(
          `The user is referring to ${session.lastEntity}. ${text}`,
          session,
        );
      } else {
        reply = await handleSearch(text);
      }

      const { entity, confidence: eConf } = extractEntity(text);

      if (entity && eConf >= 0.7) {
        session.lastEntity = entity.toLowerCase();
      } else {
        const aiEntity = await aiFallback(
          `Extract the main entity from this query. Respond with only the entity name.\nQuery: "${text}"`,
          session,
        );

        if (aiEntity && aiEntity.length < 60) {
          session.lastEntity = aiEntity.trim().toLowerCase();
        }
      }

      finalIntent = "SEARCH";
    } else if (intent === "CHAT") {

    /* ================= CHAT ================= */
      reply = await handleChat(text);

      if (!reply || reply.toLowerCase().includes("tell me more")) {
        reply = await aiFallback(text, session);
        finalIntent = "AI";
      } else {
        finalIntent = "CHAT";
      }
    } else {

    /* ================= DEFAULT ================= */
      reply = await aiFallback(text, session);
      finalIntent = "AI";
    }
  } catch (err) {
    console.error("Assistant error:", err);
    reply = "Sorry, something went wrong.";
    finalIntent = "ERROR";
  }

  // 🧾 Save session
  session.lastIntent = finalIntent;
  session.history.push({ text, intent: finalIntent });

  if (session.history.length > 12) {
    session.history.shift();
  }

  await saveSession(session);

  res.json({ reply, intent: finalIntent });
});

export default router;
