export const onRequest: any = async (context: any) => {
  const { request, env } = context;

  if (request.method !== 'POST') {
    return new Response('Method Not Allowed', { status: 405 });
  }

  const apiKey = env.GEMINI_API_KEY;
  if (!apiKey) {
    return new Response('Server misconfigured: GEMINI_API_KEY missing', { status: 500 });
  }

  let body: any;
  try {
    body = await request.json();
  } catch (e) {
    return new Response('Invalid JSON body', { status: 400 });
  }

  const model: string = body?.model || 'gemini-1.5-flash';
  const contents = body?.contents;
  const generationConfig = body?.generationConfig;
  const safetySettings = body?.safetySettings;

  if (!contents || !Array.isArray(contents) || contents.length === 0) {
    return new Response('Missing "contents" array', { status: 400 });
  }

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const upstreamBody = JSON.stringify({ contents, generationConfig, safetySettings });

  const upstreamResp = await fetch(url, {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
    },
    body: upstreamBody,
  });

  // Pass through status and text/json
  const contentType = upstreamResp.headers.get('content-type') || 'application/json';
  const text = await upstreamResp.text();

  return new Response(text, {
    status: upstreamResp.status,
    headers: {
      'content-type': contentType,
      'cache-control': 'no-store',
    },
  });
};







