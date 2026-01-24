import { getSessionId } from "../utils/session";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

export async function fetchReminders() {
  const sessionId = getSessionId();

  const res = await fetch(
    `${API_BASE}/api/reminders/pending?sessionId=${sessionId}`
  );

  if (!res.ok) return [];

  return res.json();
}

export async function markReminderDone(id) {
  await fetch(`${API_BASE}/api/reminders/done`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ id })
  });
}
