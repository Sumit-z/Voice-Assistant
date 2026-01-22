export async function handleSearch(text) {
  let query = text
    .toLowerCase()
    .replace("who is", "")
    .replace("what is", "")
    .replace("tell me about", "")
    .trim();

  try {
    const response = await fetch(
      `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(query)}`
    );

    const data = await response.json();

    if (data.type === "disambiguation") {
      return `That name is ambiguous. Could you please be more specific? For example, Elon Musk.`;
    }

    if (data.extract) {
      return (
        data.extract
          .split(". ")
          .slice(0, 2)
          .join(". ") + "."
      );
    }

    return "I couldn't find reliable information on that.";
  } catch {
    return "There was an error while searching.";
  }
}
