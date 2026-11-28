import { GoogleGenAI } from "@google/genai";

const TTS_MODELS = [
  "gemini-2.5-flash-preview-tts",
  "gemini-2.5-pro-preview-tts",
  "gemini-3.8-flash-lite-tts",
  "gemini-3.8-flash-tts",
];

function buildWavHeader(dataSize: number, sampleRate = 24000, numChannels = 1): Buffer {
  const byteRate = sampleRate * numChannels * 2;
  const blockAlign = numChannels * 2;
  const chunkSize = 36 + dataSize;
  const header = Buffer.alloc(44);

  header.write("RIFF", 0);
  header.writeUInt32LE(chunkSize, 4);
  header.write("WAVE", 8);
  header.write("fmt ", 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(16, 34);
  header.write("data", 36);
  header.writeUInt32LE(dataSize, 40);

  return header;
}

function toWavBuffer(rawBuffer: Buffer): Buffer {
  if (rawBuffer.length >= 12 && rawBuffer.toString("ascii", 0, 4) === "RIFF") {
    return rawBuffer;
  }
  return Buffer.concat([buildWavHeader(rawBuffer.length, 24000, 1), rawBuffer]);
}

function extractAudioBase64(response: any): string | null {
  const parts = response?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return null;
  for (const part of parts) {
    const data = part?.inlineData?.data;
    if (typeof data === "string" && data.length > 0) {
      return data;
    }
  }
  return null;
}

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

  if (!text || !text.trim()) {
    return {
      statusCode: 400,
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({ error: "Matn (text) kiritilmagan" }),
    };
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) {
    return {
      statusCode: 200,
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({ fallback: true, reason: "MISSING_GEMINI_API_KEY" }),
    };
  }

  const validVoices = ["Kore", "Aoede", "Puck", "Zephyr", "Fenrir", "Charon"];
  const voiceName = validVoices.includes(requestedVoice) ? requestedVoice : "Kore";

  const promptText =
    lang === "ru"
      ? `Произнеси чётко и тепло на русском языке: ${text.trim()}`
      : lang === "en"
        ? `Speak clearly and warmly in English: ${text.trim()}`
        : `O'zbek tilida (lotin alifbosida), aniq va yoqimli talaffuz bilan o'qib ber: ${text.trim()}`;

  try {
    const ai = new GoogleGenAI({ apiKey: apiKey.trim() });

    for (const model of TTS_MODELS) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: [
            {
              role: "user",
              parts: [{ text: promptText }],
            },
          ],
          config: {
            responseModalities: ["AUDIO"],
            speechConfig: {
              voiceConfig: {
                prebuiltVoiceConfig: {
                  voiceName,
                },
              },
            },
          },
        });

        const base64Audio = extractAudioBase64(response);
        if (base64Audio) {
          const wavBuffer = toWavBuffer(Buffer.from(base64Audio, "base64"));
          return {
            statusCode: 200,
            headers: {
              ...headers,
              "Content-Type": "audio/wav",
              "X-TTS-Engine": "gemini",
              "Cache-Control": "public, max-age=86400, immutable",
            },
            body: wavBuffer.toString("base64"),
            isBase64Encoded: true,
          };
        }
      } catch {
        // Keyingi modelni sinab ko'ramiz
      }
    }

    return {
      statusCode: 200,
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({ fallback: true, reason: "NO_TTS_MODEL_RESPONDED" }),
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
