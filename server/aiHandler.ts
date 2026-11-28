import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

export interface TopicStatPayload {
  topicId: string;
  title: string;
  attempts: number;
  correct: number;
  mistakes: number;
  accuracyPct: number;
  status: string;
  recentMistakes: string[];
}

export interface AnalyticsSnapshotPayload {
  childName: string;
  childAge: number;
  specialTrait?: string;
  totalStars: number;
  totalGifts: number;
  studiedCardsCount: number;
  completedTalesCount: number;
  sortingLevel: number;
  patternCompletedDays: number;
  memoryMatrixHighest: number;
  bigWordsCompletedCount: number;
  dailyCompletedCount: number;
  dailyTotalCount: number;
  topics: TopicStatPayload[];
}

export interface ChatTurnPayload {
  role: "user" | "model";
  text: string;
}

export interface AiRequestBody {
  mode?: "analyze" | "chat";
  analytics?: AnalyticsSnapshotPayload;
  question?: string;
  history?: ChatTurnPayload[];
}

export interface AiHandlerResult {
  status: number;
  body: Record<string, unknown>;
}

function createGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || !apiKey.trim()) {
    return null;
  }
  return new GoogleGenAI({
    apiKey: apiKey.trim(),
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function formatAnalyticsContext(analytics?: AnalyticsSnapshotPayload): string {
  if (!analytics) return "Bola statistikasi hali berilmagan.";

  const topicLines = (analytics.topics || [])
    .map((t) => {
      const mistakesStr =
        t.recentMistakes && t.recentMistakes.length > 0
          ? ` | Oxirgi xatolar: ${t.recentMistakes.slice(-4).join(", ")}`
          : "";
      return `- ${t.title} (${t.topicId}): urinish=${t.attempts}, to'g'ri=${t.correct}, xato=${t.mistakes}, aniqlik=${t.accuracyPct}%, holat=${t.status}${mistakesStr}`;
    })
    .join("\n");

  return [
    `Bola ismi: ${analytics.childName || "Bolajon"}`,
    `Yoshi: ${analytics.childAge || 5} yosh`,
    analytics.specialTrait ? `Alohida xususiyati/qiziqishi: ${analytics.specialTrait}` : "",
    `Jami yulduzchalar: ${analytics.totalStars ?? 0}`,
    `Sovg'alar soni: ${analytics.totalGifts ?? 0}`,
    `O'rganilgan rasmli kartochkalar: ${analytics.studiedCardsCount ?? 0}`,
    `O'qilgan ertaklar soni: ${analytics.completedTalesCount ?? 0}`,
    `Saralash o'yini bosqichi: ${analytics.sortingLevel ?? 1}`,
    `Shakl naqshlari (mozaika) kunlari: ${analytics.patternCompletedDays ?? 0}`,
    `Xotira matritsasi eng yuqori darajasi: ${analytics.memoryMatrixHighest ?? 1}`,
    `Katta so'zlar tugatilganlar: ${analytics.bigWordsCompletedCount ?? 0}`,
    `Bugungi kunlik vazifalar: ${analytics.dailyCompletedCount ?? 0}/${analytics.dailyTotalCount ?? 6}`,
    `Mavzular bo'yicha natijalar:\n${topicLines}`,
  ]
    .filter(Boolean)
    .join("\n");
}

function mapGeminiError(err: unknown): AiHandlerResult {
  const msg = err instanceof Error ? err.message : String(err);
  const lower = msg.toLowerCase();

  if (lower.includes("429") || lower.includes("resource_exhausted") || lower.includes("quota")) {
    return {
      status: 429,
      body: {
        error:
          "AI so'rovlar limiti vaqtincha tugadi. Iltimos bir oz kuting yoki Settings > Secrets bo'limidan API kalitini tekshiring.",
      },
    };
  }
  if (lower.includes("403") || lower.includes("permission_denied") || lower.includes("api_key_invalid")) {
    return {
      status: 403,
      body: {
        error:
          "Gemini API kaliti yaroqsiz yoki ruxsat berilmagan. Iltimos Settings > Secrets bo'limidan GEMINI_API_KEY ni tekshiring.",
      },
    };
  }
  if (
    lower.includes("503") ||
    lower.includes("unavailable") ||
    lower.includes("high demand") ||
    lower.includes("timeout") ||
    lower.includes("deadline")
  ) {
    return {
      status: 503,
      body: {
        error:
          "AI serveri hozir band yoki javob biroz kechikdi. Iltimos bir necha soniyadan so'ng qayta urinib ko'ring.",
      },
    };
  }
  return {
    status: 500,
    body: {
      error: `AI xizmatida xatolik yuz berdi: ${msg.slice(0, 180)}`,
    },
  };
}

function isTransientOrTimeoutError(err: unknown): boolean {
  const msg = (err instanceof Error ? err.message : String(err)).toLowerCase();
  return (
    msg.includes("503") ||
    msg.includes("unavailable") ||
    msg.includes("high demand") ||
    msg.includes("timeout") ||
    msg.includes("deadline")
  );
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

async function generateWithRetryAndFallback(
  ai: GoogleGenAI,
  params: {
    contents: any;
    config: Record<string, any>;
    primaryTimeoutMs?: number;
    fallbackTimeoutMs?: number;
  }
) {
  const primaryMs = params.primaryTimeoutMs ?? 8000;
  const fallbackMs = params.fallbackTimeoutMs ?? 14000;
  const attempts: Array<{ model: string; timeoutMs: number; delayBeforeMs: number }> = [
    { model: "gemini-4-hydrogen", timeoutMs: primaryMs, delayBeforeMs: 0 },
    { model: "gemini-3.1-flash-lite", timeoutMs: fallbackMs, delayBeforeMs: 250 },
    { model: "gemini-3.1-flash-lite", timeoutMs: fallbackMs, delayBeforeMs: 700 },
  ];
  let lastError: unknown = null;

  for (let i = 0; i < attempts.length; i++) {
    const { model, timeoutMs, delayBeforeMs } = attempts[i];
    if (delayBeforeMs > 0) {
      await new Promise((r) => setTimeout(r, delayBeforeMs));
    }
    const started = Date.now();
    try {
      const modelConfig =
        model === "gemini-4-hydrogen"
          ? {
              ...params.config,
              thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
            }
          : params.config;

      return await withTimeout(
        ai.models.generateContent({
          model,
          contents: params.contents,
          config: modelConfig,
        }),
        timeoutMs,
        model
      );
    } catch (err) {
      lastError = err;
      const elapsed = Date.now() - started;
      const msg = err instanceof Error ? err.message : String(err);
      console.warn(`[AI] Attempt ${i + 1} (${model}) failed in ${elapsed}ms: ${msg}`);
      if (isTransientOrTimeoutError(err) && i < attempts.length - 1) {
        continue;
      }
      throw err;
    }
  }
  throw lastError;
}

function normalizeChatHistory(history?: ChatTurnPayload[]): Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> {
  if (!Array.isArray(history) || history.length === 0) return [];

  const cleaned: Array<{ role: "user" | "model"; parts: Array<{ text: string }> }> = [];
  for (const turn of history.slice(-8)) {
    const text = (turn?.text || "").trim();
    if (!text) continue;
    const role: "user" | "model" = turn.role === "model" ? "model" : "user";
    if (cleaned.length === 0 && role !== "user") {
      // Conversation history must begin with a user turn
      continue;
    }
    if (cleaned.length > 0 && cleaned[cleaned.length - 1].role === role) {
      // Merge or skip duplicate consecutive role turns
      cleaned[cleaned.length - 1].parts[0].text += `\n${text}`;
      continue;
    }
    cleaned.push({ role, parts: [{ text }] });
  }

  // Ensure history ends with a 'model' turn because we immediately append a new 'user' turn
  while (cleaned.length > 0 && cleaned[cleaned.length - 1].role === "user") {
    cleaned.pop();
  }
  return cleaned;
}

export async function processAiRequest(payload: AiRequestBody): Promise<AiHandlerResult> {
  const ai = createGeminiClient();
  if (!ai) {
    return {
      status: 500,
      body: {
        error:
          "GEMINI_API_KEY topilmadi. AI ishlashi uchun Settings > Secrets bo'limida GEMINI_API_KEY ni sozlang.",
      },
    };
  }

  const mode = payload.mode || "chat";

  if (mode === "analyze") {
    const contextText = formatAnalyticsContext(payload.analytics);
    const systemInstruction = `Siz "Nafis Qadam" bolalar rivojlantirish platformasining pedagog AI tahlilchisisiz.
Qoidalar:
1. O'zbek lotin yozuvida QISQA va ANIQ yozing (har bir izoh 1 ta qisqa gap bo'lsin, tez va lo'nda).
2. Qanday ketayotganini, eng kuchli 1-3 ta mavzuni va eng ko'p yordam kerak bo'lgan 1-3 ta mavzuni ko'rsating.
3. targetSection faqat: "lessons" | "writing" | "tales" | "games".`;

    try {
      const response = await generateWithRetryAndFallback(ai, {
        primaryTimeoutMs: 9000,
        fallbackTimeoutMs: 13000,
        contents: `Quyidagi bola ma'lumotlari asosida lo'nda AI tahlil tayyorlang:\n\n${contextText}`,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              overallLevel: {
                type: Type.STRING,
                description: "ajoyib | yaxshi | rivojlanmoqda | boshlangich",
              },
              overallSummary: {
                type: Type.STRING,
                description: "Bolaning umumiy rivojlanishi va hozirgi holati haqida 2-4 gapli aniq tahlil.",
              },
              masteredTopics: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    topicTitle: { type: Type.STRING },
                    reason: { type: Type.STRING },
                  },
                  required: ["topicTitle", "reason"],
                },
              },
              weakTopics: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    topicTitle: { type: Type.STRING },
                    difficultyReason: { type: Type.STRING },
                    howToHelp: { type: Type.STRING },
                    targetSection: { type: Type.STRING },
                  },
                  required: ["topicTitle", "difficultyReason", "howToHelp", "targetSection"],
                },
              },
              dailyPlan: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: "Bugun bajarish uchun 3 ta qisqa va qiziqarli tavsiya.",
              },
              voiceSummary: {
                type: Type.STRING,
                description: "Ovozda o'qib eshittirish uchun 2-3 gapli iliq xulosa.",
              },
            },
            required: [
              "overallLevel",
              "overallSummary",
              "masteredTopics",
              "weakTopics",
              "dailyPlan",
              "voiceSummary",
            ],
          },
        },
      });

      const rawJson = (response.text ?? "{}").trim();
      const parsed = JSON.parse(rawJson);
      return {
        status: 200,
        body: { analysis: parsed },
      };
    } catch (err) {
      return mapGeminiError(err);
    }
  }

  // mode === 'chat'
  const question = (payload.question || "").trim();
  if (!question) {
    return {
      status: 400,
      body: { error: "Savol matni bo'sh bo'lmasligi kerak." },
    };
  }

  const contextText = formatAnalyticsContext(payload.analytics);
  const systemInstruction = `Siz "Nafis AI Ustoz"siz — bolalar va ota-onalar uchun mehribon, bilimdon va sabrli sun'iy intellekt yordamchisi!
Qoidalar:
- Har qanday savolga (tabiat, ob-havo, koinot, matematika, ertaklar, tarbiya yoki bolaning o'qish natijalari) aniq, sodda, iliq va tushunarli javob bering.
- Javobni qisqa va mazmunli yozing (odatda 2-5 ta aniq gap, o'qishga oson).
- Foydalanuvchi qaysi tilda so'rasa (o'zbek, rus yoki ingliz) shu tilda javob bering (standart: chiroyli o'zbek lotin yozuvi).

Bolaning joriy ko'rsatkichlari:
${contextText}`;

  try {
    const historyTurns = normalizeChatHistory(payload.history);

    const contents = [
      ...historyTurns,
      {
        role: "user",
        parts: [{ text: question }],
      },
    ];

    const response = await generateWithRetryAndFallback(ai, {
      contents,
      config: {
        systemInstruction,
      },
    });

    const answerText = (response.text ?? "").trim();
    if (!answerText) {
      return {
        status: 500,
        body: { error: "AI javob qaytarmadi. Iltimos qaytadan urinib ko'ring." },
      };
    }

    return {
      status: 200,
      body: { answer: answerText },
    };
  } catch (err) {
    return mapGeminiError(err);
  }
}
