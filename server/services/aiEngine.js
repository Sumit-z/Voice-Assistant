export async function aiFallback(userText, session) {
  if (!process.env.GROQ_API_KEY) {
    return "Advanced reasoning is currently unavailable.";
  }

  const context = session.history
    .slice(-6)
    .map(h => `User: ${h.text}`)
    .join("\n");

  const prompt = `
You are VoicePilot, a calm, concise vehicle voice assistant.

Rules:
- Be brief and clear
- No emojis
- No markdown
- Do not hallucinate facts
- If unsure, say so

Conversation context:
${context}

User question:
${userText}

Answer:
`;

  try {
    const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${process.env.GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.1-8b-instant",
        messages: [
          { role: "system", content: "You are a vehicle voice assistant." },
          { role: "user", content: prompt },
        ],
        temperature: 0.4,
        max_tokens: 200,
      }),
    });

    if (!res.ok) {
      const errText = await res.text();
      console.error("Groq raw error:", errText);
      throw new Error("Groq API failed");
    }

    const data = await res.json();
    return data.choices[0].message.content.trim();

  } catch (err) {
    console.error("Groq error:", err.message);
    return "I had trouble thinking about that.";
  }
}
