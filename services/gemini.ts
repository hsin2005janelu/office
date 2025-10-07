export type GeminiPart = { text?: string; inline_data?: { mime_type: string; data: string } };
export type GeminiContent = { role?: string; parts: GeminiPart[] };

export interface GenerateParams {
  model?: string;
  contents: GeminiContent[];
  generationConfig?: Record<string, unknown>;
  safetySettings?: Record<string, unknown>[];
}

export async function generateContent(params: GenerateParams) {
  const resp = await fetch('/api/gemini', {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify(params),
  });
  if (!resp.ok) {
    const text = await resp.text();
    throw new Error(`Gemini API error (${resp.status}): ${text}`);
  }
  return await resp.json();
}







