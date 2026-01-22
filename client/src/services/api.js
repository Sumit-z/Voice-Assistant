import { getSessionId } from "../utils/session";

export async function sendToAssistant(text) {
    const sessionId = getSessionId();

  const res = await fetch("http://localhost:5000/api/assistant", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ text , sessionId })
  });

  if (!res.ok) {
    throw new Error("Assistant API failed");
  }

  return res.json();
}
