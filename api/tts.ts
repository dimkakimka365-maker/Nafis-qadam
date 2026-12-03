import { GoogleGenAI } from "@google/genai";

const TTS_MODELS = [
  "gemini-2.5-flash-preview-tts",
  "gemini-2.5-pro-preview-tts",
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

export default async function handler(req: any, res: any) {
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  const text = (req.method === "POST" ? req.body?.text : req.query?.text) as string;
  const lang = ((req.method === "POST" ? req.body?.lang : req.query?.lang) || "uz") as string;
  const requestedVoice = ((req.method === "POST" ? req.body?.voice : req.query?.voice) || "Kore") as string;

  if (!text || !text.trim()) {
    return res.status(400).json({ error: "Matn (text) kiritilmagan" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) {
    return res.status(200).json({ fallback: true, reason: "MISSING_GEMINI_API_KEY" });
  }

  const validVoices = ["Kore", "Aoede", "Puck", "Zephyr", "Fenrir", "Charon"];
  const voiceName = validVoices.includes(requestedVoice) ? requestedVoice : "Kore";

  const promptText =
    lang === "ru"
      ? `Произнеси чётко и тепло на русском языке: ${text.trim()}`
      : lang === "en"
        ? `Speak clearly and warmly in English: ${text.trim()}`
        : `O'zbek tilida (lotin alifbosida), aniq va yoqimli talaffuz bilan o'qib ber: ${text.trim()}`;

  let lastError = "";

  try {
    const ai = new GoogleGenAI({
  apiKey: apiKey.trim(),
  httpOptions: { apiVersion: "v1beta" },
});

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
          res.setHeader("Content-Type", "audio/wav");
          res.setHeader("X-TTS-Engine", "gemini");
          res.setHeader("Cache-Control", "public, max-age=86400, immutable");
          return res.status(200).send(wavBuffer);
        }
        lastError = `${model}: audio qaytmadi`;
      } catch (e) {
        lastError = `${model}: ${e instanceof Error ? e.message : String(e)}`;
        console.error("TTS xato:", lastError);
      }
    }

    return res.status(200).json({
      fallback: true,
      reason: lastError.slice(0, 300) || "NO_TTS_MODEL_RESPONDED",
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return res.status(200).json({ fallback: true, reason: msg.slice(0, 300) });
  }
}
