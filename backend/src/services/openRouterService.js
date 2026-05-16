const openRouterUrl = "https://openrouter.ai/api/v1/chat/completions";

export const callOpenRouter = async ({ messages, temperature = 0.3 }) => {
  if (!process.env.OPENROUTER_API_KEY) {
    throw new Error("OpenRouter API key is not configured");
  }

  const response = await fetch(openRouterUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
      "HTTP-Referer": process.env.OPENROUTER_SITE_URL || "http://localhost:5173",
      "X-Title": process.env.OPENROUTER_APP_NAME || "Peblo AI Notes Workspace"
    },
    body: JSON.stringify({
      model: "deepseek/deepseek-chat",
      messages,
      temperature,
      response_format: { type: "json_object" }
    })
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`OpenRouter request failed: ${errorText}`);
  }

  const payload = await response.json();
  return payload.choices?.[0]?.message?.content || "{}";
};
