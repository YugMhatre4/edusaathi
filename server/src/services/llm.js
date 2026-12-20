/**
 * Optional OpenAI-compatible chat-completions client.
 * Enabled only when OPENAI_API_KEY is set; otherwise the tutor runs in demo mode.
 */

export function isLLMEnabled() {
  return Boolean(process.env.OPENAI_API_KEY);
}

export async function callLLM({ system, messages, timeoutMs = 20000 }) {
  const baseUrl = (process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1').replace(/\/$/, '');
  const model = process.env.OPENAI_MODEL || 'gpt-4o-mini';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(`${baseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
      body: JSON.stringify({
        model,
        messages: [{ role: 'system', content: system }, ...messages],
        temperature: 0.4,
        max_tokens: 800,
      }),
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`AI API returned HTTP ${res.status}`);
    }
    const data = await res.json();
    const text = data?.choices?.[0]?.message?.content?.trim();
    if (!text) throw new Error('AI API returned an empty response');
    return text;
  } finally {
    clearTimeout(timer);
  }
}
