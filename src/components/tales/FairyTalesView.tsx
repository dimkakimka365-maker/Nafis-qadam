import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Square,
  Volume2,
  Headphones,
  Award,
  BookMarked,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import confetti from 'canvas-confetti';
import {
  FAIRY_TALES,
  FairyTale,
  TaleDifficulty,
  TaleLang,
  TaleGlossaryWord,
} from '../../data/fairyTalesData';
import { soundFx, speakLanguage, stopSpeech } from '../../utils/audio';
import { recordTopicAttempt } from '../../utils/learningAnalytics';

interface FairyTalesViewProps {
  onEarnStars: (amount: number) => void;
  onTaskProgress?: () => void;
  onAwardGift?: () => void;
  onBack?: () => void;
  userAge?: number;
}

type BookStage = 'library' | 'cover' | 'opening' | 'open';
type ReadingMode = 'self' | 'auto_voice';

const STORAGE_READ_TALES_KEY = 'nafas_read_tales_v1';
const STORAGE_TALE_LANG_KEY = 'nafas_tale_lang_v1';

const UI_TEXT: Record<
  TaleLang,
  {
    sectionTitle: string;
    sectionSubtitle: string;
    allFilter: string;
    easyFilter: string;
    hardFilter: string;
    readCountLabel: string;
    pagesLabel: string;
    minLabel: string;
    openBookBtn: string;
    readAgainBtn: string;
    completedTag: string;
    backToLibrary: string;
    closeBook: string;
    selfReadMode: string;
    autoVoiceMode: string;
    stopVoiceMode: string;
    listeningNow: string;
    speedSlow: string;
    speedNormal: string;
    vocabTitle: string;
    vocabHint: string;
    moralTitle: string;
    prevPage: string;
    nextPage: string;
    finishTale: string;
    pageWord: string;
    tapSentenceHint: string;
    finishCongrats: string;
    backHome: string;
    coverChooseHint: string;
    coverReadSelfDesc: string;
    coverListenAutoDesc: string;
  }
> = {
  uz: {
    sectionTitle: 'Ertaklar',
    sectionSubtitle: '',
    allFilter: 'Barchasi',
    easyFilter: 'Kichiklarga',
    hardFilter: 'Kattalarga',
    readCountLabel: '',
    pagesLabel: 'bet',
    minLabel: 'daq',
    openBookBtn: 'Ochish',
    readAgainBtn: "Qayta o'qish",
    completedTag: "O'qildi",
    backToLibrary: 'Ertaklar',
    closeBook: 'Yopish',
    selfReadMode: "O'zim o'qiyman",
    autoVoiceMode: 'Ovozli',
    stopVoiceMode: "To'xtatish",
    listeningNow: "O'qilmoqda...",
    speedSlow: 'Sekin',
    speedNormal: 'Ravon',
    vocabTitle: "Lug'at",
    vocabHint: '',
    moralTitle: 'Xulosa',
    prevPage: 'Oldingi',
    nextPage: 'Keyingi',
    finishTale: 'Tugatish (+3 ⭐)',
    pageWord: 'bet',
    tapSentenceHint: '',
    finishCongrats: "Barakalla! Ertakni tugatdingiz va 3 ta yulduzcha oldingiz!",
    backHome: 'Orqaga',
    coverChooseHint: 'Tanlang:',
    coverReadSelfDesc: "O'zingiz varaqlang",
    coverListenAutoDesc: "Kitob o'zi o'qiydi",
  },
  ru: {
    sectionTitle: 'Библиотека Узбекских Сказок',
    sectionSubtitle:
      'Листайте настоящую сказочную книгу — а если не хочется читать самому, включите голосовой режим, и книга сама прочтёт и перевернёт страницы!',
    allFilter: 'Все книги',
    easyFilter: 'Для малышей (Лёгкие)',
    hardFilter: 'Для старших (Сложные)',
    readCountLabel: 'Прочитано книг:',
    pagesLabel: 'стр.',
    minLabel: 'мин',
    openBookBtn: 'Открыть книгу',
    readAgainBtn: 'Перечитать',
    completedTag: 'Прочитано',
    backToLibrary: 'В библиотеку',
    closeBook: 'Закрыть книгу',
    selfReadMode: 'Читаю сам',
    autoVoiceMode: 'Пусть читает вслух',
    stopVoiceMode: 'Остановить голос',
    listeningNow: 'Книга читает вслух...',
    speedSlow: 'Медленно',
    speedNormal: 'Обычно',
    vocabTitle: 'Словарь сложных слов',
    vocabHint: 'Нажмите на слово, чтобы услышать его значение',
    moralTitle: 'Мудрость сказки',
    prevPage: 'Предыдущая',
    nextPage: 'Следующая',
    finishTale: 'Завершить книгу (+3 ⭐)',
    pageWord: 'стр.',
    tapSentenceHint: 'Нажмите на любое предложение, чтобы услышать его отдельно',
    finishCongrats:
      'Молодец! Вы дочитали чудесную книгу сказок и заработали три звёздочки!',
    backHome: 'К играм',
    coverChooseHint: 'Выберите способ чтения:',
    coverReadSelfDesc: 'Спокойно читайте и листайте страницы сами',
    coverListenAutoDesc: 'Книга сама прочтёт текст и перевернёт страницы',
  },
  en: {
    sectionTitle: 'Uzbek Folk Storybook Library',
    sectionSubtitle:
      'Open and flip through a real illustrated storybook — or choose Voice Storyteller mode and let the book read and turn every page for you!',
    allFilter: 'All Books',
    easyFilter: 'Young Kids (Easy)',
    hardFilter: 'Older Kids (Advanced)',
    readCountLabel: 'Books completed:',
    pagesLabel: 'pages',
    minLabel: 'min',
    openBookBtn: 'Open Storybook',
    readAgainBtn: 'Read Again',
    completedTag: 'Completed',
    backToLibrary: 'Back to Library',
    closeBook: 'Close Book',
    selfReadMode: 'Read Myself',
    autoVoiceMode: 'Read Aloud to Me',
    stopVoiceMode: 'Stop Reading',
    listeningNow: 'Storyteller reading...',
    speedSlow: 'Slow',
    speedNormal: 'Normal',
    vocabTitle: 'Rich Vocabulary & Meanings',
    vocabHint: 'Tap any word to hear it and read its meaning',
    moralTitle: 'Wisdom of the Tale',
    prevPage: 'Previous Page',
    nextPage: 'Next Page',
    finishTale: 'Finish Book (+3 ⭐)',
    pageWord: 'Page',
    tapSentenceHint: 'Tap any sentence to hear it read aloud individually',
    finishCongrats:
      'Well done! You finished reading this wonderful storybook and earned three stars!',
    backHome: 'Back to Games',
    coverChooseHint: 'Choose how to enjoy this book:',
    coverReadSelfDesc: 'Turn the pages and read at your own pace',
    coverListenAutoDesc: 'Sit back as the book narrates and turns pages automatically',
  },
};

const LANG_BUTTONS: Array<{ id: TaleLang; label: string; flag: string }> = [
  { id: 'uz', label: "O'zbek", flag: '🇺🇿' },
  { id: 'ru', label: 'Русский', flag: '🇷🇺' },
  { id: 'en', label: 'English', flag: '🇬🇧' },
];

const BOOK_COVERS: Record<
  FairyTale['accentColor'],
  {
    coverBg: string;
    spineBg: string;
    boardFrame: string;
    goldTrim: string;
    badge: string;
    btn: string;
    dropCap: string;
  }
> = {
  rose: {
    coverBg: 'from-rose-700 via-rose-800 to-rose-950',
    spineBg: 'from-rose-950 via-rose-900 to-rose-800',
    boardFrame: 'bg-gradient-to-br from-rose-900 via-rose-800 to-rose-950 border-rose-950',
    goldTrim: 'border-amber-300/70',
    badge: 'text-rose-700',
    btn: 'bg-gradient-to-b from-rose-400 to-rose-600 border-b-4 border-rose-800 text-white hover:from-rose-500 hover:to-rose-700',
    dropCap: 'text-rose-800',
  },
  amber: {
    coverBg: 'from-amber-700 via-orange-800 to-amber-950',
    spineBg: 'from-amber-950 via-amber-900 to-orange-800',
    boardFrame: 'bg-gradient-to-br from-amber-900 via-orange-900 to-amber-950 border-amber-950',
    goldTrim: 'border-amber-200/80',
    badge: 'text-amber-700',
    btn: 'bg-gradient-to-b from-amber-400 to-orange-500 border-b-4 border-orange-700 text-white hover:from-amber-500 hover:to-orange-600',
    dropCap: 'text-amber-800',
  },
  cyan: {
    coverBg: 'from-cyan-700 via-sky-800 to-slate-900',
    spineBg: 'from-slate-900 via-cyan-950 to-sky-800',
    boardFrame: 'bg-gradient-to-br from-cyan-900 via-sky-900 to-slate-950 border-slate-950',
    goldTrim: 'border-amber-300/70',
    badge: 'text-cyan-700',
    btn: 'bg-gradient-to-b from-cyan-400 to-sky-600 border-b-4 border-sky-800 text-white hover:from-cyan-500 hover:to-sky-700',
    dropCap: 'text-cyan-800',
  },
  emerald: {
    coverBg: 'from-emerald-700 via-teal-800 to-emerald-950',
    spineBg: 'from-emerald-950 via-emerald-900 to-teal-800',
    boardFrame: 'bg-gradient-to-br from-emerald-900 via-teal-900 to-emerald-950 border-emerald-950',
    goldTrim: 'border-amber-300/75',
    badge: 'text-emerald-700',
    btn: 'bg-gradient-to-b from-emerald-400 to-teal-600 border-b-4 border-teal-800 text-white hover:from-emerald-500 hover:to-teal-700',
    dropCap: 'text-emerald-800',
  },
  indigo: {
    coverBg: 'from-indigo-700 via-indigo-900 to-slate-950',
    spineBg: 'from-slate-950 via-indigo-950 to-indigo-800',
    boardFrame: 'bg-gradient-to-br from-indigo-900 via-indigo-950 to-slate-950 border-slate-950',
    goldTrim: 'border-amber-300/75',
    badge: 'text-indigo-700',
    btn: 'bg-gradient-to-b from-indigo-400 to-indigo-600 border-b-4 border-indigo-800 text-white hover:from-indigo-500 hover:to-indigo-700',
    dropCap: 'text-indigo-800',
  },
  violet: {
    coverBg: 'from-violet-700 via-purple-900 to-slate-950',
    spineBg: 'from-slate-950 via-purple-950 to-violet-800',
    boardFrame: 'bg-gradient-to-br from-violet-900 via-purple-950 to-slate-950 border-slate-950',
    goldTrim: 'border-amber-300/75',
    badge: 'text-violet-700',
    btn: 'bg-gradient-to-b from-violet-400 to-purple-600 border-b-4 border-purple-800 text-white hover:from-violet-500 hover:to-purple-700',
    dropCap: 'text-violet-800',
  },
};

export const FairyTalesView: React.FC<FairyTalesViewProps> = ({
  onEarnStars,
  onTaskProgress,
  onAwardGift,
  onBack,
}) => {
  const [lang, setLang] = useState<TaleLang>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_TALE_LANG_KEY);
      if (saved === 'uz' || saved === 'ru' || saved === 'en') return saved;
    } catch {
      // fallback
    }
    return 'uz';
  });

  const [difficultyFilter, setDifficultyFilter] = useState<'all' | TaleDifficulty>('all');
  const [selectedTale, setSelectedTale] = useState<FairyTale | null>(null);
  const [bookStage, setBookStage] = useState<BookStage>('library');
  const [readingMode, setReadingMode] = useState<ReadingMode>('self');
  const [pageIndex, setPageIndex] = useState<number>(0);
  const [turnDirection, setTurnDirection] = useState<'next' | 'prev'>('next');

  // Audio narration state
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [activeSentenceIdx, setActiveSentenceIdx] = useState<number | null>(null);
  const [slowMode, setSlowMode] = useState<boolean>(false);
  const [activeGlossaryWord, setActiveGlossaryWord] = useState<TaleGlossaryWord | null>(null);
  const [justFinishedModal, setJustFinishedModal] = useState<boolean>(false);

  // Persistent completed tales across days
  const [completedTaleIds, setCompletedTaleIds] = useState<Set<string>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_READ_TALES_KEY);
      if (raw) return new Set(JSON.parse(raw));
    } catch {
      // fallback
    }
    return new Set();
  });

  const narrationTokenRef = useRef<number>(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_TALE_LANG_KEY, lang);
    } catch {
      // ignore
    }
  }, [lang]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_READ_TALES_KEY, JSON.stringify(Array.from(completedTaleIds)));
    } catch {
      // ignore
    }
  }, [completedTaleIds]);

  const haltNarration = useCallback(() => {
    narrationTokenRef.current += 1;
    stopSpeech();
    setIsPlaying(false);
    setActiveSentenceIdx(null);
  }, []);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      narrationTokenRef.current += 1;
      stopSpeech();
    };
  }, []);

  const t = UI_TEXT[lang];
  const speakRate = slowMode ? 0.74 : 0.88;

  // Read current page sentence-by-sentence, flipping book pages automatically if in auto_voice mode
  const startPageNarration = useCallback(
    async (
      tale: FairyTale,
      pIdx: number,
      targetLang: TaleLang,
      rate: number,
      autoTurnPages: boolean
    ) => {
      haltNarration();
      const token = narrationTokenRef.current;
      const page = tale.pages[pIdx];
      if (!page) return;

      const localized = page[targetLang];
      setIsPlaying(true);

      await speakLanguage(localized.heading, targetLang, rate);
      if (narrationTokenRef.current !== token) return;

      for (let i = 0; i < localized.sentences.length; i++) {
        if (narrationTokenRef.current !== token) return;
        setActiveSentenceIdx(i);
        await speakLanguage(localized.sentences[i], targetLang, rate);
        if (narrationTokenRef.current !== token) return;
      }

      setActiveSentenceIdx(null);

      // Automatically flip the book page when finished if auto-read mode is active
      if (autoTurnPages && pIdx < tale.pages.length - 1) {
        await new Promise((r) => setTimeout(r, 750));
        if (narrationTokenRef.current !== token) return;
        soundFx.playPageTurn();
        setTurnDirection('next');
        const nextIdx = pIdx + 1;
        setPageIndex(nextIdx);
        setActiveGlossaryWord(null);
        await new Promise((r) => setTimeout(r, 380));
        if (narrationTokenRef.current !== token) return;
        startPageNarration(tale, nextIdx, targetLang, rate, autoTurnPages);
      } else {
        setIsPlaying(false);
      }
    },
    [haltNarration]
  );

  const handleToggleAutoVoice = () => {
    if (!selectedTale) return;
    if (isPlaying) {
      haltNarration();
      setReadingMode('self');
    } else {
      setReadingMode('auto_voice');
      startPageNarration(selectedTale, pageIndex, lang, speakRate, true);
    }
  };

  const handleSwitchToSelfRead = () => {
    soundFx.playClick();
    haltNarration();
    setReadingMode('self');
  };

  const handleSpeakSingleSentence = async (sentence: string, idx: number) => {
    if (!selectedTale) return;
    haltNarration();
    const token = narrationTokenRef.current;
    setIsPlaying(true);
    setActiveSentenceIdx(idx);
    await speakLanguage(sentence, lang, speakRate);
    if (narrationTokenRef.current === token) {
      setIsPlaying(false);
      setActiveSentenceIdx(null);
    }
  };

  const handleSpeakGlossary = (item: TaleGlossaryWord) => {
    haltNarration();
    soundFx.playClick();
    setActiveGlossaryWord(item);
    speakLanguage(`${item.word}. ${item.meaning}`, lang, speakRate);
  };

  // Pick a book from the library -> show the closed 3D Hardcover Book Cover
  const handleSelectBook = (tale: FairyTale) => {
    haltNarration();
    soundFx.playClick();
    setSelectedTale(tale);
    setPageIndex(0);
    setTurnDirection('next');
    setActiveGlossaryWord(null);
    setJustFinishedModal(false);
    setBookStage('cover');
    speakLanguage(tale.title[lang], lang, speakRate);
  };

  // Trigger realistic 3D book cover opening animation -> then open spread
  const handleOpenCover = (mode: ReadingMode) => {
    if (!selectedTale) return;
    haltNarration();
    soundFx.playPageTurn();
    setReadingMode(mode);
    setPageIndex(0);
    setBookStage('opening');

    setTimeout(() => {
      setBookStage('open');
      if (mode === 'auto_voice') {
        startPageNarration(selectedTale, 0, lang, speakRate, true);
      }
    }, 620);
  };

  const handleChangeLang = (nextLang: TaleLang) => {
    soundFx.playClick();
    const wasPlaying = isPlaying;
    haltNarration();
    setLang(nextLang);
    setActiveGlossaryWord(null);
    if (wasPlaying && selectedTale && bookStage === 'open') {
      setTimeout(() => {
        startPageNarration(
          selectedTale,
          pageIndex,
          nextLang,
          slowMode ? 0.74 : 0.88,
          readingMode === 'auto_voice'
        );
      }, 150);
    }
  };

  const handleGoToPage = (nextIdx: number) => {
    if (!selectedTale) return;
    if (nextIdx < 0 || nextIdx >= selectedTale.pages.length || nextIdx === pageIndex) return;
    const wasAutoVoice = readingMode === 'auto_voice' && isPlaying;
    haltNarration();
    soundFx.playPageTurn();
    setTurnDirection(nextIdx > pageIndex ? 'next' : 'prev');
    setPageIndex(nextIdx);
    setActiveGlossaryWord(null);
    if (wasAutoVoice) {
      setTimeout(() => {
        startPageNarration(selectedTale, nextIdx, lang, speakRate, true);
      }, 420);
    }
  };

  const handleFinishTale = () => {
    if (!selectedTale) return;
    haltNarration();
    soundFx.playSuccess();
    confetti({ particleCount: 95, spread: 80, origin: { y: 0.6 } });

    const isFirstTime = !completedTaleIds.has(selectedTale.id);
    setCompletedTaleIds((prev) => {
      const next = new Set(prev);
      next.add(selectedTale.id);
      return next;
    });

    onEarnStars(3);
    onTaskProgress?.();
    recordTopicAttempt('tales_language', true, selectedTale.title[lang]);
    if (isFirstTime) {
      onAwardGift?.();
    }
    setJustFinishedModal(true);
    speakLanguage(`${t.finishCongrats} ${selectedTale.moral[lang]}`, lang, speakRate);
  };

  const filteredTales = FAIRY_TALES.filter(
    (tale) => difficultyFilter === 'all' || tale.difficulty === difficultyFilter
  );

  // =========================================================================
  // STAGE 1 & 2: CLOSED 3D HARDCOVER BOOK & OPENING ANIMATION
  // =========================================================================
  if (selectedTale && (bookStage === 'cover' || bookStage === 'opening')) {
    const coverTheme = BOOK_COVERS[selectedTale.accentColor];
    const isOpening = bookStage === 'opening';

    return (
      <div className="max-w-5xl mx-auto px-3 sm:px-5 py-4 sm:py-6">
        {/* Top bar */}
        <div className="flex items-center justify-between gap-3 mb-5">
          <button
            onClick={() => {
              haltNarration();
              soundFx.playClick();
              setSelectedTale(null);
              setBookStage('library');
            }}
            className="px-4 py-2 rounded-2xl bg-white/90 hover:bg-white text-slate-800 font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-sm border border-slate-200 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{t.backToLibrary}</span>
          </button>

          <div className="flex items-center gap-1 p-1 bg-white/90 rounded-2xl shadow-sm border border-slate-200">
            {LANG_BUTTONS.map((b) => (
              <button
                key={b.id}
                onClick={() => handleChangeLang(b.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
                  lang === b.id
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <span>{b.flag}</span>
                <span>{b.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* 3D Book Cover + Reading Mode Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          {/* 3D Physical Hardcover Book */}
          <div className="lg:col-span-6 flex justify-center book-perspective">
            <div className="relative w-full max-w-[380px] aspect-[3/4] book-preserve-3d">
              {/* Underlying First Cream Paper Page (revealed as cover swings open!) */}
              <div className="absolute inset-0 rounded-r-3xl rounded-l-md bg-[#FFFDF7] border-2 border-amber-200/80 shadow-2xl p-6 flex flex-col justify-center items-center text-center book-page-stack-right">
                <span className="text-4xl mb-3">{selectedTale.emoji}</span>
                <p className="font-storybook text-xl font-bold text-slate-800">
                  {selectedTale.title[lang]}
                </p>
                <p className="text-xs font-semibold text-amber-800/70 mt-2">
                  {selectedTale.pages[0][lang].heading}
                </p>
              </div>

              {/* Swinging Front 3D Hardcover */}
              <motion.div
                initial={{ rotateY: 0 }}
                animate={{ rotateY: isOpening ? -145 : 0 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: 'left center' }}
                className={`absolute inset-0 rounded-r-3xl rounded-l-lg bg-gradient-to-br ${coverTheme.coverBg} shadow-[14px_18px_36px_rgba(15,23,42,0.45)] flex overflow-hidden book-preserve-3d border border-white/15`}
              >
                {/* Embossed Left Spine */}
                <div
                  className={`w-7 sm:w-9 shrink-0 bg-gradient-to-r ${coverTheme.spineBg} border-r border-black/30 flex flex-col justify-between py-6 items-center shadow-inner`}
                >
                  <div className="w-full h-1.5 bg-amber-300/60" />
                  <div className="w-full h-1.5 bg-amber-300/60" />
                </div>

                {/* Front Cover Foil Art */}
                <div className="flex-1 p-4 sm:p-5 flex flex-col justify-between">
                  <div
                    className={`flex-1 rounded-2xl border-2 ${coverTheme.goldTrim} p-3 sm:p-4 flex flex-col justify-between bg-black/15`}
                  >
                    {/* Cover Header */}
                    <div className="text-center">
                      <p className="text-[11px] font-bold uppercase tracking-widest text-amber-200/90">
                        {selectedTale.ageLabel[lang]}
                      </p>
                      <h2 className="font-storybook text-xl sm:text-2xl font-bold text-amber-50 mt-1 leading-tight drop-shadow">
                        {selectedTale.title[lang]}
                      </h2>
                    </div>

                    {/* Framed 3D Cover Artwork */}
                    <div className="my-3 rounded-2xl overflow-hidden border-2 border-amber-300/70 shadow-lg aspect-[4/3] bg-amber-50">
                      <img
                        src={selectedTale.coverImage}
                        alt={selectedTale.title[lang]}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Bottom Foil Emblem */}
                    <div className="text-center">
                      <p className="text-[11px] sm:text-xs font-medium text-amber-100/90 line-clamp-2 leading-snug">
                        {selectedTale.subtitle[lang]}
                      </p>
                      <div className="mt-2 inline-flex items-center gap-1.5 text-amber-200 text-xs font-bold">
                        <span>{selectedTale.emoji}</span>
                        <span>
                          {selectedTale.pages.length} {t.pagesLabel}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Right Panel: Choose Self-Read OR Auto-Voice Storyteller */}
          <div className="lg:col-span-6 bg-white/95 backdrop-blur-md rounded-3xl border-2 border-amber-200/80 shadow-xl p-5 sm:p-7">
            <div className="flex items-center gap-2.5 mb-2">
              <span className="text-3xl">{selectedTale.emoji}</span>
              <h3 className="font-storybook text-2xl sm:text-3xl font-bold text-slate-900">
                {selectedTale.title[lang]}
              </h3>
            </div>
            <p className="text-sm font-semibold text-slate-600 leading-relaxed mb-5">
              {selectedTale.subtitle[lang]}
            </p>

            <p className="text-xs font-black uppercase tracking-wider text-slate-500 mb-3">
              {t.coverChooseHint}
            </p>

            <div className="space-y-3">
              {/* Option 1: Self Read */}
              <button
                type="button"
                disabled={isOpening}
                onClick={() => handleOpenCover('self')}
                className="w-full p-4 rounded-2xl bg-gradient-to-r from-amber-50 to-orange-50 hover:from-amber-100 hover:to-orange-100 border-2 border-amber-300 text-left flex items-center gap-4 shadow-sm transition-transform active:scale-[0.98] cursor-pointer"
              >
                <div className="w-12 h-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shrink-0 shadow-sm">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-base sm:text-lg font-black text-slate-900">
                    📖 {t.selfReadMode}
                  </div>
                  <p className="text-xs font-bold text-slate-600">{t.coverReadSelfDesc}</p>
                </div>
                <ArrowRight className="w-5 h-5 text-amber-700 shrink-0" />
              </button>

              {/* Option 2: Auto Voice Storyteller */}
              <button
                type="button"
                disabled={isOpening}
                onClick={() => handleOpenCover('auto_voice')}
                className="w-full p-4 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 border-b-4 border-emerald-800 text-left flex items-center gap-4 shadow-md transition-transform active:scale-[0.98] cursor-pointer text-white"
              >
                <div className="w-12 h-12 rounded-2xl bg-white/20 border border-white/30 text-white flex items-center justify-center shrink-0">
                  <Headphones className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-base sm:text-lg font-black">
                    🎧 {t.autoVoiceMode}
                  </div>
                  <p className="text-xs font-bold text-emerald-50">{t.coverListenAutoDesc}</p>
                </div>
                <ArrowRight className="w-5 h-5 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // STAGE 3: OPEN REALISTIC TWO-PAGE HARDCOVER BOOK SPREAD
  // =========================================================================
  if (selectedTale && bookStage === 'open') {
    const currentPage = selectedTale.pages[pageIndex];
    const localized = currentPage[lang];
    const totalPages = selectedTale.pages.length;
    const isLastPage = pageIndex === totalPages - 1;
    const coverTheme = BOOK_COVERS[selectedTale.accentColor];

    // Prepare ornamental drop-cap on the very first letter of the page
    const firstSentence = localized.sentences[0] || '';
    const dropCapChar = firstSentence.charAt(0);
    const firstSentenceRest = firstSentence.slice(1);

    return (
      <div className="max-w-6xl mx-auto px-2.5 sm:px-5 py-2.5 sm:py-4">
        {/* Top Book Controls & Reading Mode Bar */}
        <div className="bg-white/92 backdrop-blur-md rounded-3xl border-2 border-amber-200/80 shadow-md p-2.5 sm:p-3.5 mb-4 flex flex-wrap items-center justify-between gap-2.5">
          {/* Close Book */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                haltNarration();
                soundFx.playPageTurn();
                setBookStage('cover');
              }}
              className="px-3 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs sm:text-sm flex items-center gap-1.5 transition-colors cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">{t.closeBook}</span>
              <span className="sm:hidden">{t.backToLibrary}</span>
            </button>

            <button
              onClick={() => {
                haltNarration();
                soundFx.playClick();
                setSelectedTale(null);
                setBookStage('library');
              }}
              className="hidden md:flex px-3 py-2 rounded-2xl text-slate-500 hover:text-slate-900 hover:bg-slate-100 font-bold text-xs items-center gap-1 cursor-pointer"
            >
              <span>{t.backToLibrary}</span>
            </button>
          </div>

          {/* Reading Mode Toggle: "O'zim o'qiyman" vs "O'zi o'qib bersin (Ovozli)" */}
          <div className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-2xl">
            <button
              type="button"
              onClick={handleSwitchToSelfRead}
              className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                readingMode === 'self' && !isPlaying
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>{t.selfReadMode}</span>
            </button>

            <button
              type="button"
              onClick={handleToggleAutoVoice}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                isPlaying || readingMode === 'auto_voice'
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-emerald-800 hover:bg-emerald-50'
              }`}
            >
              {isPlaying ? (
                <>
                  <Square className="w-3.5 h-3.5 fill-current" />
                  <span>{t.stopVoiceMode}</span>
                </>
              ) : (
                <>
                  <Headphones className="w-3.5 h-3.5" />
                  <span>{t.autoVoiceMode}</span>
                </>
              )}
            </button>
          </div>

          {/* Speed & Language Switcher */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                soundFx.playClick();
                setSlowMode((s) => !s);
              }}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-black transition-colors cursor-pointer ${
                slowMode
                  ? 'bg-amber-100 text-amber-800 border border-amber-300'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              🐢 {slowMode ? t.speedSlow : t.speedNormal}
            </button>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-2xl shrink-0">
              {LANG_BUTTONS.map((b) => (
                <button
                  key={b.id}
                  onClick={() => handleChangeLang(b.id)}
                  className={`px-2 sm:px-2.5 py-1 rounded-xl text-xs font-black flex items-center gap-1 transition-all cursor-pointer whitespace-nowrap ${
                    lang === b.id
                      ? 'bg-white text-emerald-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>{b.flag}</span>
                  <span className="hidden sm:inline">{b.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* PHYSICAL HARDCOVER OPEN BOOK SPREAD */}
        <div
          className={`relative p-2 sm:p-3.5 rounded-[26px] border-4 shadow-[0_22px_50px_rgba(15,23,42,0.35)] ${coverTheme.boardFrame} book-perspective`}
        >
          {/* Decorative Center Silk Ribbon Bookmark */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute left-1/2 -translate-x-1/2 -top-1.5 w-5 h-10 bg-gradient-to-b from-rose-500 to-rose-700 rounded-b-sm shadow-md z-20 border-x border-rose-300/40"
            style={{ clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 75%, 0 100%)' }}
          />

          {/* Animated 2-Page Spread with 3D Page Flip */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${selectedTale.id}-spread-${pageIndex}`}
              initial={{
                opacity: 0.45,
                rotateY: turnDirection === 'next' ? 22 : -22,
                scale: 0.985,
              }}
              animate={{
                opacity: 1,
                rotateY: 0,
                scale: 1,
              }}
              exit={{
                opacity: 0.35,
                rotateY: turnDirection === 'next' ? -24 : 24,
                scale: 0.985,
              }}
              transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="grid grid-cols-1 lg:grid-cols-2 rounded-2xl overflow-hidden book-preserve-3d relative"
            >
              {/* LEFT PAGE: 3D Storybook Illustration on Warm Paper */}
              <div className="book-paper-left book-page-stack-left p-4 sm:p-6 lg:p-8 flex flex-col justify-between relative border-b lg:border-b-0 lg:border-r border-amber-900/15 min-h-[340px] sm:min-h-[460px]">
                {/* Top Running Book Header */}
                <div className="flex items-center justify-between text-[11px] font-storybook italic text-amber-900/60 mb-3">
                  <span>{selectedTale.title[lang]}</span>
                  <span>{selectedTale.ageLabel[lang]}</span>
                </div>

                {/* Double-Bordered 3D Illustration Frame */}
                <div className="my-auto">
                  <div className="p-1.5 sm:p-2 rounded-2xl bg-[#F4EAD2] border border-amber-900/20 shadow-inner">
                    <div className="relative rounded-xl overflow-hidden border border-amber-900/15 aspect-video bg-amber-50 shadow-sm">
                      <img
                        src={currentPage.image}
                        alt={`${selectedTale.title[lang]} - ${localized.heading}`}
                        className="w-full h-full object-cover"
                      />
                      {isPlaying && (
                        <div className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-xl bg-emerald-600/95 text-white font-black text-[11px] flex items-center gap-1.5 shadow-md">
                          <Volume2 className="w-3.5 h-3.5 animate-pulse" />
                          <span>{t.listeningNow}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Illustration Plate Caption */}
                  <p className="mt-3 text-center font-storybook italic text-xs sm:text-sm text-amber-950/75">
                    — {localized.heading} —
                  </p>
                </div>

                {/* Bottom Left Corner Page Number & Previous Page Turn */}
                <div className="flex items-center justify-between pt-4 mt-2">
                  <button
                    onClick={() => handleGoToPage(pageIndex - 1)}
                    disabled={pageIndex === 0}
                    className="px-3 py-1.5 rounded-xl bg-amber-900/8 hover:bg-amber-900/15 disabled:opacity-30 text-amber-950 font-bold text-xs flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>{t.prevPage}</span>
                  </button>

                  <span className="font-storybook text-xs font-bold text-amber-900/60 tabular-nums">
                    {pageIndex * 2 + 1}
                  </span>
                </div>
              </div>

              {/* Center Book Crease Spine Shadow (Desktop) */}
              <div
                aria-hidden="true"
                className="hidden lg:block pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-transparent via-amber-950/15 to-transparent z-10"
              />

              {/* RIGHT PAGE: Literary Book Text, Drop-Cap, Glossary & Page Turn */}
              <div className="book-paper-right book-page-stack-right p-4 sm:p-6 lg:p-8 flex flex-col justify-between relative min-h-[380px] sm:min-h-[460px]">
                <div>
                  {/* Top Running Book Header */}
                  <div className="flex items-center justify-between text-[11px] font-storybook italic text-amber-900/60 mb-4">
                    <span>
                      {pageIndex + 1} / {totalPages} {t.pageWord}
                    </span>
                    <button
                      type="button"
                      onClick={handleToggleAutoVoice}
                      className="inline-flex items-center gap-1 font-sans not-italic font-bold text-emerald-700 hover:text-emerald-900 cursor-pointer"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span>{isPlaying ? t.stopVoiceMode : t.autoVoiceMode}</span>
                    </button>
                  </div>

                  {/* Chapter Heading */}
                  <h3 className="font-storybook text-xl sm:text-2xl font-bold text-slate-900 mb-4 pb-2 border-b border-amber-900/15 leading-snug">
                    {localized.heading}
                  </h3>

                  {/* Book Paragraphs with Drop-Cap & Active Spoken Line Highlight */}
                  <div className="space-y-3">
                    {localized.sentences.map((sentence, idx) => {
                      const isSpokenNow = activeSentenceIdx === idx;
                      const isFirst = idx === 0;

                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleSpeakSingleSentence(sentence, idx)}
                          className={`w-full text-left px-3 py-2 rounded-xl transition-all cursor-pointer font-storybook ${
                            selectedTale.difficulty === 'easy'
                              ? 'text-base sm:text-[18px] leading-[1.75]'
                              : 'text-[15px] sm:text-[16.5px] leading-[1.75]'
                          } ${
                            isSpokenNow
                              ? 'bg-amber-200/75 text-slate-950 ring-2 ring-amber-400/80 shadow-xs'
                              : 'hover:bg-amber-900/5 text-slate-800'
                          }`}
                        >
                          {isFirst ? (
                            <span>
                              <span
                                className={`float-left mr-2.5 mt-0.5 text-4xl sm:text-[42px] leading-[0.82] font-bold font-storybook ${coverTheme.dropCap}`}
                              >
                                {dropCapChar}
                              </span>
                              {firstSentenceRest}
                            </span>
                          ) : (
                            <span>{sentence}</span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Complex Vocabulary Glossary (Hard / Older Tales) */}
                  {localized.glossary && localized.glossary.length > 0 && (
                    <div className="mt-5 pt-3.5 border-t border-amber-900/15">
                      <div className="text-xs font-black text-indigo-900 flex items-center gap-1.5 mb-2">
                        <BookMarked className="w-3.5 h-3.5" />
                        <span>{t.vocabTitle}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5 mb-2">
                        {localized.glossary.map((g) => {
                          const active = activeGlossaryWord?.word === g.word;
                          return (
                            <button
                              key={g.word}
                              onClick={() => handleSpeakGlossary(g)}
                              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                                active
                                  ? 'bg-indigo-700 text-white shadow-xs'
                                  : 'bg-indigo-950/5 hover:bg-indigo-950/10 text-indigo-950 border border-indigo-900/15'
                              }`}
                            >
                              <Volume2 className="w-3 h-3" />
                              <span>{g.word}</span>
                            </button>
                          );
                        })}
                      </div>
                      {activeGlossaryWord && (
                        <div className="p-2.5 rounded-xl bg-amber-100/70 border border-amber-900/15 text-xs font-semibold text-slate-800">
                          <span className="font-black text-indigo-950">
                            {activeGlossaryWord.word}:
                          </span>{' '}
                          {activeGlossaryWord.meaning}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Moral Wisdom Box on Final Page */}
                  {isLastPage && (
                    <div className="mt-5 p-3.5 rounded-2xl bg-amber-100/60 border border-amber-900/20">
                      <div className="text-xs font-black text-amber-900 flex items-center gap-1.5 mb-1">
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>{t.moralTitle}</span>
                      </div>
                      <p className="font-storybook italic text-xs sm:text-sm text-slate-800 leading-relaxed">
                        {selectedTale.moral[lang]}
                      </p>
                    </div>
                  )}
                </div>

                {/* Bottom Right Corner Page Number & Next Page / Complete Book */}
                <div className="flex items-center justify-between pt-4 mt-4 border-t border-amber-900/10">
                  <span className="font-storybook text-xs font-bold text-amber-900/60 tabular-nums">
                    {pageIndex * 2 + 2}
                  </span>

                  {isLastPage ? (
                    <button
                      onClick={handleFinishTale}
                      className="px-4 sm:px-5 py-2.5 rounded-2xl bg-gradient-to-b from-emerald-500 to-emerald-700 hover:from-emerald-600 hover:to-emerald-800 border-b-4 border-emerald-900 text-white font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-md cursor-pointer transition-transform active:scale-95"
                    >
                      <Award className="w-4 h-4" />
                      <span>{t.finishTale}</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => handleGoToPage(pageIndex + 1)}
                      className="px-4 sm:px-5 py-2 rounded-2xl bg-gradient-to-b from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 border-b-4 border-orange-800 text-white font-black text-xs sm:text-sm flex items-center gap-1.5 shadow-md cursor-pointer transition-transform active:scale-95"
                    >
                      <span>{t.nextPage}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Page Jump Ribbon Dots Below Book */}
        <div className="mt-4 flex items-center justify-center gap-2">
          {selectedTale.pages.map((pg, idx) => {
            const active = idx === pageIndex;
            return (
              <button
                key={pg.pageNumber}
                onClick={() => handleGoToPage(idx)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  active
                    ? 'bg-emerald-600 text-white shadow-sm scale-105'
                    : 'bg-white/85 text-slate-700 hover:bg-white border border-slate-200'
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>

        {/* Completion Celebration Modal */}
        {justFinishedModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs">
            <div className="bg-[#FFFDF7] rounded-3xl max-w-md w-full p-6 text-center border-4 border-emerald-400 shadow-2xl animate-pop-bounce">
              <div className="text-5xl mb-3">🏆📚✨</div>
              <h3 className="font-storybook text-xl sm:text-2xl font-bold text-slate-900 mb-2">
                {selectedTale.title[lang]}
              </h3>
              <p className="text-sm font-bold text-slate-600 mb-4 leading-relaxed">
                {t.finishCongrats}
              </p>
              <div className="p-3.5 rounded-2xl bg-amber-100/70 border border-amber-300 font-storybook italic text-xs sm:text-sm text-amber-950 mb-5">
                {selectedTale.moral[lang]}
              </div>
              <div className="flex items-center justify-center gap-3">
                <button
                  onClick={() => {
                    haltNarration();
                    soundFx.playClick();
                    setJustFinishedModal(false);
                    setSelectedTale(null);
                    setBookStage('library');
                  }}
                  className="px-5 py-2.5 rounded-2xl bg-gradient-to-b from-emerald-400 to-emerald-600 border-b-4 border-emerald-800 text-white font-black text-sm cursor-pointer transition-transform active:scale-95"
                >
                  {t.backToLibrary}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // =========================================================================
  // LIBRARY VIEW (3D HARDCOVER BOOKS ON SHELF)
  // =========================================================================
  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-5 py-3 sm:py-5">
      {/* Header Banner */}
      <div className="bg-white/90 backdrop-blur-md rounded-3xl border-2 border-emerald-200/80 shadow-md p-4 sm:p-6 mb-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="text-3xl">📚</span>
            <h2 className="text-xl sm:text-2xl font-black text-slate-900 text-balance">
              {t.sectionTitle}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <div className="text-xs sm:text-sm font-black text-emerald-700 tabular-nums">
              {completedTaleIds.size} / {FAIRY_TALES.length}
            </div>

            <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-2xl">
              {LANG_BUTTONS.map((b) => (
                <button
                  key={b.id}
                  onClick={() => handleChangeLang(b.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-black flex items-center gap-1.5 transition-all cursor-pointer whitespace-nowrap ${
                    lang === b.id
                      ? 'bg-white text-emerald-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <span>{b.flag}</span>
                  <span>{b.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Age / Difficulty Segmented Filter */}
        <div className="mt-4 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-2xl">
            <button
              onClick={() => {
                soundFx.playClick();
                setDifficultyFilter('all');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap ${
                difficultyFilter === 'all'
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              ✨ {t.allFilter}
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                setDifficultyFilter('easy');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap ${
                difficultyFilter === 'easy'
                  ? 'bg-emerald-500 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🌱 {t.easyFilter}
            </button>
            <button
              onClick={() => {
                soundFx.playClick();
                setDifficultyFilter('hard');
              }}
              className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black transition-all cursor-pointer whitespace-nowrap ${
                difficultyFilter === 'hard'
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              🏛️ {t.hardFilter}
            </button>
          </div>

          {onBack && (
            <button
              onClick={() => {
                soundFx.playClick();
                onBack();
              }}
              className="text-xs font-black text-slate-500 hover:text-slate-800 flex items-center gap-1 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t.backHome}</span>
            </button>
          )}
        </div>
      </div>

      {/* 3D Bookshelf Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTales.map((tale) => {
          const isCompleted = completedTaleIds.has(tale.id);
          const coverTheme = BOOK_COVERS[tale.accentColor];

          return (
            <div
              key={tale.id}
              onClick={() => handleSelectBook(tale)}
              className="relative flex rounded-r-3xl rounded-l-lg overflow-hidden bg-white/95 backdrop-blur-md shadow-[8px_12px_28px_rgba(15,23,42,0.14)] hover:shadow-[12px_18px_36px_rgba(15,23,42,0.22)] hover:-translate-y-1 transition-all duration-300 cursor-pointer group border border-amber-200/80"
            >
              {/* Realistic Left Hardcover Book Spine */}
              <div
                className={`w-4 sm:w-5 shrink-0 bg-gradient-to-b ${coverTheme.spineBg} flex flex-col justify-between py-4 border-r border-black/20`}
              >
                <div className="w-full h-1 bg-amber-300/60" />
                <div className="w-full h-1 bg-amber-300/60" />
              </div>

              <div className="flex-1 flex flex-col">
                {/* Book Cover Artwork */}
                <div className="relative aspect-video overflow-hidden bg-slate-100">
                  <img
                    src={tale.coverImage}
                    alt={tale.title[lang]}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {isCompleted && (
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-xl bg-emerald-600 text-white font-black text-xs flex items-center gap-1 shadow-md">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{t.completedTag}</span>
                    </div>
                  )}
                </div>

                {/* Book Card Content */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4 book-paper-right">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-bold text-slate-500 mb-1.5">
                      <span className={coverTheme.badge}>{tale.ageLabel[lang]}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {tale.pages.length} {t.pagesLabel}
                      </span>
                    </div>

                    <h3 className="font-storybook text-lg sm:text-xl font-bold text-slate-900 flex items-center gap-2">
                      <span>{tale.emoji}</span>
                      <span>{tale.title[lang]}</span>
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleSelectBook(tale);
                    }}
                    className={`w-full py-2.5 px-4 rounded-2xl font-black text-xs sm:text-sm flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-95 cursor-pointer ${coverTheme.btn}`}
                  >
                    <BookOpen className="w-4 h-4" />
                    <span>{isCompleted ? t.readAgainBtn : t.openBookBtn}</span>
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
