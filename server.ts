import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import dotenv from "dotenv";
import { processAiRequest } from "./server/aiHandler";
import { getTtsCacheSize, synthesizeSpeech } from "./server/ttsHandler";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// API: Health check
app.get("/api/health", (_req, res) => {
  res.json({
    status: "ok",
    ttsReady: Boolean(process.env.GEMINI_API_KEY),
    cacheSize: getTtsCacheSize(),
  });
});

// API: Text to Speech synthesis endpoint
async function handleTtsRequest(req: express.Request, res: express.Response) {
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
      res.status(400).json({ error: "Matn (text) kiritilmagan" });
      return;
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
      res.setHeader("X-TTS-Voice", requestedVoice);
      if ("model" in result && result.model) {
        res.setHeader("X-TTS-Model", result.model);
      }
      res.setHeader("Cache-Control", "public, max-age=86400, immutable");
      res.send(result.buffer);
      return;
    }

    res.json({
      fallback: true,
      reason: "reason" in result ? result.reason : "FALLBACK",
      retryable: "retryable" in result ? Boolean(result.retryable) : false,
      quotaExhausted: "quotaExhausted" in result ? Boolean(result.quotaExhausted) : false,
    });
  } catch (error: unknown) {
    const errMessage = error instanceof Error ? error.message : String(error);
    console.warn("TTS request failed:", errMessage.slice(0, 120));
    res.json({ fallback: true, reason: errMessage.slice(0, 120) });
  }
}

app.post("/api/tts", handleTtsRequest);
app.get("/api/tts", handleTtsRequest);

// API: Gemini AI Analysis & Q&A Assistant
app.post("/api/ai", async (req, res) => {
  try {
    const result = await processAiRequest(req.body || {});
    res.status(result.status).json(result.body);
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : String(err);
    res.status(500).json({ error: `AI server xatoligi: ${message.slice(0, 150)}` });
  }
});

// Start server with Vite middleware in dev or static files in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
