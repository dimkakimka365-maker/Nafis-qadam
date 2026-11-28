import path from "path";
import fs from "fs";
import os from "os";
import crypto from "crypto";
import { GoogleGenAI } from "@google/genai";
import { EdgeTTS } from "node-edge-tts";
import { prepareSpeechText } from "../src/utils/uzbekPhonetics";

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
}

export interface TtsFallbackResult {
  ok: false;
  reason: string;
}

export type TtsResult = TtsAudioResult | TtsFallbackResult;

const MAX_CACHE_ITEMS = 900;
const ttsCache = new Map<string, { buffer: Buffer; contentType: "audio/wav" | "audio/mpeg" }>();
const inFlightRequests = new Map<string, Promise<TtsResult>>();

const DISK_CACHE_DIR = path.join(os.tmpdir(), "nafas-tts-cache-v2");
try {
  fs.mkdirSync(DISK_CACHE_DIR, { recursive: true });
} catch {
  // Ignore if tmpdir is read-only
}

let liteTtsCooldownUntil = 0;
let flashTtsCooldownUntil = 0;
let edgeTtsDisabledUntil = 0;
let speechMetadataSupported: boolean | null = null;

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) return null;
  return new GoogleGenAI({
    apiKey: apiKey.trim(),
    apiVersion: "v1beta",
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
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

function buildWavHeader(dataSize: number, sampleRate: number = 24000, numChannels: number = 1): Buffer {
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

interface ParsedPcm {
  pcm: Buffer;
  sampleRate: number;
  numChannels: number;
}

/**
 * Extracts pure 16-bit PCM audio from either raw PCM bytes or a RIFF WAV container
 * (stripping non-audio metadata chunks like C2PA after the data chunk).
 */
function extractPcmFromAudioBuffer(rawBuffer: Buffer): ParsedPcm {
  if (rawBuffer.length < 12 || rawBuffer.toString("ascii", 0, 4) !== "RIFF") {
    return { pcm: rawBuffer, sampleRate: 24000, numChannels: 1 };
  }

  let sampleRate = 24000;
  let numChannels = 1;
  let dataChunk: Buffer | null = null;

  let offset = 12;
  while (offset + 8 <= rawBuffer.length) {
    const chunkId = rawBuffer.toString("ascii", offset, offset + 4);
    const chunkSize = rawBuffer.readUInt32LE(offset + 4);
    const payloadStart = offset + 8;
    const payloadEnd = Math.min(rawBuffer.length, payloadStart + chunkSize);

    if (chunkId === "fmt " && chunkSize >= 16 && payloadEnd - payloadStart >= 16) {
      numChannels = rawBuffer.readUInt16LE(payloadStart + 2) || 1;
      sampleRate = rawBuffer.readUInt32LE(payloadStart + 4) || 24000;
    } else if (chunkId === "data") {
      dataChunk = rawBuffer.subarray(payloadStart, payloadEnd);
    }

    offset = payloadStart + chunkSize + (chunkSize % 2);
  }

  if (dataChunk && dataChunk.length >= 2) {
    return { pcm: dataChunk, sampleRate, numChannels };
  }

  return { pcm: rawBuffer.subarray(44), sampleRate, numChannels };
}

/**
 * Masters synthesized 16-bit PCM WAV for uniform studio clarity across every block:
 * - Strips non-audio trailing chunks (C2PA)
 * - Removes DC offset
 * - Trims dead leading/trailing silence (instant click response, natural breath tail)
 * - Normalizes RMS loudness to consistent -15.6 dBFS with soft-knee peak limiting (no clipping)
 * - Applies micro fade-in/fade-out to prevent speaker clicks/pops
 */
function masterWavBuffer(rawBuffer: Buffer): Buffer {
  const { pcm, sampleRate, numChannels } = extractPcmFromAudioBuffer(rawBuffer);
  const totalSamples = Math.floor(pcm.length / 2);
  if (totalSamples < sampleRate * 0.04) {
    return Buffer.concat([buildWavHeader(pcm.length, sampleRate, numChannels), pcm]);
  }

  const samples = new Float32Array(totalSamples);
  let mean = 0;
  for (let i = 0; i < totalSamples; i++) {
    const val = pcm.readInt16LE(i * 2) / 32768;
    samples[i] = val;
    mean += val;
  }
  mean /= totalSamples;

  for (let i = 0; i < totalSamples; i++) {
    samples[i] -= mean;
  }

  const silenceThreshold = 0.0065;
  let firstActive = 0;
  while (firstActive < totalSamples && Math.abs(samples[firstActive]) < silenceThreshold) {
    firstActive++;
  }
  let lastActive = totalSamples - 1;
  while (lastActive > firstActive && Math.abs(samples[lastActive]) < silenceThreshold) {
    lastActive--;
  }

  if (firstActive >= lastActive) {
    return Buffer.concat([buildWavHeader(pcm.length, sampleRate, numChannels), pcm]);
  }

  const leadPadSamples = Math.floor(sampleRate * 0.022 * numChannels);
  const tailPadSamples = Math.floor(sampleRate * 0.065 * numChannels);
  const startIdx = Math.max(0, firstActive - leadPadSamples);
  const endIdx = Math.min(totalSamples - 1, lastActive + tailPadSamples);
  const outCount = endIdx - startIdx + 1;

  let activeSqSum = 0;
  let activeCount = 0;
  for (let i = firstActive; i <= lastActive; i++) {
    const abs = Math.abs(samples[i]);
    if (abs > silenceThreshold * 1.4) {
      activeSqSum += samples[i] * samples[i];
      activeCount++;
    }
  }

  const activeRms = activeCount > 0 ? Math.sqrt(activeSqSum / activeCount) : 0.12;
  const targetRms = 0.165;
  const gain = Math.min(2.6, Math.max(0.65, targetRms / Math.max(0.03, activeRms)));

  const fadeInSamples = Math.min(Math.floor(sampleRate * 0.008), Math.floor(outCount / 6));
  const fadeOutSamples = Math.min(Math.floor(sampleRate * 0.014), Math.floor(outCount / 6));
  const outPcm = Buffer.allocUnsafe(outCount * 2);

  for (let i = 0; i < outCount; i++) {
    let v = samples[startIdx + i] * gain;

    const abs = Math.abs(v);
    if (abs > 0.78) {
      const sign = v < 0 ? -1 : 1;
      const excess = abs - 0.78;
      v = sign * (0.78 + 0.15 * Math.tanh(excess / 0.25));
    }

    if (i < fadeInSamples) {
      v *= i / fadeInSamples;
    } else if (i >= outCount - fadeOutSamples) {
      v *= (outCount - 1 - i) / fadeOutSamples;
    }

    const clamped = Math.max(-0.98, Math.min(0.98, v));
    outPcm.writeInt16LE(Math.round(clamped * 32767), i * 2);
  }

  return Buffer.concat([buildWavHeader(outPcm.length, sampleRate, numChannels), outPcm]);
}

function buildStyleAndText(
  rawText: string,
  lang: string,
  rate: number
): { cleanText: string; style: string; rateBucket: string } {
  const cleanText = prepareSpeechText(
    rawText,
    lang === "ru" || lang === "en" ? lang : "uz"
  );
  const lower = cleanText.toLowerCase();
  const isSlow = rate <= 0.78;
  const rateBucket = isSlow ? "slow" : "normal";

  let mood = "warm, friendly, and reassuring";
  if (lang === "ru") {
    if (
      lower.includes("молодец") ||
      lower.includes("правильно") ||
      lower.includes("отлично") ||
      lower.includes("поздравляем") ||
      lower.includes("супер")
    ) {
      mood = "cheerful, bright, and encouraging";
    } else if (
      lower.includes("попробуй") ||
      lower.includes("ошибка") ||
      lower.includes("неправильно")
    ) {
      mood = "soft, comforting, and patient";
    }
    const pace = isSlow
      ? "Gentle, slightly slower educational pace with crisp syllables for a young child."
      : "Natural, crisp, studio-clear educational pace.";
    return {
      cleanText,
      style: `Consistent female teacher speaking clean standard Russian with crisp diction. Tone: ${mood}. ${pace}`,
      rateBucket,
    };
  }

  if (lang === "en") {
    if (
      lower.includes("correct") ||
      lower.includes("well done") ||
      lower.includes("great") ||
      lower.includes("awesome") ||
      lower.includes("star")
    ) {
      mood = "cheerful, bright, and encouraging";
    } else if (lower.includes("try again") || lower.includes("incorrect")) {
      mood = "soft, comforting, and patient";
    }
    const pace = isSlow
      ? "Gentle, slightly slower educational pace with crisp words for a young child."
      : "Natural, crisp, studio-clear educational pace.";
    return {
      cleanText,
      style: `Consistent female teacher speaking clean standard English with crisp diction. Tone: ${mood}. ${pace}`,
      rateBucket,
    };
  }

  // Uzbek (default)
  if (
    lower.includes("barakalla") ||
    lower.includes("ofarin") ||
    lower.includes("tabriklaymiz") ||
    lower.includes("to'ppa-to'g'ri") ||
    lower.includes("to'g'ri") ||
    lower.includes("qoyil") ||
    lower.includes("ajoyib")
  ) {
    mood = "cheerful, bright, and encouraging";
  } else if (
    lower.includes("urinib ko'r") ||
    lower.includes("yana bir bor") ||
    lower.includes("hechqisi yo'q") ||
    lower.includes("o'ylab ko'r")
  ) {
    mood = "soft, comforting, and patient";
  }

  const pace = isSlow
    ? "Gentle, slightly slower educational pace, articulating every Uzbek syllable clearly."
    : "Natural, clear, well-paced educational voice with clean diction.";

  return {
    cleanText,
    style: `Consistent female Uzbek teacher speaking pure literary Uzbek (o'zbek tili) with crisp articulation of o', g', q, x, sh, ch, ng. Tone: ${mood}. ${pace}`,
    rateBucket,
  };
}

function setCachedAudio(
  key: string,
  buffer: Buffer,
  contentType: "audio/wav" | "audio/mpeg"
) {
  if (ttsCache.size >= MAX_CACHE_ITEMS) {
    const oldest = ttsCache.keys().next().value;
    if (oldest) ttsCache.delete(oldest);
  }
  ttsCache.set(key, { buffer, contentType });
}

export function getTtsCacheSize(): number {
  return ttsCache.size;
}

function extractInlineAudioData(response: any): string | null {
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

async function callGeminiTtsModel(
  ai: GoogleGenAI,
  model: "gemini-3.8-flash-lite-tts" | "gemini-3.8-flash-tts",
  text: string,
  style: string,
  voiceName: string,
  useSpeechMetadata: boolean
) {
  const part: Record<string, unknown> = { text };
  if (useSpeechMetadata && style) {
    part.speechMetadata = { style };
  }

  return ai.models.generateContent({
    model,
    contents: [
      {
        role: "user",
        parts: [part as any],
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
}

async function performSynthesis(
  cleanText: string,
  style: string,
  lang: string,
  rate: number,
  geminiVoice: string,
  requestedVoice: string,
  cacheKey: string
): Promise<TtsResult> {
  // Check disk cache first so restarts never re-spend API quota for known phrases
  const diskWav = await readDiskCache(cacheKey);
  if (diskWav) {
    setCachedAudio(cacheKey, diskWav, "audio/wav");
    return {
      ok: true,
      buffer: diskWav,
      contentType: "audio/wav",
      engine: "cache",
    };
  }

  let lastReason = "NO_ENGINE";
  const ai = createGeminiClient();

  // 1. Primary Unified Engine: Gemini TTS (lite -> flash fallback with identical 'Kore' voice)
  if (ai) {
    const modelCandidates: Array<{
      model: "gemini-3.8-flash-lite-tts" | "gemini-3.8-flash-tts";
      readyAt: number;
      setCooldown: (until: number) => void;
    }> = [
      {
        model: "gemini-3.8-flash-lite-tts",
        readyAt: liteTtsCooldownUntil,
        setCooldown: (until) => {
          liteTtsCooldownUntil = until;
        },
      },
      {
        model: "gemini-3.8-flash-tts",
        readyAt: flashTtsCooldownUntil,
        setCooldown: (until) => {
          flashTtsCooldownUntil = until;
        },
      },
    ];

    for (const candidate of modelCandidates) {
      if (Date.now() < candidate.readyAt) {
        lastReason = `${candidate.model}_COOLDOWN`;
        continue;
      }

      try {
        const tryMetadata = speechMetadataSupported !== false;
        let response;
        try {
          response = await callGeminiTtsModel(
            ai,
            candidate.model,
            cleanText,
            style,
            geminiVoice,
            tryMetadata
          );
          if (tryMetadata && speechMetadataSupported === null) {
            speechMetadataSupported = true;
          }
        } catch (metaErr: unknown) {
          const metaMsg = metaErr instanceof Error ? metaErr.message : String(metaErr);
          if (tryMetadata && metaMsg.toLowerCase().includes("speechmetadata")) {
            speechMetadataSupported = false;
            response = await callGeminiTtsModel(
              ai,
              candidate.model,
              cleanText,
              style,
              geminiVoice,
              false
            );
          } else {
            throw metaErr;
          }
        }

        const base64Data = extractInlineAudioData(response);
        if (base64Data) {
          const rawBuffer = Buffer.from(base64Data, "base64");
          const wavBuffer = masterWavBuffer(rawBuffer);

          setCachedAudio(cacheKey, wavBuffer, "audio/wav");
          writeDiskCache(cacheKey, wavBuffer);

          return {
            ok: true,
            buffer: wavBuffer,
            contentType: "audio/wav",
            engine: "gemini",
          };
        }
        lastReason = "GEMINI_EMPTY_AUDIO";
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        lastReason = msg.slice(0, 140);
        console.warn(`[TTS] ${candidate.model} failed:`, lastReason);
        const lower = msg.toLowerCase();
        if (
          lower.includes("429") ||
          lower.includes("resource_exhausted") ||
          lower.includes("quota") ||
          lower.includes("rate-limit")
        ) {
          // Short 4-second cooldown so next model or quick recovery works without long lockouts
          candidate.setCooldown(Date.now() + 4000);
        }
      }
    }
  } else {
    lastReason = "MISSING_API_KEY";
  }

  // 2. Secondary Engine: EdgeTTS (if reachable from current network)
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

  return { ok: false, reason: lastReason };
}

export async function synthesizeSpeech(input: TtsRequestInput): Promise<TtsResult> {
  const rawText = (input.text || "").trim();
  if (!rawText) {
    return { ok: false, reason: "EMPTY_TEXT" };
  }

  const lang = input.lang === "ru" || input.lang === "en" ? input.lang : "uz";
  const rate = typeof input.rate === "number" && input.rate > 0 ? input.rate : 0.88;
  // Unify around a single crisp, warm voice across EVERY block and language
  const validVoices = ["Kore", "Aoede", "Puck", "Zephyr", "Fenrir", "Charon"];
  const requestedVoice = input.voice || "Kore";
  const geminiVoice = validVoices.includes(requestedVoice) ? requestedVoice : "Kore";

  const { cleanText, style, rateBucket } = buildStyleAndText(rawText, lang, rate);
  if (!cleanText) {
    return { ok: false, reason: "EMPTY_TEXT" };
  }

  const cacheKey = `v2::${lang}::${geminiVoice}::${rateBucket}::${cleanText}`;
  const cached = ttsCache.get(cacheKey);
  if (cached) {
    return {
      ok: true,
      buffer: cached.buffer,
      contentType: cached.contentType,
      engine: "cache",
    };
  }

  const existingFlight = inFlightRequests.get(cacheKey);
  if (existingFlight) {
    return existingFlight;
  }

  const job = performSynthesis(
    cleanText,
    style,
    lang,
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
