export function detectIntent(text) {
  const t = text.toLowerCase();

  if (t.includes("time") || t.includes("date")) {
    return { intent: "COMMAND", confidence: 0.95 };
  }

  if (t.includes("remind") || t.includes("remember")) {
    return { intent: "TASK", confidence: 0.9 };
  }

  return { intent: "CHAT", confidence: 0.4 };
}