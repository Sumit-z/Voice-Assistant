export async function handleChat(text) {
  const t = text.toLowerCase();

  if (t.includes("how are you")) {
    return "I’m doing great. How can I help you today?";
  }

  if (t.includes("joke")) {
    return "Why did the developer go broke? Because he used up all his cache.";
  }

  if (t.includes("hello") || t.includes("hi")) {
    return "Hello! I’m listening.";
  }

  return "Alright. Tell me more.";
}
