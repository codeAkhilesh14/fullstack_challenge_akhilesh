import { callOpenRouter } from "./openRouterService.js";

const safeJsonParse = (content) => {
  try {
    const clean = content.replace(/^```json/i, "").replace(/```$/i, "").trim();
    return JSON.parse(clean);
  } catch {
    return {};
  }
};

const normalizeAiPayload = (payload) => ({
  summary: String(payload.summary || "").trim(),
  action_items: Array.isArray(payload.action_items)
    ? payload.action_items.map((item) => String(item).trim()).filter(Boolean)
    : [],
  suggested_title: String(payload.suggested_title || "").trim()
});

export const analyzeNote = async (note) => {
  const content = await callOpenRouter({
    messages: [
      {
        role: "system",
        content:
          "You analyze notes. Return strict JSON with keys summary, action_items, suggested_title. Keep it concise and practical."
      },
      {
        role: "user",
        content: `Title: ${note.title}\n\nContent:\n${note.content || "Empty note"}`
      }
    ]
  });

  const parsed = normalizeAiPayload(safeJsonParse(content));
  return {
    summary: parsed.summary || "No clear summary could be generated yet.",
    action_items: parsed.action_items,
    suggested_title: parsed.suggested_title || note.title
  };
};

export const improveNote = async (note) => {
  const content = await callOpenRouter({
    messages: [
      {
        role: "system",
        content: "Improve the user's note for clarity and structure. Return JSON with a single key improved_content."
      },
      { role: "user", content: note.content || note.title }
    ],
    temperature: 0.45
  });
  const parsed = safeJsonParse(content);
  return String(parsed.improved_content || note.content || "").trim();
};

export const bulletizeNote = async (note) => {
  const content = await callOpenRouter({
    messages: [
      {
        role: "system",
        content: "Convert the note into useful markdown bullet points. Return JSON with a single key bullets."
      },
      { role: "user", content: note.content || note.title }
    ]
  });
  const parsed = safeJsonParse(content);
  return String(parsed.bullets || note.content || "").trim();
};
