export const parseNotePayload = (body) => {
  const tags = Array.isArray(body.tags)
    ? body.tags
    : String(body.tags || "")
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean);

  return {
    title: String(body.title || "Untitled note").trim().slice(0, 180) || "Untitled note",
    content: String(body.content || ""),
    tags,
    category: String(body.category || "General").trim().slice(0, 60) || "General"
  };
};
