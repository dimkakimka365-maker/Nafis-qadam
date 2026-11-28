import { synthesizeSpeech } from "../server/ttsHandler";

export default async function handler(req: any, res: any) {
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  try {
    const text = (req.method === "POST" ? req.body?.text : req.query?.text) as string;
    const lang = (
      (req.method === "POST" ? req.body?.lang : req.query?.lang) || "uz"
    ) as string;
    const requestedVoice = (
      (req.method === "POST" ? req.body?.voice : req.query?.voice) || "Kore"
    ) as string;
    const rawRate = req.method === "POST" ? req.body?.rate : req.query?.rate;
    const rate = typeof rawRate === "number" ? rawRate : Number(rawRate) || 0.88;

    if (!text || !text.trim()) {
      return res.status(400).json({ error: "Matn (text) kiritilmagan" });
    }

    const result = await synthesizeSpeech({
      text,
      lang,
      voice: requestedVoice,
      rate,
    });

    if (result.ok) {
      res.setHeader("Content-Type", result.contentType);
      res.setHeader("X-TTS-Engine", result.engine);
      res.setHeader("Cache-Control", "public, max-age=86400, immutable");
      return res.send(result.buffer);
    }

    return res.json({
      fallback: true,
      reason: "reason" in result ? result.reason : "FALLBACK",
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err);
    return res.json({ fallback: true, reason: msg.slice(0, 120) });
  }
}
