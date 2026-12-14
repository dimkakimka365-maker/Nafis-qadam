import {
  VALID_GEMINI_VOICES,
  buildSpeechStyleAndText,
  synthesizeWithUnifiedGemini,
} from "../../server/geminiTtsCore";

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
  const lang = ((event.httpMethod === "POST" ? body?.lang : query?.lang) || "uz") as string;
  const requestedVoice = ((event.httpMethod === "POST" ? body?.voice : query?.voice) || "Kore") as string;
  const rawRate = event.httpMethod === "POST" ? body?.rate : query?.rate;
  const rate = typeof rawRate === "number" ? rawRate : Number(rawRate) || 0.88;

  if (!text || !text.trim()) {
    return {
      statusCode: 400,
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Matn (text) kiritilmagan" }),
    };
  }

  const voiceName = (VALID_GEMINI_VOICES as readonly string[]).includes(requestedVoice)
    ? requestedVoice
    : "Kore";

  const { cleanText, style } = buildSpeechStyleAndText(text, lang, rate);
  if (!cleanText) {
    return {
      statusCode: 400,
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Matn (text) kiritilmagan" }),
    };
  }

  try {
    const result = await synthesizeWithUnifiedGemini(cleanText, style, voiceName);
    if (result.ok && "wavBuffer" in result) {
      return {
        statusCode: 200,
        headers: {
          ...headers,
          "Content-Type": "audio/wav",
          "X-TTS-Engine": "gemini",
          "X-TTS-Model": result.model,
          "X-TTS-Voice": voiceName,
          "Cache-Control": "public, max-age=86400, immutable",
        },
        body: result.wavBuffer.toString("base64"),
        isBase64Encoded: true,
      };
    }

    const failReason = "reason" in result ? result.reason : "FALLBACK";
    const isRetryable = "retryable" in result ? result.retryable : false;
    const isDailyQuota = "dailyQuotaExhausted" in result ? result.dailyQuotaExhausted : false;

    return {
      statusCode: 200,
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({
        fallback: true,
        reason: failReason,
        retryable: isRetryable,
        quotaExhausted: isDailyQuota,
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
