import { getSessionId } from "../utils/session";

const API_BASE = import.meta.env.VITE_API_BASE_URL;

export async function sendToAssistant(text) {
  const sessionId = getSessionId();

  const res = await fetch(`${API_BASE}/api/assistant`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ text, sessionId })
  });

  if (!res.ok) {
    throw new Error("Assistant API failed");
  }

  return res.json();
}
