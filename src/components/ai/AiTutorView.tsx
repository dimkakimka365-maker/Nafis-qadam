import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Sparkles,
  Brain,
  MessageCircle,
  Send,
  Volume2,
  VolumeX,
  RefreshCw,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Lightbulb,
  BookOpen,
  Compass,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SectionType, UserProfile } from '../../types';
import {
  AnalyticsSnapshot,
  buildAnalyticsSnapshot,
  ComputedTopicStat,
} from '../../utils/learningAnalytics';
import { soundFx, speakUzbek, stopSpeech } from '../../utils/audio';

interface AiTutorViewProps {
  userProfile: UserProfile | null;
  totalStars: number;
  totalGifts: number;
  onNavigateSection: (section: SectionType) => void;
}

interface AiAnalysisResult {
  overallLevel: 'ajoyib' | 'yaxshi' | 'rivojlanmoqda' | 'boshlangich' | string;
  overallSummary: string;
  masteredTopics: Array<{ topicTitle: string; reason: string }>;
  weakTopics: Array<{
    topicTitle: string;
    difficultyReason: string;
    howToHelp: string;
    targetSection: string;
  }>;
  dailyPlan: string[];
  voiceSummary: string;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  error?: boolean;
  retryQuestion?: string;
}

const QUICK_QUESTIONS = [
  "Bolam hozir qanday ketyapti va qaysi mavzularni bilmayapti?",
  "Bugun qaysi dars yoki o'yinni qilsak foydali bo'ladi?",
  "Nega osmon ko'k rangda bo'ladi? Bolaga sodda tushuntir",
  "Bolajon uchun qiziqarli topishmoq aytib ber!",
  "Qo'shish va ayirishni bolaga qanday oson tushuntiramiz?",
  "Koinotda nechta sayyora bor va eng kattasi qaysi?",
];

function sanitizeTargetSection(raw?: string): SectionType {
  if (raw === 'lessons' || raw === 'writing' || raw === 'tales' || raw === 'games') {
    return raw;
  }
  return 'games';
}

function getSectionLabel(section: SectionType): string {
  switch (section) {
    case 'lessons':
      return 'Rasmlar';
    case 'writing':
      return 'Harf & Son';
    case 'tales':
      return 'Ertaklar';
    default:
      return "O'yinlar";
  }
}

export const AiTutorView: React.FC<AiTutorViewProps> = ({
  userProfile,
  totalStars,
  totalGifts,
  onNavigateSection,
}) => {
  const [activeTab, setActiveTab] = useState<'analyze' | 'chat'>('analyze');
  const [snapshot, setSnapshot] = useState<AnalyticsSnapshot>(() =>
    buildAnalyticsSnapshot(userProfile, totalStars, totalGifts)
  );

  // Analysis state
  const [analysis, setAnalysis] = useState<AiAnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analyzeError, setAnalyzeError] = useState<string | null>(null);
  const hasAutoAnalyzedRef = useRef<boolean>(false);

  // Chat state
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    {
      id: 'welcome',
      role: 'model',
      text: `Assalomu alaykum, ${userProfile?.firstName || 'Bolajon'} va aziz ota-onalar! Men Nafis AI Ustozman. Bolaning o'qish natijalarini tahlil qilib beraman hamda istalgan savolingizga (matematika, tabiat, ertaklar, tarbiya yoki dunyo sirlari) javob beraman. Savolingizni yozing!`,
    },
  ]);
  const [inputText, setInputText] = useState<string>('');
  const [isSending, setIsSending] = useState<boolean>(false);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Refresh snapshot when mounted or profile/stars change
  useEffect(() => {
    setSnapshot(buildAnalyticsSnapshot(userProfile, totalStars, totalGifts));
  }, [userProfile, totalStars, totalGifts]);

  useEffect(() => {
    return () => {
      stopSpeech();
    };
  }, []);

  useEffect(() => {
    if (activeTab === 'chat') {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, activeTab]);

  const categorizedStats = useMemo(() => {
    const mastered = snapshot.topics.filter((t) => t.status === 'mastered');
    const needsPractice = snapshot.topics.filter((t) => t.status === 'needs_practice');
    const developing = snapshot.topics.filter((t) => t.status === 'developing');
    const notStarted = snapshot.topics.filter((t) => t.status === 'not_started');
    return { mastered, needsPractice, developing, notStarted };
  }, [snapshot]);

  const postAiJson = async (body: Record<string, unknown>, timeoutMs = 22000) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const res = await fetch('/api/ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify(body),
      });
      const rawText = await res.text();
      let parsed: any = {};
      try {
        parsed = rawText ? JSON.parse(rawText) : {};
      } catch {
        parsed = {
          error: res.ok
            ? "Serverdan noto'g'ri javob keldi."
            : `Server xatoligi (${res.status}). Iltimos qayta urinib ko'ring.`,
        };
      }
      return { ok: res.ok, status: res.status, data: parsed };
    } finally {
      clearTimeout(timer);
    }
  };

  const handleRunAnalysis = async (freshSnapshot?: AnalyticsSnapshot) => {
    const dataToSend = freshSnapshot || buildAnalyticsSnapshot(userProfile, totalStars, totalGifts);
    setSnapshot(dataToSend);
    setIsAnalyzing(true);
    setAnalyzeError(null);

    try {
      const { ok, data } = await postAiJson(
        {
          mode: 'analyze',
          analytics: dataToSend,
        },
        40000
      );
      if (!ok || data?.error) {
        setAnalyzeError(data?.error || "AI tahlilini olishda xatolik yuz berdi.");
        return;
      }
      if (data?.analysis) {
        setAnalysis(data.analysis as AiAnalysisResult);
      } else {
        setAnalyzeError("AI tahlil natijasi bo'sh qaytdi.");
      }
    } catch (err: any) {
      if (err?.name === 'AbortError') {
        setAnalyzeError("AI javobi juda uzoq kutildi. Iltimos qayta urinib ko'ring.");
      } else {
        setAnalyzeError("Server bilan bog'lanishda xatolik yuz berdi. Internetni tekshiring.");
      }
    } finally {
      setIsAnalyzing(false);
    }
  };

  // Trigger initial AI analysis automatically when opening the tab
  useEffect(() => {
    if (!hasAutoAnalyzedRef.current) {
      hasAutoAnalyzedRef.current = true;
      handleRunAnalysis(snapshot);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleSpeakText = async (text: string) => {
    soundFx.playClick();
    if (isSpeaking) {
      stopSpeech();
      setIsSpeaking(false);
      return;
    }
    setIsSpeaking(true);
    try {
      await speakUzbek(text);
    } finally {
      setIsSpeaking(false);
    }
  };

  const handleSendQuestion = async (customText?: string) => {
    const q = (customText ?? inputText).trim();
    if (!q || isSending) return;

    soundFx.playClick();
    if (!customText) setInputText('');

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: q,
    };

    const historyForApi = messages
      .filter((m) => !m.error && m.id !== 'welcome')
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setIsSending(true);

    const latestSnapshot = buildAnalyticsSnapshot(userProfile, totalStars, totalGifts);

    try {
      const { ok, data } = await postAiJson({
        mode: 'chat',
        question: q,
        history: historyForApi,
        analytics: latestSnapshot,
      });

      if (!ok || data?.error) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: 'model',
            text: data?.error || "Kechirasiz, javob berishda xatolik yuz berdi.",
            error: true,
            retryQuestion: q,
          },
        ]);
        return;
      }

      const answer = data?.answer || "Savolingizni yana bir bor yozib ko'ring.";
      setMessages((prev) => [
        ...prev,
        {
          id: `m-${Date.now()}`,
          role: 'model',
          text: answer,
        },
      ]);
      soundFx.playSuccess();
    } catch (err: any) {
      const timeoutMsg =
        err?.name === 'AbortError'
          ? "AI javobi biroz kechikdi. Iltimos savolni qayta yuboring!"
          : "Serverga ulanib bo'lmadi. Iltimos qaytadan urinib ko'ring.";
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: 'model',
          text: timeoutMsg,
          error: true,
          retryQuestion: q,
        },
      ]);
    } finally {
      setIsSending(false);
    }
  };

  const renderTopicBadge = (topic: ComputedTopicStat) => {
    if (topic.status === 'mastered') {
      return (
        <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 text-[11px] font-black">
          ✅ Yaxshi biladi
        </span>
      );
    }
    if (topic.status === 'needs_practice') {
      return (
        <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 border border-rose-200 text-[11px] font-black">
          ⚠️ Mashq kerak
        </span>
      );
    }
    if (topic.status === 'developing') {
      return (
        <span className="px-2 py-0.5 rounded-full bg-sky-100 text-sky-800 border border-sky-200 text-[11px] font-black">
          🌱 O&apos;rganmoqda
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 border border-slate-200 text-[11px] font-black">
        💡 Hali kirilmagan
      </span>
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-5 pb-12 select-none">
      {/* Hero Banner & Tab Switcher */}
      <div className="bg-white/95 backdrop-blur-md rounded-[30px] p-4 sm:p-6 border-3 border-cyan-200 shadow-xl mb-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-gradient-to-br from-cyan-400 via-sky-500 to-indigo-600 flex items-center justify-center text-3xl sm:text-4xl shadow-lg border-2 border-white shrink-0">
              🤖
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
                  Nafis AI Ustoz &amp; Tahlilchi
                </h1>
                <span className="px-2.5 py-0.5 rounded-full bg-cyan-100 text-cyan-800 border border-cyan-200 text-xs font-black">
                  {snapshot.childName} ({snapshot.childAge} yosh)
                </span>
              </div>
              <p className="text-xs sm:text-sm font-bold text-slate-500 mt-0.5">
                Bolaning o&apos;zlashtirish darajasini aniqlaydi va barcha savollarga javob beradi
              </p>
            </div>
          </div>

          {/* 3D Sub-Tab Switcher */}
          <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200">
            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab('analyze');
              }}
              className={`min-h-[44px] px-4 py-2 rounded-xl font-black text-xs sm:text-sm flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'analyze'
                  ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
              }`}
            >
              <Brain className="w-4 h-4" />
              <span>Bola Tahlili</span>
            </button>

            <button
              onClick={() => {
                soundFx.playClick();
                setActiveTab('chat');
              }}
              className={`min-h-[44px] px-4 py-2 rounded-xl font-black text-xs sm:text-sm flex items-center gap-1.5 transition-all cursor-pointer ${
                activeTab === 'chat'
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-md'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/70'
              }`}
            >
              <MessageCircle className="w-4 h-4" />
              <span>Savol-Javob (AI)</span>
            </button>
          </div>
        </div>
      </div>

      {/* TAB 1: BOLA TAHLILI */}
      {activeTab === 'analyze' && (
        <div className="space-y-5">
          {/* Quick Snapshot Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white/95 rounded-2xl p-3.5 border-2 border-emerald-200 shadow-sm">
              <div className="text-xs font-extrabold text-emerald-700">Yaxshi o&apos;zlashtirdi</div>
              <div className="text-2xl font-black text-slate-900 mt-0.5">
                {categorizedStats.mastered.length} ta mavzu
              </div>
            </div>
            <div className="bg-white/95 rounded-2xl p-3.5 border-2 border-rose-200 shadow-sm">
              <div className="text-xs font-extrabold text-rose-700">Yordam / Mashq kerak</div>
              <div className="text-2xl font-black text-slate-900 mt-0.5">
                {categorizedStats.needsPractice.length} ta mavzu
              </div>
            </div>
            <div className="bg-white/95 rounded-2xl p-3.5 border-2 border-amber-200 shadow-sm">
              <div className="text-xs font-extrabold text-amber-700">Yulduz &amp; Sovg&apos;a</div>
              <div className="text-2xl font-black text-slate-900 mt-0.5">
                ⭐ {snapshot.totalStars} · 🎁 {snapshot.totalGifts}
              </div>
            </div>
            <div className="bg-white/95 rounded-2xl p-3.5 border-2 border-sky-200 shadow-sm">
              <div className="text-xs font-extrabold text-sky-700">Ertak &amp; Kartalar</div>
              <div className="text-2xl font-black text-slate-900 mt-0.5">
                📚 {snapshot.completedTalesCount} · 🖼️ {snapshot.studiedCardsCount}
              </div>
            </div>
          </div>

          {/* AI Generated Report Card */}
          <div className="bg-white/95 backdrop-blur-md rounded-[28px] p-4 sm:p-6 border-3 border-indigo-200 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100">
              <div className="flex items-center gap-2.5">
                <Sparkles className="w-6 h-6 text-indigo-600" />
                <h2 className="text-lg sm:text-xl font-black text-slate-900">
                  AI Pedagog Tahlili va Tavsiyalar
                </h2>
              </div>

              <div className="flex items-center gap-2">
                {analysis?.voiceSummary && (
                  <button
                    onClick={() => handleSpeakText(analysis.voiceSummary)}
                    className={`min-h-[44px] px-3.5 py-2 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-1.5 transition-transform active:scale-95 cursor-pointer ${
                      isSpeaking
                        ? 'bg-rose-100 text-rose-800 border border-rose-300'
                        : 'bg-sky-100 hover:bg-sky-200 text-sky-800 border border-sky-200'
                    }`}
                  >
                    {isSpeaking ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                    <span>{isSpeaking ? "To'xtatish" : 'Ovozda eshitish'}</span>
                  </button>
                )}

                <button
                  onClick={() => {
                    soundFx.playClick();
                    handleRunAnalysis();
                  }}
                  disabled={isAnalyzing}
                  className="min-h-[44px] px-4 py-2 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:brightness-105 disabled:opacity-60 text-white font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-md transition-transform active:scale-95 cursor-pointer"
                >
                  <RefreshCw className={`w-4 h-4 ${isAnalyzing ? 'animate-spin' : ''}`} />
                  <span>{isAnalyzing ? 'Tahlil qilinmoqda...' : 'AI Tahlilini Yangilash'}</span>
                </button>
              </div>
            </div>

            {isAnalyzing && !analysis && (
              <div className="py-10 text-center space-y-3">
                <div className="inline-flex w-14 h-14 rounded-2xl bg-indigo-100 text-indigo-600 items-center justify-center animate-pulse">
                  <Brain className="w-8 h-8" />
                </div>
                <p className="text-base font-black text-slate-800">
                  {snapshot.childName}ning barcha natijalari tahlil qilinmoqda...
                </p>
                <p className="text-xs font-bold text-slate-500">
                  Yaxshi bilgan va mashq kerak bo&apos;lgan mavzular aniqlanmoqda
                </p>
              </div>
            )}

            {analyzeError && (
              <div className="mt-4 p-4 rounded-2xl bg-rose-50 border-2 border-rose-200 text-rose-900 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <p className="text-sm font-bold">{analyzeError}</p>
                </div>
                <button
                  onClick={() => handleRunAnalysis()}
                  className="px-4 py-2 rounded-xl bg-rose-600 text-white font-black text-xs shrink-0 cursor-pointer"
                >
                  Qayta urinish
                </button>
              </div>
            )}

            {analysis && (
              <div className="mt-4 space-y-5">
                {/* Overall Summary Box */}
                <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-indigo-50 via-sky-50 to-cyan-50 border-2 border-indigo-200">
                  <div className="flex items-center gap-2 mb-1.5">
                    <Compass className="w-5 h-5 text-indigo-600" />
                    <span className="text-sm font-black text-indigo-900 uppercase tracking-wide">
                      Umumiy holat: {analysis.overallLevel}
                    </span>
                  </div>
                  <p className="text-sm sm:text-base font-bold text-slate-800 leading-relaxed">
                    {analysis.overallSummary}
                  </p>
                </div>

                {/* Two Columns: Mastered vs Weak/Needs Practice */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Mastered */}
                  <div className="p-4 rounded-2xl bg-emerald-50/80 border-2 border-emerald-200">
                    <h3 className="text-base font-black text-emerald-900 flex items-center gap-2 mb-3">
                      <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                      <span>Yaxshi o&apos;zlashtirgan mavzulari</span>
                    </h3>
                    {analysis.masteredTopics.length === 0 ? (
                      <p className="text-xs font-bold text-emerald-800/80">
                        Hozircha bir nechta mashq bajarilgach kuchli mavzular bu yerda ko&apos;rinadi.
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {analysis.masteredTopics.map((item, idx) => (
                          <div
                            key={idx}
                            className="p-3 rounded-xl bg-white border border-emerald-200 shadow-xs"
                          >
                            <div className="font-black text-sm text-emerald-950">
                              ✅ {item.topicTitle}
                            </div>
                            <p className="text-xs font-bold text-slate-600 mt-0.5">
                              {item.reason}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Weak / Needs Practice */}
                  <div className="p-4 rounded-2xl bg-amber-50/90 border-2 border-amber-200">
                    <h3 className="text-base font-black text-amber-950 flex items-center gap-2 mb-3">
                      <AlertTriangle className="w-5 h-5 text-amber-600" />
                      <span>Qiynalayotgan / Bilmayotgan mavzulari</span>
                    </h3>
                    {analysis.weakTopics.length === 0 ? (
                      <p className="text-xs font-bold text-amber-900/80">
                        Ajoyib! Hozircha muammoli mavzular aniqlanmadi.
                      </p>
                    ) : (
                      <div className="space-y-2.5">
                        {analysis.weakTopics.map((item, idx) => {
                          const targetSec = sanitizeTargetSection(item.targetSection);
                          return (
                            <div
                              key={idx}
                              className="p-3 rounded-xl bg-white border border-amber-200 shadow-xs"
                            >
                              <div className="flex items-start justify-between gap-2">
                                <span className="font-black text-sm text-slate-900">
                                  🎯 {item.topicTitle}
                                </span>
                                <button
                                  onClick={() => {
                                    soundFx.playClick();
                                    onNavigateSection(targetSec);
                                  }}
                                  className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-black text-[11px] flex items-center gap-1 shrink-0 cursor-pointer"
                                >
                                  <span>{getSectionLabel(targetSec)}</span>
                                  <ArrowRight className="w-3 h-3" />
                                </button>
                              </div>
                              <p className="text-xs font-bold text-rose-700 mt-1">
                                {item.difficultyReason}
                              </p>
                              <p className="text-xs font-bold text-slate-600 mt-1">
                                💡 {item.howToHelp}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>

                {/* Daily Plan */}
                {analysis.dailyPlan && analysis.dailyPlan.length > 0 && (
                  <div className="p-4 rounded-2xl bg-purple-50/80 border-2 border-purple-200">
                    <h3 className="text-sm sm:text-base font-black text-purple-950 flex items-center gap-2 mb-2.5">
                      <Lightbulb className="w-5 h-5 text-purple-600" />
                      <span>Bugungi mashg&apos;ulot rejasi</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                      {analysis.dailyPlan.map((step, idx) => (
                        <div
                          key={idx}
                          className="p-3 rounded-xl bg-white border border-purple-200 text-xs sm:text-sm font-bold text-slate-800 flex items-start gap-2"
                        >
                          <span className="w-6 h-6 rounded-full bg-purple-600 text-white font-black text-xs flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <span>{step}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* All 9 Topics Live Mastery Breakdown */}
          <div className="bg-white/95 backdrop-blur-md rounded-[28px] p-4 sm:p-6 border-2 border-slate-200 shadow-md">
            <h3 className="text-base sm:text-lg font-black text-slate-900 mb-3 flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-sky-600" />
              <span>Barcha mavzular bo&apos;yicha aniq ko&apos;rsatkichlar</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {snapshot.topics.map((topic) => (
                <button
                  key={topic.topicId}
                  onClick={() => {
                    soundFx.playClick();
                    onNavigateSection(topic.section);
                  }}
                  className="text-left p-3.5 rounded-2xl bg-slate-50 hover:bg-sky-50/70 border-2 border-slate-200 hover:border-sky-300 transition-all cursor-pointer flex flex-col justify-between gap-2"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="text-2xl">{topic.emoji}</span>
                      <span className="font-black text-sm text-slate-900 leading-tight">
                        {topic.title}
                      </span>
                    </div>
                    {renderTopicBadge(topic)}
                  </div>

                  <div>
                    <div className="flex items-center justify-between text-[11px] font-bold text-slate-500 mb-1">
                      <span>
                        {topic.attempts > 0
                          ? `${topic.correct} to'g'ri / ${topic.attempts} urinish`
                          : 'Hali mashq qilinmagan'}
                      </span>
                      <span className="font-black text-slate-700">
                        {topic.attempts > 0 ? `${topic.accuracyPct}%` : '—'}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-200 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          topic.status === 'mastered'
                            ? 'bg-emerald-500'
                            : topic.status === 'needs_practice'
                            ? 'bg-rose-500'
                            : topic.status === 'developing'
                            ? 'bg-sky-500'
                            : 'bg-slate-300'
                        }`}
                        style={{ width: `${topic.attempts > 0 ? Math.max(8, topic.accuracyPct) : 0}%` }}
                      />
                    </div>
                    {topic.recentMistakes.length > 0 && (
                      <p className="text-[11px] font-bold text-rose-600 mt-1.5 line-clamp-1">
                        Qiynalgan joyi: {topic.recentMistakes.slice(-2).join(', ')}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: UNIVERSAL AI CHAT */}
      {activeTab === 'chat' && (
        <div className="bg-white/95 backdrop-blur-md rounded-[28px] border-3 border-purple-200 shadow-xl overflow-hidden flex flex-col h-[620px] sm:h-[640px]">
          {/* Quick Suggested Questions */}
          <div className="p-3 sm:p-4 bg-gradient-to-r from-purple-50 to-indigo-50 border-b border-purple-100">
            <p className="text-xs font-black text-purple-900 mb-2">
              ✨ Tezkor savollar (istalganini bosing yoki pastga o&apos;zingiz yozing):
            </p>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {QUICK_QUESTIONS.map((qText, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSendQuestion(qText)}
                  disabled={isSending}
                  className="shrink-0 px-3 py-1.5 rounded-full bg-white hover:bg-purple-100 border border-purple-200 text-purple-900 text-xs font-bold shadow-xs transition-colors cursor-pointer"
                >
                  {qText}
                </button>
              ))}
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-3.5 sm:p-5 space-y-3 bg-slate-50/60">
            <AnimatePresence>
              {messages.map((msg) => {
                const isUser = msg.role === 'user';
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[88%] sm:max-w-[78%] rounded-2xl px-4 py-3 shadow-sm ${
                        isUser
                          ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-br-xs'
                          : msg.error
                          ? 'bg-rose-50 border-2 border-rose-200 text-rose-900 rounded-bl-xs'
                          : 'bg-white border-2 border-slate-200 text-slate-800 rounded-bl-xs'
                      }`}
                    >
                      <div className="flex items-start gap-2">
                        {!isUser && <span className="text-xl shrink-0 mt-0.5">🤖</span>}
                        <p className="text-sm sm:text-base font-bold whitespace-pre-wrap leading-relaxed">
                          {msg.text}
                        </p>
                      </div>

                      {!isUser && !msg.error && (
                        <div className="mt-2 pt-1.5 border-t border-slate-100 flex justify-end">
                          <button
                            onClick={() => handleSpeakText(msg.text)}
                            className="px-2.5 py-1 rounded-lg bg-sky-50 hover:bg-sky-100 text-sky-700 text-xs font-black flex items-center gap-1 cursor-pointer"
                          >
                            <Volume2 className="w-3.5 h-3.5" />
                            <span>Ovozli eshitish</span>
                          </button>
                        </div>
                      )}

                      {msg.error && msg.retryQuestion && (
                        <div className="mt-2 pt-1.5 border-t border-rose-200 flex justify-end">
                          <button
                            onClick={() => {
                              setMessages((prev) => prev.filter((m) => m.id !== msg.id));
                              handleSendQuestion(msg.retryQuestion);
                            }}
                            disabled={isSending}
                            className="px-3 py-1 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-black flex items-center gap-1 cursor-pointer"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                            <span>Qayta so&apos;rash</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            {isSending && (
              <div className="flex justify-start">
                <div className="px-4 py-3 rounded-2xl bg-white border-2 border-purple-200 text-purple-800 font-bold text-sm flex items-center gap-2 shadow-xs">
                  <span className="animate-bounce">🤖</span>
                  <span>AI Ustoz o&apos;ylamoqda...</span>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendQuestion();
            }}
            className="p-3 sm:p-4 bg-white border-t-2 border-slate-100 flex items-center gap-2.5"
          >
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Istalgan savolingizni yozing (masalan: Nega yomg'ir yog'adi?)"
              className="flex-1 min-h-[48px] px-4 py-2.5 rounded-2xl bg-slate-50 border-2 border-slate-200 focus:border-purple-400 focus:bg-white outline-none text-sm sm:text-base font-bold text-slate-900"
            />
            <button
              type="submit"
              disabled={!inputText.trim() || isSending}
              className="min-h-[48px] px-5 py-2.5 rounded-2xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:brightness-105 disabled:opacity-50 text-white font-black text-sm flex items-center gap-1.5 shadow-md transition-transform active:scale-95 cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Yuborish</span>
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
