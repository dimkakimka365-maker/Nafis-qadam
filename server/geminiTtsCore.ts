import { GoogleGenAI } from "@google/genai";
import { prepareSpeechText } from "../src/utils/uzbekPhonetics";

export const UNIFIED_GEMINI_TTS_MODELS = [
  "gemini-3.8-flash-lite-tts",
  "gemini-3.8-flash-tts",
] as const;

export const VALID_GEMINI_VOICES = [
  "Kore",
  "Aoede",
  "Puck",
  "Zephyr",
  "Fenrir",
  "Charon",
] as const;

let cachedAiClient: GoogleGenAI | null = null;
let cachedApiKey = "";
const modelSpeechMetadataSupport = new Map<string, boolean>();
const modelCooldowns = new Map<string, { until: number; kind: "daily" | "rpm" | "404" }>();

export function getTtsAiClient(): GoogleGenAI | null {
  const apiKey = (process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey) return null;
  if (!cachedAiClient || cachedApiKey !== apiKey) {
    cachedApiKey = apiKey;
    modelCooldowns.clear();
    modelSpeechMetadataSupport.clear();
    cachedAiClient = new GoogleGenAI({
      apiKey,
      apiVersion: "v1beta",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return cachedAiClient;
}

export function buildWavHeader(
  dataSize: number,
  sampleRate: number = 24000,
  numChannels: number = 1
): Buffer {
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
 * Clean studio mastering that preserves 100% of consonant attack transients (B, D, G, K, P, T, Sh, Ch):
 * - Removes DC offset without nonlinear tanh saturation
 * - Guarantees >= 24ms clean digital silence lead-in BEFORE speech onset so fade-in NEVER touches consonants
 * - Linearly levels quiet clips gently (max 1.35x) while capping peaks cleanly at 0.92 (zero clipping)
 */
export function masterWavBuffer(rawBuffer: Buffer): Buffer {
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

  const silenceThreshold = 0.0028;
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

  // Always reserve at least 24ms of untouched silence before firstActive
  const desiredLeadSamples = Math.floor(sampleRate * 0.024 * numChannels);
  const actualLeadAvailable = Math.min(firstActive, desiredLeadSamples);
  const prependZeros = Math.max(0, desiredLeadSamples - actualLeadAvailable);

  const startIdx = firstActive - actualLeadAvailable;
  const tailPadSamples = Math.floor(sampleRate * 0.095 * numChannels);
  const endIdx = Math.min(totalSamples - 1, lastActive + tailPadSamples);
  const speechCount = endIdx - startIdx + 1;
  const outCount = prependZeros + speechCount;

  let activeSqSum = 0;
  let activeCount = 0;
  let peak = 0;
  for (let i = firstActive; i <= lastActive; i++) {
    const abs = Math.abs(samples[i]);
    if (abs > peak) peak = abs;
    if (abs > silenceThreshold * 1.5) {
      activeSqSum += samples[i] * samples[i];
      activeCount++;
    }
  }

  const activeRms = activeCount > 0 ? Math.sqrt(activeSqSum / activeCount) : 0.14;
  const targetRms = 0.155;
  const desiredGain = Math.min(1.35, Math.max(0.75, targetRms / Math.max(0.06, activeRms)));
  const maxSafeGain = peak > 0.001 ? 0.92 / peak : 1.0;
  const gain = Math.min(desiredGain, maxSafeGain);

  // Fade-in occurs strictly within the initial 4ms of the 24ms silent pad (never touches speech!)
  const fadeInSamples = Math.min(Math.floor(sampleRate * 0.004 * numChannels), Math.floor(desiredLeadSamples / 2));
  const fadeOutSamples = Math.min(Math.floor(sampleRate * 0.014 * numChannels), Math.floor(speechCount / 6));
  const outPcm = Buffer.allocUnsafe(outCount * 2);

  for (let i = 0; i < outCount; i++) {
    let v = i < prependZeros ? 0 : samples[startIdx + (i - prependZeros)] * gain;

    if (i < fadeInSamples) {
      const t = i / fadeInSamples;
      v *= 0.5 - 0.5 * Math.cos(Math.PI * t);
    } else if (i >= outCount - fadeOutSamples) {
      const t = (outCount - 1 - i) / fadeOutSamples;
      v *= 0.5 - 0.5 * Math.cos(Math.PI * t);
    }

    const clamped = Math.max(-0.96, Math.min(0.96, v));
    outPcm.writeInt16LE(Math.round(clamped * 32767), i * 2);
  }

  return Buffer.concat([buildWavHeader(outPcm.length, sampleRate, numChannels), outPcm]);
}

export function buildSpeechStyleAndText(
  rawText: string,
  lang: string,
  rate: number
): { cleanText: string; style: string; rateBucket: string; normalizedLang: "uz" | "ru" | "en" } {
  const normalizedLang: "uz" | "ru" | "en" = lang === "ru" || lang === "en" ? lang : "uz";
  const cleanText = prepareSpeechText(rawText, normalizedLang);
  const isSlow = rate <= 0.78;
  const rateBucket = isSlow ? "slow" : "normal";

  if (normalizedLang === "ru") {
    const pace = isSlow
      ? "Gentle, unhurried educational pace with crystal-clear syllables."
      : "Smooth, steady, studio-clear educational pace.";
    return {
      cleanText,
      normalizedLang,
      rateBucket,
      style: `Single consistent female Russian educator voice with warm, even studio tone and crisp standard Russian diction. ${pace}`,
    };
  }

  if (normalizedLang === "en") {
    const pace = isSlow
      ? "Gentle, unhurried educational pace with crystal-clear words."
      : "Smooth, steady, studio-clear educational pace.";
    return {
      cleanText,
      normalizedLang,
      rateBucket,
      style: `Single consistent female English educator voice with warm, even studio tone and crisp standard English diction. ${pace}`,
    };
  }

  const pace = isSlow
    ? "Gentle, unhurried educational pace, articulating every Uzbek syllable clearly."
    : "Smooth, steady, studio-clear educational pace with even cadence.";

  return {
    cleanText,
    normalizedLang,
    rateBucket,
    style: `Single consistent female Uzbek kindergarten educator speaking pure literary Uzbek (o'zbek tili) with uniform warm timbre. Pronounce every Uzbek vowel, consonant, letter name, and number cleanly without clipping or glottal breaks (o' is a smooth rounded vowel like ў, g' is a soft voiced uvular fricative like ғ, q and x are clear Uzbek sounds). ${pace}`,
  };
}

function extractInlineAudioData(response: unknown): string | null {
  const parts = (response as { candidates?: Array<{ content?: { parts?: Array<{ inlineData?: { data?: string } }> } }> })
    ?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts)) return null;
  for (const part of parts) {
    const data = part?.inlineData?.data;
    if (typeof data === "string" && data.length > 0) {
      return data;
    }
  }
  return null;
}

function withTimeout<T>(promise: Promise<T>, ms: number, label: string): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error(`Timeout after ${ms}ms (${label})`));
    }, ms);
    promise.then(
      (val) => {
        clearTimeout(timer);
        resolve(val);
      },
      (err) => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

async function callGeminiTts(
  ai: GoogleGenAI,
  model: string,
  text: string,
  style: string,
  voiceName: string,
  useSpeechMetadata: boolean
) {
  const part: Record<string, unknown> = { text };
  if (useSpeechMetadata && style) {
    part.speechMetadata = { style };
  }

  return withTimeout(
    ai.models.generateContent({
      model,
      contents: [
        {
          role: "user",
          parts: [part as never],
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
    }),
    11500,
    model
  );
}

export interface GeminiSynthOutcome {
  ok: true;
  wavBuffer: Buffer;
  model: string;
}

export interface GeminiSynthFailure {
  ok: false;
  reason: string;
  retryable: boolean;
  dailyQuotaExhausted: boolean;
  missingKey: boolean;
}

export async function synthesizeWithUnifiedGemini(
  cleanText: string,
  style: string,
  voiceName: string
): Promise<GeminiSynthOutcome | GeminiSynthFailure> {
  const ai = getTtsAiClient();
  if (!ai) {
    return {
      ok: false,
      reason: "MISSING_API_KEY",
      retryable: false,
      dailyQuotaExhausted: false,
      missingKey: true,
    };
  }

  let lastReason = "NO_AUDIO";
  const modelErrors: string[] = [];
  let sawTransientRateLimit = false;
  let sawDailyQuota = false;

  for (const model of UNIFIED_GEMINI_TTS_MODELS) {
    const cooldown = modelCooldowns.get(model);
    if (cooldown && Date.now() < cooldown.until) {
      if (cooldown.kind === "rpm") sawTransientRateLimit = true;
      if (cooldown.kind === "daily") sawDailyQuota = true;
      lastReason = `${model}_COOLDOWN_${cooldown.kind.toUpperCase()}`;
      modelErrors.push(lastReason);
      continue;
    }

    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const tryMetadata = modelSpeechMetadataSupport.get(model) !== false;
        let response: unknown;
        try {
          response = await callGeminiTts(
            ai,
            model,
            cleanText,
            style,
            voiceName,
            tryMetadata
          );
          if (tryMetadata && !modelSpeechMetadataSupport.has(model)) {
            modelSpeechMetadataSupport.set(model, true);
          }
        } catch (metaErr: unknown) {
          const metaMsg = metaErr instanceof Error ? metaErr.message : String(metaErr);
          if (
            tryMetadata &&
            (metaMsg.toLowerCase().includes("speechmetadata") ||
              metaMsg.toLowerCase().includes("unknown name"))
          ) {
            modelSpeechMetadataSupport.set(model, false);
            response = await callGeminiTts(ai, model, cleanText, style, voiceName, false);
          } else {
            throw metaErr;
          }
        }

        const base64Data = extractInlineAudioData(response);
        if (base64Data) {
          const rawBuffer = Buffer.from(base64Data, "base64");
          const wavBuffer = masterWavBuffer(rawBuffer);
          return { ok: true, wavBuffer, model };
        }
        lastReason = `${model}:GEMINI_EMPTY_AUDIO`;
        modelErrors.push(lastReason);
        break;
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : String(err);
        lastReason = `${model}:${msg.slice(0, 140)}`;
        const lower = msg.toLowerCase();
        const isDailyQuota =
          lower.includes("perday") ||
          lower.includes("per day") ||
          lower.includes("generaterequestsperday") ||
          /retry in \d+h/i.test(msg);
        const isRateLimit =
          lower.includes("429") ||
          lower.includes("resource_exhausted") ||
          lower.includes("quota") ||
          lower.includes("rate-limit");

        if (isDailyQuota) {
          sawDailyQuota = true;
          modelErrors.push(`${model}:DAILY_QUOTA_EXHAUSTED`);
          modelCooldowns.set(model, { until: Date.now() + 5 * 60 * 1000, kind: "daily" });
          break;
        }

        if (isRateLimit) {
          sawTransientRateLimit = true;
          if (attempt === 0) {
            await new Promise((r) => setTimeout(r, 900));
            continue;
          }
          modelErrors.push(lastReason);
          modelCooldowns.set(model, { until: Date.now() + 8000, kind: "rpm" });
          break;
        }

        modelErrors.push(lastReason);
        if (lower.includes("not found") || lower.includes("404")) {
          modelCooldowns.set(model, { until: Date.now() + 60 * 60 * 1000, kind: "404" });
          break;
        }
        break;
      }
    }
  }

  return {
    ok: false,
    reason: modelErrors.join(" | ") || lastReason,
    retryable: sawTransientRateLimit && !sawDailyQuota,
    dailyQuotaExhausted: sawDailyQuota && !sawTransientRateLimit,
    missingKey: false,
  };
}
