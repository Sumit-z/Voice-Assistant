import Reminder from "../models/reminder.js";

export async function createReminder(sessionId, text) {
  const lower = text.toLowerCase();
  let triggerAt = null;

  /* ===================== SECONDS ===================== */
  const secMatch = lower.match(/after\s+(\d+)\s*(sec|second|seconds)/);
  if (secMatch) {
    const secs = parseInt(secMatch[1], 10);
    triggerAt = new Date(Date.now() + secs * 1000);
  }

  /* ===================== MINUTES ===================== */
  const afterMinMatch = lower.match(/after\s+(\d+)\s*(min|minute|minutes)/);
  const inMinMatch = lower.match(/in\s+(\d+)\s*(min|minute|minutes)/);

  if (!triggerAt && afterMinMatch) {
    const mins = parseInt(afterMinMatch[1], 10);
    triggerAt = new Date(Date.now() + mins * 60 * 1000);
  }

  if (!triggerAt && inMinMatch) {
    const mins = parseInt(inMinMatch[1], 10);
    triggerAt = new Date(Date.now() + mins * 60 * 1000);
  }

  /* ===================== AT TIME ===================== */
  const atMatch = lower.match(/at\s+(\d{1,2})\s*(am|pm)/);
  if (!triggerAt && atMatch) {
    let hour = parseInt(atMatch[1], 10);
    const meridian = atMatch[2];

    if (meridian === "pm" && hour !== 12) hour += 12;
    if (meridian === "am" && hour === 12) hour = 0;

    const date = new Date();
    date.setHours(hour, 0, 0, 0);

    if (date < new Date()) {
      date.setDate(date.getDate() + 1);
    }

    triggerAt = date;
  }

  /* ===================== VALIDATION ===================== */
  if (!triggerAt) return null;

  // Block past reminders
  if (triggerAt.getTime() <= Date.now()) {
    return { error: "PAST_TIME" };
  }

  /* ===================== CLEAN REMINDER TEXT ===================== */
  const cleanedText =
    text
      .replace(/remind me/i, "")
      .replace(/after\s+.*|in\s+.*|at\s+.*/i, "")
      .trim() || "You have a reminder";

  /* ===================== SAVE ===================== */
  return Reminder.create({
    sessionId,
    text: cleanedText,
    triggerAt,
    done: false
  });
}
