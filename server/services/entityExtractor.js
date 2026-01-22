export function extractEntity(text) {
  const patterns = [
    { regex: /who is ([a-zA-Z\s]+)/i, confidence: 0.9 },
    { regex: /tell me about ([a-zA-Z\s]+)/i, confidence: 0.85 },
    { regex: /what is ([a-zA-Z\s]+)/i, confidence: 0.6 }
  ];

  for (const p of patterns) {
    const match = text.match(p.regex);
    if (match) {
      return {
        entity: match[1].trim(),
        confidence: p.confidence
      };
    }
  }

  return { entity: null, confidence: 0 };
}