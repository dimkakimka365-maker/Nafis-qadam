import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  ArrowLeft,
  Volume2,
  VolumeX,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Gift,
  CheckCircle2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';
import { UserProfile } from '../../types';
import { buildSortingLevel, SortingCategory, SortingItem, SortingLevel } from '../../data/sortingGameData';
import { soundFx, speakUzbek, stopSpeech } from '../../utils/audio';
import { playAchievementVoice } from '../../utils/encouragementAudio';
import { recordTopicAttempt } from '../../utils/learningAnalytics';

interface SortingGameProps {
  onEarnStars: (stars: number) => void;
  onBack: () => void;
  userProfile?: UserProfile | null;
  onAwardGift?: () => void;
  isDualPlayer?: boolean;
}

const STORAGE_KEY_PREFIX = 'nafas_sorting_game_v1_';

const PRAISE_PHRASES = [
  (item: string, basket: string) => `Barakalla! ${item} ${basket}ga to'g'ri tushdi!`,
  (item: string, basket: string) => `Ofarin! ${item} aynan ${basket}niki!`,
  (item: string, basket: string) => `Qoyil! ${item} o'z joyini topdi!`,
  (item: string, basket: string) => `Judayam zo'r! ${item} ${basket}ga joylashdi!`,
];

export const SortingGame: React.FC<SortingGameProps> = ({
  onEarnStars,
  onBack,
  userProfile,
  onAwardGift,
  isDualPlayer = false,
}) => {
  const storageKey = `${STORAGE_KEY_PREFIX}${userProfile?.id || 'default'}`;

  const [levelIdx, setLevelIdx] = useState<number>(() => {
    if (isDualPlayer) return 0;
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.levelIdx === 'number' && parsed.levelIdx >= 0) {
          return parsed.levelIdx;
        }
      }
    } catch {
      // Ignore storage errors
    }
    return 0;
  });

  const [level, setLevel] = useState<SortingLevel>(() => buildSortingLevel(levelIdx));
  const [placedByCategory, setPlacedByCategory] = useState<Record<string, SortingItem[]>>({});
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);
  const [draggedItemId, setDraggedItemId] = useState<string | null>(null);
  const [dragOverCatId, setDragOverCatId] = useState<string | null>(null);
  const [wrongBasketId, setWrongBasketId] = useState<string | null>(null);
  const [justSortedCatId, setJustSortedCatId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ text: string; type: 'success' | 'hint' | 'neutral' } | null>(null);
  const [levelCompleted, setLevelCompleted] = useState<boolean>(false);
  const [giftEarnedThisRound, setGiftEarnedThisRound] = useState<boolean>(false);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(true);
  const [mistakesCount, setMistakesCount] = useState<number>(0);

  const completionTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Persist level progress across days
  useEffect(() => {
    if (isDualPlayer) return;
    try {
      localStorage.setItem(
        storageKey,
        JSON.stringify({
          levelIdx,
          updatedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore storage errors
    }
  }, [levelIdx, storageKey, isDualPlayer]);

  // Cleanup speech and timers on unmount
  useEffect(() => {
    return () => {
      if (completionTimerRef.current) clearTimeout(completionTimerRef.current);
      stopSpeech();
    };
  }, []);

  // Speak level prompt when level starts
  useEffect(() => {
    if (!voiceEnabled) return;
    const t = setTimeout(() => {
      speakUzbek(level.voicePrompt);
    }, 300);
    return () => clearTimeout(t);
  }, [level, voiceEnabled]);

  const placedIds = useMemo(() => {
    const ids = new Set<string>();
    (Object.values(placedByCategory) as SortingItem[][]).forEach((arr) =>
      arr.forEach((item) => ids.add(item.id))
    );
    return ids;
  }, [placedByCategory]);

  const remainingItems = useMemo(
    () => level.items.filter((item) => !placedIds.has(item.id)),
    [level.items, placedIds]
  );

  const selectedItem = useMemo(
    () => remainingItems.find((item) => item.id === selectedItemId) || null,
    [remainingItems, selectedItemId]
  );

  const totalCount = level.items.length;
  const sortedCount = placedIds.size;

  const isGiftMilestone = (idx: number) => idx === 0 || (idx + 1) % 2 === 0;

  const speakIfOn = (text: string) => {
    if (voiceEnabled) {
      speakUzbek(text);
    }
  };

  const handleToggleVoice = () => {
    soundFx.playClick();
    if (voiceEnabled) {
      stopSpeech();
      setVoiceEnabled(false);
    } else {
      setVoiceEnabled(true);
      speakUzbek(level.voicePrompt);
    }
  };

  const handleSelectItem = (item: SortingItem) => {
    if (levelCompleted) return;
    soundFx.playClick();
    setSelectedItemId((prev) => (prev === item.id ? null : item.id));
    setFeedback({
      text: `${item.emoji} ${item.name} tanlandi — endi mos savatchani bosing!`,
      type: 'neutral',
    });
    speakIfOn(item.name);
  };

  const attemptPlaceItem = (item: SortingItem, targetCategory: SortingCategory) => {
    if (levelCompleted || placedIds.has(item.id)) return;

    if (item.categoryId === targetCategory.id) {
      // Correct placement!
      const nextPlacedCount = sortedCount + 1;
      const isNowComplete = nextPlacedCount >= totalCount;

      soundFx.playStar();
      recordTopicAttempt('sorting_logic', true, `${item.name} -> ${targetCategory.title}`);
      setPlacedByCategory((prev) => ({
        ...prev,
        [targetCategory.id]: [...(prev[targetCategory.id] || []), item],
      }));
      setSelectedItemId(null);
      setDraggedItemId(null);
      setDragOverCatId(null);
      setJustSortedCatId(targetCategory.id);
      setTimeout(() => setJustSortedCatId(null), 550);

      const praiseTemplate = PRAISE_PHRASES[nextPlacedCount % PRAISE_PHRASES.length];
      const praiseText = praiseTemplate(item.name, targetCategory.voiceLabel);
      setFeedback({ text: `✅ ${praiseText}`, type: 'success' });

      if (isNowComplete) {
        // Level finished!
        setLevelCompleted(true);
        const getsGift = isGiftMilestone(levelIdx);
        setGiftEarnedThisRound(getsGift);

        soundFx.playFanfare();
        confetti({
          particleCount: getsGift ? 110 : 70,
          spread: getsGift ? 95 : 70,
          origin: { y: 0.6 },
        });
        onEarnStars(3);

        const childName = userProfile?.firstName || 'Bolajon';
        if (voiceEnabled) {
          playAchievementVoice('game', childName);
        }

        if (getsGift && onAwardGift) {
          completionTimerRef.current = setTimeout(() => {
            onAwardGift();
          }, 850);
        }
      } else {
        speakIfOn(praiseText);
      }
    } else {
      // Wrong basket -> gentle guidance
      soundFx.playGentleRetry();
      recordTopicAttempt('sorting_logic', false, `${item.name} -> ${targetCategory.title}`);
      setMistakesCount((m) => m + 1);
      setWrongBasketId(targetCategory.id);
      setTimeout(() => setWrongBasketId(null), 500);

      const hintText = `${item.name} bu savatchaga tushmaydi. Qani, boshqa savatchani sinab ko'ring!`;
      setFeedback({ text: `💡 ${hintText}`, type: 'hint' });
      speakIfOn(hintText);
    }
  };

  const handleBasketClick = (category: SortingCategory) => {
    if (levelCompleted) return;
    if (!selectedItem) {
      soundFx.playClick();
      const promptMsg = "Avval pastdagi narsalardan birini tanlang!";
      setFeedback({ text: `👆 ${promptMsg}`, type: 'neutral' });
      speakIfOn(promptMsg);
      return;
    }
    attemptPlaceItem(selectedItem, category);
  };

  const handleDragStart = (e: React.DragEvent<HTMLButtonElement>, item: SortingItem) => {
    if (levelCompleted) return;
    setDraggedItemId(item.id);
    setSelectedItemId(item.id);
    e.dataTransfer.setData('text/plain', item.id);
    e.dataTransfer.effectAllowed = 'move';
    speakIfOn(item.name);
  };

  const handleDragOver = (e: React.DragEvent<HTMLButtonElement>, catId: string) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOverCatId !== catId) {
      setDragOverCatId(catId);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLButtonElement>, category: SortingCategory) => {
    e.preventDefault();
    const droppedId = e.dataTransfer.getData('text/plain') || draggedItemId;
    setDragOverCatId(null);
    setDraggedItemId(null);
    const item = remainingItems.find((i) => i.id === droppedId);
    if (item) {
      attemptPlaceItem(item, category);
    }
  };

  const loadLevel = (targetIdx: number) => {
    if (completionTimerRef.current) clearTimeout(completionTimerRef.current);
    soundFx.playClick();
    stopSpeech();
    setLevelIdx(targetIdx);
    setLevel(buildSortingLevel(targetIdx));
    setPlacedByCategory({});
    setSelectedItemId(null);
    setDraggedItemId(null);
    setDragOverCatId(null);
    setWrongBasketId(null);
    setFeedback(null);
    setLevelCompleted(false);
    setGiftEarnedThisRound(false);
    setMistakesCount(0);
  };

  const handleNextLevel = () => {
    loadLevel(levelIdx + 1);
  };

  const handleRestartRound = () => {
    loadLevel(levelIdx);
  };

  const handleResetToBeginning = () => {
    loadLevel(0);
  };

  const handleExit = () => {
    stopSpeech();
    onBack();
  };

  const difficultyBadge =
    level.difficulty === 'oson'
      ? { label: '🟢 Oson', cls: 'bg-emerald-100 text-emerald-800 border-emerald-300' }
      : level.difficulty === 'ortacha'
      ? { label: "🟡 O'rtacha", cls: 'bg-amber-100 text-amber-800 border-amber-300' }
      : level.difficulty === 'qiyin'
      ? { label: '🔴 Qiyinroq', cls: 'bg-rose-100 text-rose-800 border-rose-300' }
      : { label: '👑 Chempion', cls: 'bg-purple-100 text-purple-800 border-purple-300' };

  const basketGridClass =
    level.categories.length === 2
      ? 'grid-cols-1 sm:grid-cols-2'
      : level.categories.length === 3
      ? 'grid-cols-1 sm:grid-cols-3'
      : 'grid-cols-2 sm:grid-cols-4';

  return (
    <div className={`${isDualPlayer ? 'w-full p-3 sm:p-4' : 'max-w-4xl mx-auto p-3.5 sm:p-6'} bg-white/95 backdrop-blur-sm rounded-[32px] border-3 border-pink-200 shadow-xl select-none`}>
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
        <div className="flex items-center gap-2">
          {!isDualPlayer && (
            <button
              onClick={handleExit}
              className="min-w-[44px] min-h-[44px] px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-black text-sm flex items-center gap-1.5 transition-transform active:scale-95 cursor-pointer"
              title="O'yinlarga qaytish"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">Orqaga</span>
            </button>
          )}

          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-pink-50 border border-pink-200 text-pink-900 font-black text-xs sm:text-sm">
            <span>🧺</span>
            <span>{levelIdx + 1}-bosqich</span>
          </div>

          <div className={`hidden xs:inline-flex px-2.5 py-1 rounded-full text-xs font-black border ${difficultyBadge.cls}`}>
            {difficultyBadge.label}
          </div>
        </div>

        {/* Gift Progress & Audio Controls */}
        <div className="flex items-center gap-2">

          <button
            onClick={() => {
              soundFx.playClick();
              speakUzbek(level.voicePrompt);
            }}
            className="min-w-[44px] min-h-[44px] px-3 py-2 rounded-2xl bg-sky-100 hover:bg-sky-200 text-sky-800 font-black text-xs sm:text-sm flex items-center gap-1.5 transition-transform active:scale-95 cursor-pointer"
            title="Vazifani qayta eshitish"
          >
            <Volume2 className="w-5 h-5" />
            <span className="hidden md:inline">Eshitish</span>
          </button>

          <button
            onClick={handleToggleVoice}
            className={`min-w-[44px] min-h-[44px] p-2.5 rounded-2xl font-black transition-transform active:scale-95 cursor-pointer ${
              voiceEnabled
                ? 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200'
                : 'bg-slate-200 text-slate-600 hover:bg-slate-300'
            }`}
            title={voiceEnabled ? "Ovozni o'chirish" : 'Ovozni yoqish'}
            aria-label={voiceEnabled ? "Ovozni o'chirish" : 'Ovozni yoqish'}
          >
            {voiceEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>

          <button
            onClick={handleRestartRound}
            className="min-w-[44px] min-h-[44px] p-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-transform active:scale-95 cursor-pointer"
            title="Shu bosqichni qayta boshlash"
            aria-label="Qayta boshlash"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Header & Progress Bar */}
      <div className="text-center my-3 sm:my-4">
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
          {level.title}
        </h2>

        {/* Progress Counter Bar */}
        <div className="max-w-md mx-auto mt-3 flex items-center gap-3">
          <div className="flex-1 h-3.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <motion.div
              className="h-full bg-gradient-to-r from-pink-500 via-amber-400 to-emerald-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${Math.round((sortedCount / totalCount) * 100)}%` }}
              transition={{ type: 'spring', stiffness: 180, damping: 20 }}
            />
          </div>
          <span className="text-xs sm:text-sm font-black text-slate-700 whitespace-nowrap">
            {sortedCount} / {totalCount}
          </span>
        </div>
      </div>

      {/* Category Baskets Grid */}
      <div className={`grid gap-3 sm:gap-4 my-4 ${basketGridClass}`}>
        {level.categories.map((cat) => {
          const placedItems = placedByCategory[cat.id] || [];
          const expectedCount = level.items.filter((i) => i.categoryId === cat.id).length;
          const isBasketFull = placedItems.length >= expectedCount;
          const isReadyTarget = Boolean(selectedItem) && !levelCompleted;
          const isHoveredDrag = dragOverCatId === cat.id;
          const isWrong = wrongBasketId === cat.id;
          const isPopping = justSortedCatId === cat.id;

          return (
            <motion.button
              key={cat.id}
              type="button"
              onClick={() => handleBasketClick(cat)}
              onDragOver={(e) => handleDragOver(e, cat.id)}
              onDragLeave={() => setDragOverCatId((prev) => (prev === cat.id ? null : prev))}
              onDrop={(e) => handleDrop(e, cat)}
              animate={
                isWrong
                  ? { x: [-8, 8, -6, 6, 0] }
                  : isPopping
                  ? { scale: [1, 1.07, 1] }
                  : { x: 0, scale: isHoveredDrag ? 1.04 : 1 }
              }
              transition={{ duration: 0.35 }}
              style={{
                boxShadow: `0 8px 0 ${cat.shadowHex}, 0 12px 20px rgba(0,0,0,0.14)`,
                borderColor: cat.borderHex,
              }}
              className={`relative rounded-[26px] p-3.5 sm:p-4 bg-gradient-to-b ${cat.bgGradient} border-3 flex flex-col items-center justify-between min-h-[145px] sm:min-h-[168px] text-white transition-all cursor-pointer ${
                isHoveredDrag
                  ? 'ring-4 ring-yellow-300 brightness-110'
                  : isReadyTarget && !isBasketFull
                  ? 'ring-4 ring-white/80 hover:brightness-105'
                  : ''
              }`}
            >
              {/* Glossy highlight */}
              <div className="absolute inset-x-4 top-1.5 h-2.5 rounded-full bg-white/30 pointer-events-none" />

              {/* Top Row: Category Title & Count */}
              <div className="w-full flex items-center justify-between gap-1.5 z-10">
                <span className="font-black text-sm sm:text-base tracking-tight drop-shadow-xs text-left leading-tight">
                  {cat.title}
                </span>
                <span className="px-2 py-0.5 rounded-full bg-white/90 text-slate-900 font-black text-xs shadow-xs shrink-0 flex items-center gap-1">
                  {isBasketFull && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />}
                  {placedItems.length}/{expectedCount}
                </span>
              </div>

              {/* Center Icon or Sorted Items */}
              <div className="w-full flex-1 flex flex-col items-center justify-center my-2 z-10">
                {placedItems.length === 0 ? (
                  <div className="flex flex-col items-center">
                    <span className="text-4xl sm:text-5xl drop-shadow-md">{cat.emoji}</span>
                  </div>
                ) : (
                  <div className="flex flex-wrap items-center justify-center gap-1.5 w-full bg-white/25 rounded-2xl p-2 min-h-[64px] border border-white/40">
                    <AnimatePresence>
                      {placedItems.map((item) => (
                        <motion.div
                          key={item.id}
                          initial={{ scale: 0, rotate: -15 }}
                          animate={{ scale: 1, rotate: 0 }}
                          transition={{ type: 'spring', stiffness: 320, damping: 18 }}
                          className="px-2 py-1 rounded-xl bg-white/95 text-slate-900 shadow-xs flex items-center gap-1 text-xs font-black"
                          title={item.name}
                        >
                          <span className="text-xl sm:text-2xl leading-none">{item.emoji}</span>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}
              </div>

              {/* Drop invitation strip when item selected */}
              {isReadyTarget && !isBasketFull && (
                <div className="text-[11px] font-black bg-white text-slate-900 px-3 py-0.5 rounded-full shadow-xs animate-pulse">
                  ⬇️ Shu yerga
                </div>
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Live Feedback Strip */}
      <AnimatePresence mode="wait">
        {feedback && (
          <motion.div
            key={feedback.text}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            className={`max-w-xl mx-auto px-4 py-2.5 rounded-2xl text-center font-black text-sm sm:text-base border-2 shadow-xs mb-4 ${
              feedback.type === 'success'
                ? 'bg-emerald-50 text-emerald-900 border-emerald-300'
                : feedback.type === 'hint'
                ? 'bg-amber-50 text-amber-900 border-amber-300'
                : 'bg-sky-50 text-sky-900 border-sky-200'
            }`}
          >
            {feedback.text}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Remaining Mixed Items Area OR Level Completed Panel */}
      {!levelCompleted ? (
        <div className="bg-slate-50/90 rounded-[28px] p-4 sm:p-5 border-2 border-dashed border-slate-300">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs sm:text-sm font-black text-slate-600 uppercase tracking-wide flex items-center gap-1.5">
              <span>✨</span>
              <span>Ajratiladigan narsalar ({remainingItems.length} ta qoldi)</span>
            </span>
            {selectedItem && (
              <span className="text-xs font-black text-pink-600 bg-pink-100 px-2.5 py-1 rounded-full">
                Tanlandi: {selectedItem.emoji} {selectedItem.name}
              </span>
            )}
          </div>

          <div className={`grid gap-2.5 sm:gap-3 ${isDualPlayer ? 'grid-cols-3 sm:grid-cols-4' : 'grid-cols-3 sm:grid-cols-4 md:grid-cols-6'}`}>
            <AnimatePresence>
              {remainingItems.map((item) => {
                const isSelected = selectedItemId === item.id;
                return (
                  <motion.button
                    key={item.id}
                    layout
                    initial={{ scale: 0.85, opacity: 0 }}
                    animate={{ scale: isSelected ? 1.06 : 1, opacity: 1 }}
                    exit={{ scale: 0.4, opacity: 0 }}
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.94 }}
                    draggable
                    onDragStart={(e) =>
                      handleDragStart(e as unknown as React.DragEvent<HTMLButtonElement>, item)
                    }
                    onClick={() => handleSelectItem(item)}
                    className={`min-h-[96px] sm:min-h-[108px] p-2.5 rounded-2xl border-3 flex flex-col items-center justify-center gap-1.5 shadow-sm transition-colors cursor-grab active:cursor-grabbing ${
                      isSelected
                        ? 'bg-amber-50 border-amber-400 ring-4 ring-amber-300 shadow-lg'
                        : 'bg-white border-slate-200 hover:border-pink-300 hover:bg-pink-50/40'
                    }`}
                  >
                    <span className="text-4xl sm:text-5xl leading-none drop-shadow-xs">
                      {item.emoji}
                    </span>
                    <span className="text-[11px] sm:text-xs font-black text-slate-800 leading-tight text-center line-clamp-2">
                      {item.name}
                    </span>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ scale: 0.92, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="rounded-[28px] p-5 sm:p-7 bg-gradient-to-br from-emerald-50 via-amber-50 to-pink-50 border-3 border-emerald-300 text-center shadow-lg"
        >
          <div className="text-5xl mb-2">{giftEarnedThisRound ? '🎁' : '🏆'}</div>
          <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
            Barakalla, {userProfile?.firstName || 'Bolajon'}!
          </h3>
          <p className="text-sm sm:text-base font-bold text-slate-600 mt-1">
            Barcha {totalCount} ta narsani to&apos;g&apos;ri joyiga qo&apos;ydingiz!{' '}
            {mistakesCount === 0 ? 'Bitta ham xatosiz — super!' : 'Ajoyib harakat!'} +3 ⭐
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 mt-5">
            <button
              onClick={handleNextLevel}
              className="min-h-[50px] px-7 py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 via-rose-500 to-orange-500 hover:brightness-105 text-white font-black text-base sm:text-lg inline-flex items-center gap-2 shadow-xl ring-4 ring-pink-200 transition-transform active:scale-95 cursor-pointer"
            >
              <span>Keyingi bosqich ({levelIdx + 2})</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            {giftEarnedThisRound && onAwardGift && (
              <button
                onClick={() => {
                  soundFx.playFanfare();
                  onAwardGift();
                }}
                className="min-h-[50px] px-6 py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 to-orange-500 hover:brightness-105 text-white font-black text-base inline-flex items-center gap-2 shadow-lg ring-4 ring-amber-200 transition-transform active:scale-95 cursor-pointer"
              >
                <Gift className="w-5 h-5" />
                <span>Sovg&apos;ani Ochish</span>
              </button>
            )}

            {levelIdx > 0 && (
              <button
                onClick={handleResetToBeginning}
                className="min-h-[48px] px-4 py-3 rounded-2xl bg-white hover:bg-slate-100 text-slate-700 border-2 border-slate-200 font-black text-sm inline-flex items-center gap-1.5 transition-transform active:scale-95 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-500" />
                <span>1-bosqichdan</span>
              </button>
            )}
          </div>
        </motion.div>
      )}
    </div>
  );
};
