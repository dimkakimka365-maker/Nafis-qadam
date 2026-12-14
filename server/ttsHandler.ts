import path from "path";
import fs from "fs";
import os from "os";
import crypto from "crypto";
import { EdgeTTS } from "node-edge-tts";
import {
  VALID_GEMINI_VOICES,
  buildSpeechStyleAndText,
  synthesizeWithUnifiedGemini,
} from "./geminiTtsCore";

export interface TtsRequestInput {
  text?: string;
  lang?: string;
  voice?: string;
  rate?: number;
}

export interface TtsAudioResult {
  ok: true;
  buffer: Buffer;
  contentType: "audio/wav" | "audio/mpeg";
  engine: "cache" | "gemini" | "edge";
  model?: string;
}

export interface TtsFallbackResult {
  ok: false;
  reason: string;
  retryable?: boolean;
  quotaExhausted?: boolean;
}

export type TtsResult = TtsAudioResult | TtsFallbackResult;

const MAX_CACHE_ITEMS = 900;
const ttsCache = new Map<string, { buffer: Buffer; contentType: "audio/wav" | "audio/mpeg"; model?: string }>();
const inFlightRequests = new Map<string, Promise<TtsResult>>();

const DISK_CACHE_DIR = path.join(os.tmpdir(), "nafas-tts-cache-v5");
try {
  fs.mkdirSync(DISK_CACHE_DIR, { recursive: true });
} catch {
  // Ignore if tmpdir is read-only
}

let edgeTtsDisabledUntil = 0;

// Serialize upstream Gemini TTS calls slightly so rapid clicks / Fairy Tale auto-read
// never burst-trigger 429 and cause jarring voice changes.
let ttsQueueTail: Promise<void> = Promise.resolve();
let lastUpstreamCallAt = 0;

function enqueueUpstream<T>(task: () => Promise<T>): Promise<T> {
  const run = ttsQueueTail.then(async () => {
    const gap = Date.now() - lastUpstreamCallAt;
    if (gap < 140) {
      await new Promise((r) => setTimeout(r, 140 - gap));
    }
    lastUpstreamCallAt = Date.now();
    return task();
  });
  ttsQueueTail = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

function getDiskCachePath(cacheKey: string): string {
  const hash = crypto.createHash("sha256").update(cacheKey).digest("hex").slice(0, 28);
  return path.join(DISK_CACHE_DIR, `${hash}.wav`);
}

async function readDiskCache(cacheKey: string): Promise<Buffer | null> {
  try {
    const filePath = getDiskCachePath(cacheKey);
    const data = await fs.promises.readFile(filePath);
    if (data && data.length > 44 && data.toString("ascii", 0, 4) === "RIFF") {
      return data;
    }
  } catch {
    // Cache miss
  }
  return null;
}

function writeDiskCache(cacheKey: string, wavBuffer: Buffer) {
  const filePath = getDiskCachePath(cacheKey);
  fs.promises.writeFile(filePath, wavBuffer).catch(() => {});
}

function setCachedAudio(
  key: string,
  buffer: Buffer,
  contentType: "audio/wav" | "audio/mpeg",
  model?: string
) {
  if (ttsCache.size >= MAX_CACHE_ITEMS) {
    const oldest = ttsCache.keys().next().value;
    if (oldest) ttsCache.delete(oldest);
  }
  ttsCache.set(key, { buffer, contentType, model });
}

export function getTtsCacheSize(): number {
  return ttsCache.size;
}

async function performSynthesis(
  cleanText: string,
  style: string,
  lang: "uz" | "ru" | "en",
  rate: number,
  geminiVoice: string,
  requestedVoice: string,
  cacheKey: string
): Promise<TtsResult> {
  const diskWav = await readDiskCache(cacheKey);
  if (diskWav) {
    setCachedAudio(cacheKey, diskWav, "audio/wav", "disk");
    return {
      ok: true,
      buffer: diskWav,
      contentType: "audio/wav",
      engine: "cache",
      model: "disk",
    };
  }

  // 1. Primary Unified Voice Engine: Gemini 3.8 TTS ('Kore') via serialized queue
  const geminiResult = await enqueueUpstream(() =>
    synthesizeWithUnifiedGemini(cleanText, style, geminiVoice)
  );

  if (geminiResult.ok && "wavBuffer" in geminiResult) {
    setCachedAudio(cacheKey, geminiResult.wavBuffer, "audio/wav", geminiResult.model);
    writeDiskCache(cacheKey, geminiResult.wavBuffer);
    return {
      ok: true,
      buffer: geminiResult.wavBuffer,
      contentType: "audio/wav",
      engine: "gemini",
      model: geminiResult.model,
    };
  }

  const isRetryable = "retryable" in geminiResult ? geminiResult.retryable : false;
  const isDailyQuota =
    "dailyQuotaExhausted" in geminiResult ? geminiResult.dailyQuotaExhausted : false;
  let lastReason = "reason" in geminiResult ? geminiResult.reason : "GEMINI_FAILED";

  // If Gemini hit a transient burst rate-limit, let the client retry briefly
  // rather than jarring the child with a completely different robotic fallback voice.
  if (isRetryable) {
    return {
      ok: false,
      reason: lastReason,
      retryable: true,
    };
  }

  // If daily Free Tier quota is exhausted, skip dead 3.3s client retry loops
  // and skip blocked Edge fallback if Edge is already known disabled.
  if (isDailyQuota && Date.now() < edgeTtsDisabledUntil) {
    return {
      ok: false,
      reason: lastReason,
      retryable: false,
      quotaExhausted: true,
    };
  }

  // 2. Fallback to EdgeTTS only if API key is missing or Gemini failed non-transiently
  if (Date.now() >= edgeTtsDisabledUntil) {
    try {
      let voice = "uz-UZ-MadinaNeural";
      if (lang === "uz") {
        voice = requestedVoice.toLowerCase().includes("sardor")
          ? "uz-UZ-SardorNeural"
          : "uz-UZ-MadinaNeural";
      } else if (lang === "ru") {
        voice = "ru-RU-SvetlanaNeural";
      } else if (lang === "en") {
        voice = "en-US-JennyNeural";
      }

      const tempId = `tts-${Date.now()}-${Math.random().toString(36).slice(2, 8)}.mp3`;
      const tempPath = path.join(os.tmpdir(), tempId);

      const edgeTts = new EdgeTTS({
        voice,
        rate: rate <= 0.78 ? "-14%" : "-5%",
      });

      await edgeTts.ttsPromise(cleanText, tempPath);

      if (fs.existsSync(tempPath)) {
        const mp3Buffer = await fs.promises.readFile(tempPath);
        await fs.promises.unlink(tempPath).catch(() => {});

        if (mp3Buffer && mp3Buffer.length > 0) {
          setCachedAudio(cacheKey, mp3Buffer, "audio/mpeg");
          return {
            ok: true,
            buffer: mp3Buffer,
            contentType: "audio/mpeg",
            engine: "edge",
          };
        }
      }
    } catch (edgeErr: unknown) {
      const errMessage = edgeErr instanceof Error ? edgeErr.message : String(edgeErr);
      if (
        errMessage.includes("403") ||
        errMessage.includes("Forbidden") ||
        errMessage.includes("handshake") ||
        errMessage.includes("ENOTFOUND") ||
        errMessage.includes("ETIMEDOUT")
      ) {
        edgeTtsDisabledUntil = Date.now() + 30 * 60 * 1000;
      }
      lastReason = `${lastReason} | Edge: ${errMessage.slice(0, 80)}`;
    }
  }

  return { ok: false, reason: lastReason, retryable: false };
}

export async function synthesizeSpeech(input: TtsRequestInput): Promise<TtsResult> {
  const rawText = (input.text || "").trim();
  if (!rawText) {
    return { ok: false, reason: "EMPTY_TEXT" };
  }

  const rate = typeof input.rate === "number" && input.rate > 0 ? input.rate : 0.88;
  const requestedVoice = input.voice || "Kore";
  const geminiVoice = (VALID_GEMINI_VOICES as readonly string[]).includes(requestedVoice)
    ? requestedVoice
    : "Kore";

  const { cleanText, style, rateBucket, normalizedLang } = buildSpeechStyleAndText(
    rawText,
    input.lang || "uz",
    rate
  );
  if (!cleanText) {
    return { ok: false, reason: "EMPTY_TEXT" };
  }

  const cacheKey = `v5::${normalizedLang}::${geminiVoice}::${rateBucket}::${cleanText}`;
  const cached = ttsCache.get(cacheKey);
  if (cached) {
    return {
      ok: true,
      buffer: cached.buffer,
      contentType: cached.contentType,
      engine: "cache",
      model: cached.model,
    };
  }

  const existingFlight = inFlightRequests.get(cacheKey);
  if (existingFlight) {
    return existingFlight;
  }

  const job = performSynthesis(
    cleanText,
    style,
    normalizedLang,
    rate,
    geminiVoice,
    requestedVoice,
    cacheKey
  ).finally(() => {
    inFlightRequests.delete(cacheKey);
  });

  inFlightRequests.set(cacheKey, job);
  return job;
}
