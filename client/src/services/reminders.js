import { getSessionId } from "../utils/session";

export async function fetchReminders() {
  const sessionId = getSessionId();

  const res = await fetch(
    `http://localhost:5000/api/reminders/pending?sessionId=${sessionId}`
  );

  if (!res.ok) return [];

  return res.json();
}

export async function markReminderDone(id) {
  await fetch("http://localhost:5000/api/reminders/done", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id })
  });
}
