import { synthesizeSpeech } from "../../server/ttsHandler";

export const handler = async (event: any) => {
  const headers = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
  };

  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 200, headers, body: "" };
  }

  let body: any = {};
  if (event.body) {
    try {
      body = JSON.parse(event.body);
    } catch {
      body = {};
    }
  }

  const query = event.queryStringParameters || {};
  const text = (event.httpMethod === "POST" ? body?.text : query?.text) as string;
  const lang = (
    (event.httpMethod === "POST" ? body?.lang : query?.lang) || "uz"
  ) as string;
  const requestedVoice = (
    (event.httpMethod === "POST" ? body?.voice : query?.voice) || "Kore"
  ) as string;
  const rawRate = event.httpMethod === "POST" ? body?.rate : query?.rate;
  const rate = typeof rawRate === "number" ? rawRate : Number(rawRate) || 0.88;

  if (!text || !text.trim()) {
    return {
      statusCode: 400,
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Matn (text) kiritilmagan" }),
    };
  }

  try {
    const result = await synthesizeSpeech({
      text,
      lang,
      voice: requestedVoice,
      rate,
    });

    if (result.ok) {
      return {
        statusCode: 200,
        headers: {
          ...headers,
          "Content-Type": result.contentType,
          "X-TTS-Engine": result.engine,
          "Cache-Control": "public, max-age=86400, immutable",
        },
        body: result.buffer.toString("base64"),
        isBase64Encoded: true,
      };
    }

    return {
      statusCode: 200,
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({
        fallback: true,
        reason: "reason" in result ? result.reason : "FALLBACK",
      }),
    };
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return {
      statusCode: 200,
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({ fallback: true, reason: msg.slice(0, 120) }),
    };
  }
};
