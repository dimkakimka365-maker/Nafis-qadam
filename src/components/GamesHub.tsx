import React, { useState, useEffect } from 'react';
import { Play, User, Users, Lock, ShieldCheck } from 'lucide-react';
import { GameType, UserProfile } from '../types';
import { DailyTaskId } from '../utils/dailyTasks';
import { soundFx, speakUzbek, setDualArenaQuietSpeech, stopSpeech } from '../utils/audio';
import { PatternTestView } from './pattern/PatternTestView';
import { MemoryMatrixGame } from './games/MemoryMatrixGame';
import { VisualMatrixTestView } from './pattern/VisualMatrixTestView';
import { MemoryGame } from './games/MemoryGame';
import { OddOneOutGame } from './games/OddOneOutGame';
import { PictureQuizGame } from './games/PictureQuizGame';
import { SizeCompareGame } from './games/SizeCompareGame';
import { CountingGame } from './games/CountingGame';
import { SortingGame } from './games/SortingGame';
import { ColoringGame } from './games/ColoringGame';
import { LetterNumberWritingView } from './writing/LetterNumberWritingView';
import { TwoPlayerGameArena } from './games/TwoPlayerGameArena';

interface GamesHubProps {
  onEarnStars: (stars: number) => void;
  stars: number;
  onOpenCertificate?: () => void;
  userName?: string;
  userProfile?: UserProfile | null;
  onTaskProgress?: (taskId: DailyTaskId) => void;
  onAwardGift?: () => void;
  onOpenProfile?: () => void;
  isTimeLimitLocked?: boolean;
  onRequestUnlockTime?: () => void;
}

interface GameCardConfig {
  id: GameType;
  title: string;
  emoji: string;
  cardBgHex: string;
  cardShadowHex: string;
  textShadowHex: string;
  starsReward: number;
  dualTargetScore: number;
  voiceIntro: string;
}

const ALL_GAMES: GameCardConfig[] = [
  {
    id: 'coloring',
    title: "Rasm Böyaş",
    emoji: '🎨',
    cardBgHex: '#10B981',
    cardShadowHex: '#059669',
    textShadowHex: '#064E3B',
    starsReward: 3,
    dualTargetScore: 3,
    voiceIntro: "Rasm böyaş öyini! Rangsiz rasmlarni har xil çiroyli ranglarga böyaymiz!",
  },
  {
    id: 'sorting',
    title: 'Saralaş',
    emoji: '🧺',
    cardBgHex: '#FF6B9D',
    cardShadowHex: '#C83B6B',
    textShadowHex: '#7B1136',
    starsReward: 3,
    dualTargetScore: 6,
    voiceIntro: "Saralaş öyini! Har xil narsalarni ajratib, öz savatçasiga joylaymiz!",
  },
  {
    id: 'picture_quiz',
    title: 'Topişmoqlar',
    emoji: '🌟',
    cardBgHex: '#54D66E',
    cardShadowHex: '#24A640',
    textShadowHex: '#0F5E22',
    starsReward: 3,
    dualTargetScore: 8,
    voiceIntro: 'Qiziqarli topişmoqlar! Savollarga javob beramiz!',
  },
  {
    id: 'odd_one_out',
    title: 'Ortiqçasini Top',
    emoji: '🔍',
    cardBgHex: '#42DDF2',
    cardShadowHex: '#16B4CA',
    textShadowHex: '#096976',
    starsReward: 2,
    dualTargetScore: 8,
    voiceIntro: "Ortiqçasini top! Mos kelmaydigan rasmni körsat!",
  },
  {
    id: 'memory',
    title: 'Juftini Top',
    emoji: '🃏',
    cardBgHex: '#FFA35C',
    cardShadowHex: '#D97023',
    textShadowHex: '#7A3606',
    starsReward: 2,
    dualTargetScore: 5,
    voiceIntro: 'Juftini top! Bir xil kartalarni oçamiz!',
  },
  {
    id: 'pattern',
    title: 'Şaklni Yasa',
    emoji: '🎯',
    cardBgHex: '#FFB82E',
    cardShadowHex: '#D18A08',
    textShadowHex: '#784A00',
    starsReward: 3,
    dualTargetScore: 6,
    voiceIntro: 'Şaklni yasa! Namunaga qarab teramiz!',
  },
  {
    id: 'memory_matrix',
    title: 'Xotira Çiroqlari',
    emoji: '🧠',
    cardBgHex: '#388DFF',
    cardShadowHex: '#1764D1',
    textShadowHex: '#0D3D8A',
    starsReward: 3,
    dualTargetScore: 6,
    voiceIntro: "Xotira çiroqlari! Yonib öçgan kataklarni eslab qol!",
  },
  {
    id: 'visual_sequence',
    title: 'Qatorni Top',
    emoji: '🧩',
    cardBgHex: '#B57CFF',
    cardShadowHex: '#8042D4',
    textShadowHex: '#4C1B8A',
    starsReward: 2,
    dualTargetScore: 6,
    voiceIntro: 'Qatorni top! Yetişmayotgan rasmni topamiz!',
  },
  {
    id: 'writing',
    title: 'Harf & Son',
    emoji: '✍️',
    cardBgHex: '#9784FF',
    cardShadowHex: '#6650D9',
    textShadowHex: '#3A2891',
    starsReward: 3,
    dualTargetScore: 6,
    voiceIntro: "Harf va sonlarni yoziş va öqişni örganamiz!",
  },
];

export const GamesHub: React.FC<GamesHubProps> = ({
  onEarnStars,
  onOpenCertificate,
  userName = 'Bolajon',
  userProfile,
  onTaskProgress,
  onAwardGift,
  isTimeLimitLocked = false,
  onRequestUnlockTime,
}) => {
  const [activeGame, setActiveGame] = useState<GameType | null>(null);
  const [playerMode, setPlayerMode] = useState<1 | 2>(1);

  const displayedGames = ALL_GAMES;

  useEffect(() => {
    return () => {
      setDualArenaQuietSpeech(false);
    };
  }, []);

  // Immediately exit any open game if the daily time limit expires
  useEffect(() => {
    if (isTimeLimitLocked && activeGame !== null) {
      setDualArenaQuietSpeech(false);
      stopSpeech();
      setActiveGame(null);
    }
  }, [isTimeLimitLocked, activeGame]);

  const handleGameEarnStars = (amount: number) => {
    onEarnStars(amount);
    onTaskProgress?.('games');
  };

  const AUTO_SPEAKING_GAMES = new Set<GameType>([
    'writing',
    'memory',
    'odd_one_out',
    'sorting',
    'picture_quiz',
  ]);

  const handleStartGame = (game: GameCardConfig) => {
    if (isTimeLimitLocked) {
      soundFx.playGentleRetry();
      speakUzbek("Bugungi vaqt tugadi! Öyinlar qulflandi!");
      onRequestUnlockTime?.();
      return;
    }

    soundFx.playClick();
    setActiveGame(game.id);
    if (playerMode === 1) {
      setDualArenaQuietSpeech(false);
      if (!AUTO_SPEAKING_GAMES.has(game.id)) {
        speakUzbek(game.voiceIntro);
      }
    } else {
      setDualArenaQuietSpeech(true);
    }
  };

  const handleBackToHub = () => {
    soundFx.playClick();
    stopSpeech();
    setDualArenaQuietSpeech(false);
    setActiveGame(null);
  };

  const handleSwitchMode = (nextMode: 1 | 2) => {
    soundFx.playClick();
    setPlayerMode(nextMode);
    if (nextMode === 2 && activeGame !== null) {
      setDualArenaQuietSpeech(true);
    } else {
      setDualArenaQuietSpeech(false);
    }
  };

  const renderGameInstance = (
    gameId: GameType,
    isDual: boolean,
    customOnEarnStars: (stars: number) => void,
    customOnAwardGift?: () => void
  ) => {
    switch (gameId) {
      case 'writing':
        return (
          <LetterNumberWritingView
            onEarnStars={customOnEarnStars}
            onBack={handleBackToHub}
            initialStage="letters_numbers"
            onTaskProgress={isDual ? undefined : onTaskProgress}
            onAwardGift={customOnAwardGift}
            isDualPlayer={isDual}
          />
        );
      case 'pattern':
        return (
          <PatternTestView
            onEarnStars={customOnEarnStars}
            onOpenCertificate={isDual ? undefined : onOpenCertificate}
            onBack={handleBackToHub}
            userProfile={userProfile}
            onAwardGift={customOnAwardGift}
            isDualPlayer={isDual}
          />
        );
      case 'memory_matrix':
        return (
          <MemoryMatrixGame
            onEarnStars={customOnEarnStars}
            onBack={handleBackToHub}
            userProfile={userProfile}
            onAwardGift={customOnAwardGift}
            isDualPlayer={isDual}
          />
        );
      case 'visual_sequence':
        return (
          <VisualMatrixTestView
            onEarnStars={customOnEarnStars}
            onBack={handleBackToHub}
            userProfile={userProfile}
            onAwardGift={customOnAwardGift}
            isDualPlayer={isDual}
          />
        );
      case 'memory':
        return (
          <MemoryGame
            onEarnStars={customOnEarnStars}
            onBack={handleBackToHub}
            userProfile={userProfile}
            onAwardGift={customOnAwardGift}
            isDualPlayer={isDual}
          />
        );
      case 'odd_one_out':
        return (
          <OddOneOutGame
            onEarnStars={customOnEarnStars}
            onBack={handleBackToHub}
            userProfile={userProfile}
            onAwardGift={customOnAwardGift}
            isDualPlayer={isDual}
          />
        );
      case 'picture_quiz':
        return (
          <PictureQuizGame
            onEarnStars={customOnEarnStars}
            onBack={handleBackToHub}
            onOpenCertificate={isDual ? undefined : onOpenCertificate}
            userProfile={userProfile}
            userName={userName}
            onAwardGift={customOnAwardGift}
            isDualPlayer={isDual}
          />
        );
      case 'size_compare':
        return (
          <SizeCompareGame
            onEarnStars={customOnEarnStars}
            onBack={handleBackToHub}
            userProfile={userProfile}
            onAwardGift={customOnAwardGift}
            isDualPlayer={isDual}
          />
        );
      case 'counting':
        return (
          <CountingGame
            onEarnStars={customOnEarnStars}
            onBack={handleBackToHub}
            userProfile={userProfile}
            onAwardGift={customOnAwardGift}
            isDualPlayer={isDual}
          />
        );
      case 'sorting':
        return (
          <SortingGame
            onEarnStars={customOnEarnStars}
            onBack={handleBackToHub}
            userProfile={userProfile}
            onAwardGift={customOnAwardGift}
            isDualPlayer={isDual}
          />
        );
      case 'coloring':
        return (
          <ColoringGame
            onEarnStars={customOnEarnStars}
            onBack={handleBackToHub}
            userProfile={userProfile}
            onAwardGift={customOnAwardGift}
            isDualPlayer={isDual}
          />
        );
    }
  };

  // Active game view: supports both 1-player and 2-player simultaneous competition
  if (activeGame !== null && !isTimeLimitLocked) {
    const activeMeta = ALL_GAMES.find((g) => g.id === activeGame) || {
      id: activeGame,
      title: activeGame === 'size_compare' ? 'Katta-Kiçik' : 'Sanaş',
      emoji: activeGame === 'size_compare' ? '📏' : '🔢',
      starsReward: 2,
      dualTargetScore: 6,
    };

    if (playerMode === 2) {
      return (
        <TwoPlayerGameArena
          gameTitle={activeMeta.title}
          gameEmoji={activeMeta.emoji}
          targetScore={activeMeta.dualTargetScore}
          starsReward={activeMeta.starsReward}
          onBack={handleBackToHub}
          onSwitchToSingle={() => handleSwitchMode(1)}
          onEarnStars={handleGameEarnStars}
          onAwardGift={onAwardGift}
          renderPlayer={(_playerNum, onPlayerScore, onPlayerGift) =>
            renderGameInstance(activeGame, true, onPlayerScore, onPlayerGift)
          }
        />
      );
    }

    return (
      <div className="w-full">
        {/* Compact Mode Switcher Bar in 1-Player Game */}
        <div className="max-w-6xl mx-auto px-3 sm:px-6 mb-2 flex justify-end">
          <div className="inline-flex items-center p-1 rounded-2xl bg-white/95 border border-slate-200 shadow-xs">
            <button
              type="button"
              className="px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm flex items-center gap-1.5 bg-indigo-600 text-white shadow-xs whitespace-nowrap"
            >
              <User className="w-3.5 h-3.5" />
              <span>1 Bola</span>
            </button>
            <button
              onClick={() => handleSwitchMode(2)}
              className="px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm flex items-center gap-1.5 text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer whitespace-nowrap"
            >
              <Users className="w-3.5 h-3.5 text-orange-500" />
              <span>2 Bola</span>
            </button>
          </div>
        </div>
        {renderGameInstance(
          activeGame,
          false,
          activeGame === 'writing' ? onEarnStars : handleGameEarnStars,
          onAwardGift
        )}
      </div>
    );
  }

  return (
    <div className="relative min-h-[calc(100vh-140px)] w-full pb-12 select-none">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 pt-3 sm:pt-4">
        {/* Top Mode Toggle: 1 Bola vs 2 Bola */}
        <div className="flex justify-center mb-4 sm:mb-5">
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-[22px] bg-white/95 border-2 border-white shadow-md">
            <button
              onClick={() => handleSwitchMode(1)}
              className={`min-h-[44px] px-4 sm:px-6 py-2 rounded-2xl font-black text-sm sm:text-base flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                playerMode === 1
                  ? 'bg-indigo-600 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <User className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>1 Bola</span>
            </button>
            <button
              onClick={() => handleSwitchMode(2)}
              className={`min-h-[44px] px-4 sm:px-6 py-2 rounded-2xl font-black text-sm sm:text-base flex items-center gap-2 transition-all cursor-pointer whitespace-nowrap ${
                playerMode === 2
                  ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-sm'
                  : 'text-slate-700 hover:bg-slate-100'
              }`}
            >
              <Users className="w-4 h-4 sm:w-5 sm:h-5" />
              <span>2 Bola</span>
            </button>
          </div>
        </div>

        {/* Time Limit Lock Banner */}
        {isTimeLimitLocked && (
          <div className="mb-5 bg-white/95 border border-rose-200 rounded-2xl p-4 shadow-sm flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200 flex items-center justify-center text-rose-700 shrink-0">
                <Lock className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <p className="text-sm sm:text-base font-black text-slate-900">
                  Bugungi vaqt tugadi — öyinlar qulflandi
                </p>
                <p className="text-xs font-semibold text-slate-600">
                  Ertaga yana davom etamiz yoki ota-ona ruxsati bilan vaqt qöşing.
                </p>
              </div>
            </div>
            {onRequestUnlockTime && (
              <button
                type="button"
                onClick={() => {
                  soundFx.playClick();
                  onRequestUnlockTime();
                }}
                className="px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ShieldCheck className="w-4 h-4 text-amber-300" />
                <span>Ota-ona ruxsati</span>
              </button>
            )}
          </div>
        )}

        {/* 3D Tactile Games Grid (Claymorphic Style) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-3 sm:gap-5 md:gap-6">
          {displayedGames.map((game) => (
            <button
              key={game.id}
              id={`btn-game-${game.id}`}
              aria-disabled={isTimeLimitLocked}
              onClick={() => handleStartGame(game)}
              style={{
                backgroundColor: game.cardBgHex,
                boxShadow: isTimeLimitLocked
                  ? `0 6px 0px ${game.cardShadowHex}`
                  : `0 10px 0px ${game.cardShadowHex}, 0 16px 22px rgba(0,0,0,0.22)`,
              }}
              className={`group relative rounded-[28px] sm:rounded-[34px] p-4 sm:p-6 flex flex-col items-center justify-between border-2 border-white/60 transition-all duration-150 select-none overflow-hidden ${
                isTimeLimitLocked
                  ? 'opacity-65 grayscale-[30%] cursor-not-allowed'
                  : 'transform hover:-translate-y-1 hover:brightness-105 active:translate-y-2 active:brightness-95 cursor-pointer'
              }`}
            >
              {/* Top glossy reflection rim */}
              <div className="absolute inset-x-4 top-1 h-3 bg-gradient-to-b from-white/40 to-transparent rounded-full pointer-events-none" />

              {/* Top-Right Star Pill Badge or Lock */}
              {isTimeLimitLocked ? (
                <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 bg-slate-900/85 text-white rounded-full px-2.5 py-1 shadow-sm flex items-center gap-1 z-10 text-xs font-bold">
                  <Lock className="w-3.5 h-3.5" />
                  <span>Qulflangan</span>
                </div>
              ) : (
                <div className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 bg-white rounded-full px-2 sm:px-2.5 py-0.5 shadow-sm flex items-center gap-1 border border-amber-100/60 z-10">
                  <span className="text-amber-500 text-xs sm:text-sm">⭐</span>
                  <span className="text-amber-600 font-black text-xs sm:text-sm tracking-tight tabular-nums">
                    +{game.starsReward}
                  </span>
                </div>
              )}

              {/* Giant 3D Toy Emoji Visual */}
              <div
                className={`w-full flex items-center justify-center my-2 sm:my-3 filter drop-shadow-[0_8px_14px_rgba(0,0,0,0.25)] transition-transform duration-200 ${
                  isTimeLimitLocked ? '' : 'group-hover:scale-110 group-active:scale-95'
                }`}
              >
                <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-white/25 backdrop-blur-xs border-2 border-white/60 flex items-center justify-center text-5xl sm:text-6xl shadow-inner">
                  {isTimeLimitLocked ? '🔒' : game.emoji}
                </div>
              </div>

              {/* Clean Title with Heavy 3D Text Outline */}
              <h3
                className="text-white font-black text-base sm:text-xl tracking-tight text-center leading-tight mb-3 select-none"
                style={{
                  textShadow: `0 2px 0 ${game.textShadowHex}, 0 3px 0 ${game.textShadowHex}, 0 4px 6px rgba(0,0,0,0.35)`,
                }}
              >
                {game.title}
              </h3>

              {/* Bottom Pill Button: "O'ynash" or "Vaqt tugadi" */}
              <div className="w-auto px-4 sm:px-6 py-1 sm:py-1.5 rounded-full bg-white shadow-[0_3px_8px_rgba(0,0,0,0.18)] flex items-center justify-center gap-1.5 text-slate-800 font-black text-xs sm:text-sm whitespace-nowrap">
                {isTimeLimitLocked ? (
                  <>
                    <Lock className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                    <span className="text-rose-700">Vaqt tugadi</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-500 fill-orange-500 shrink-0" />
                    <span>{playerMode === 2 ? '2 Bola' : "Öynaş"}</span>
                  </>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

