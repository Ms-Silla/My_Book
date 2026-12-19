export async function handler(event) {
  try {
    const { text, from, to } = JSON.parse(event.body);
    const res = await fetch("https://libretranslate.com/translate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ q: text, source: from, target: to, format: "text" })
    });
    const data = await res.json();
    return { statusCode: 200, body: JSON.stringify({ translated: data.translatedText || "" }) };
  } catch (e) {
    return { statusCode: 500, body: JSON.stringify({ error: "translation failed" }) };
  }
}
