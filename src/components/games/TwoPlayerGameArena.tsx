import React, { useState, useRef, useEffect, useCallback } from 'react';
import { ArrowLeft, RotateCcw, Trophy, User, Users, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';
import { soundFx, setDualArenaQuietSpeech, speakArenaAnnouncement, stopSpeech } from '../../utils/audio';

interface TwoPlayerGameArenaProps {
  gameTitle: string;
  gameEmoji: string;
  targetScore: number;
  starsReward: number;
  onBack: () => void;
  onSwitchToSingle: () => void;
  onEarnStars: (stars: number) => void;
  onAwardGift?: () => void;
  renderPlayer: (
    playerNum: 1 | 2,
    onPlayerScore: (points: number) => void,
    onPlayerGift: () => void
  ) => React.ReactNode;
}

export const TwoPlayerGameArena: React.FC<TwoPlayerGameArenaProps> = ({
  gameTitle,
  gameEmoji,
  targetScore,
  starsReward,
  onBack,
  onSwitchToSingle,
  onEarnStars,
  onAwardGift,
  renderPlayer,
}) => {
  const [p1Score, setP1Score] = useState<number>(0);
  const [p2Score, setP2Score] = useState<number>(0);
  const [winner, setWinner] = useState<1 | 2 | null>(null);
  const [roundKey, setRoundKey] = useState<number>(0);

  const p1ScoreRef = useRef<number>(0);
  const p2ScoreRef = useRef<number>(0);
  const winnerRef = useRef<1 | 2 | null>(null);

  // Silence overlapping mid-round speech in 2-player simultaneous mode
  useEffect(() => {
    setDualArenaQuietSpeech(true);
    return () => {
      setDualArenaQuietSpeech(false);
    };
  }, []);

  const declareWinner = useCallback(
    (playerNum: 1 | 2) => {
      if (winnerRef.current !== null) return;
      winnerRef.current = playerNum;
      setWinner(playerNum);

      soundFx.playFanfare();
      confetti({
        particleCount: 110,
        spread: 95,
        origin: { x: playerNum === 1 ? 0.28 : 0.72, y: 0.5 },
      });

      onEarnStars(starsReward + 2);
      onAwardGift?.();

      const msg =
        playerNum === 1
          ? "Barakalla! 1-bola birinchi bo'lib g'olib bo'ldi!"
          : "Barakalla! 2-bola birinchi bo'lib g'olib bo'ldi!";
      speakArenaAnnouncement(msg, 'uz');
    },
    [onEarnStars, onAwardGift, starsReward]
  );

  const handlePlayerScore = useCallback(
    (playerNum: 1 | 2, points: number) => {
      if (winnerRef.current !== null) return;
      const safePoints = Math.max(1, points);

      if (playerNum === 1) {
        const next = p1ScoreRef.current + safePoints;
        p1ScoreRef.current = next;
        setP1Score(next);
        if (next >= targetScore) {
          declareWinner(1);
        }
      } else {
        const next = p2ScoreRef.current + safePoints;
        p2ScoreRef.current = next;
        setP2Score(next);
        if (next >= targetScore) {
          declareWinner(2);
        }
      }
    },
    [targetScore, declareWinner]
  );

  const handlePlayerGift = useCallback(() => {
    // Gifts are awarded at match victory so mid-round popups don't block the other player
  }, []);

  const handleRestart = () => {
    soundFx.playClick();
    stopSpeech();
    p1ScoreRef.current = 0;
    p2ScoreRef.current = 0;
    winnerRef.current = null;
    setP1Score(0);
    setP2Score(0);
    setWinner(null);
    setRoundKey((k) => k + 1);
  };

  const p1Pct = Math.min(100, Math.round((p1Score / targetScore) * 100));
  const p2Pct = Math.min(100, Math.round((p2Score / targetScore) * 100));

  return (
    <div className="w-full max-w-[1440px] mx-auto px-2 sm:px-4 pb-10 select-none">
      {/* Unified Shared Top Bar */}
      <div className="bg-white/95 backdrop-blur-md rounded-[26px] border-2 border-slate-200/90 shadow-md p-2.5 sm:p-3.5 mb-3 flex flex-wrap items-center justify-between gap-2.5">
        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => {
              soundFx.playClick();
              stopSpeech();
              onBack();
            }}
            className="min-h-[42px] px-3 sm:px-4 py-2 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-xs sm:text-sm flex items-center gap-1.5 transition-transform active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Orqaga</span>
          </button>

          <div className="flex items-center gap-2">
            <span className="text-2xl">{gameEmoji}</span>
            <h2 className="text-base sm:text-lg font-black text-slate-900 whitespace-nowrap">
              {gameTitle}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Mode Switcher: 1 Bola | 2 Bola */}
          <div className="inline-flex items-center p-1 rounded-2xl bg-slate-100 border border-slate-200">
            <button
              onClick={() => {
                soundFx.playClick();
                onSwitchToSingle();
              }}
              className="px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm flex items-center gap-1.5 text-slate-600 hover:text-slate-900 transition-colors cursor-pointer whitespace-nowrap"
            >
              <User className="w-3.5 h-3.5" />
              <span>1 Bola</span>
            </button>
            <button
              type="button"
              className="px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm flex items-center gap-1.5 bg-indigo-600 text-white shadow-xs whitespace-nowrap"
            >
              <Users className="w-3.5 h-3.5" />
              <span>2 Bola</span>
            </button>
          </div>

          <button
            onClick={handleRestart}
            title="Qayta boshlash"
            className="min-h-[40px] px-3 py-1.5 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-900 font-black text-xs sm:text-sm flex items-center gap-1.5 border border-amber-300 transition-transform active:scale-95 cursor-pointer whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden sm:inline">Qayta</span>
          </button>
        </div>
      </div>

      {/* Live Dual Race Scoreboard */}
      <div className="bg-white/95 backdrop-blur-md rounded-[24px] border-2 border-indigo-100 shadow-sm p-3 mb-4">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-4">
          {/* Player 1 Meter */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-black text-xs sm:text-sm text-sky-700 flex items-center gap-1.5 whitespace-nowrap">
                <span className="w-6 h-6 rounded-lg bg-sky-500 text-white inline-flex items-center justify-center text-xs font-black">
                  1
                </span>
                <span>1-Bola</span>
              </span>
              <span className="font-black text-xs sm:text-sm text-sky-800 tabular-nums whitespace-nowrap">
                {p1Score} / {targetScore} ⭐
              </span>
            </div>
            <div className="h-3 bg-sky-100 rounded-full overflow-hidden border border-sky-200">
              <div
                className="h-full bg-gradient-to-r from-sky-400 to-blue-600 rounded-full transition-all duration-300"
                style={{ width: `${Math.max(4, p1Pct)}%` }}
              />
            </div>
          </div>

          {/* Center VS Trophy */}
          <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center shadow-md border-2 border-white shrink-0">
            <Trophy className="w-5 h-5 sm:w-6 sm:h-6" />
          </div>

          {/* Player 2 Meter */}
          <div className="flex flex-col gap-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-black text-xs sm:text-sm text-orange-800 tabular-nums whitespace-nowrap">
                {p2Score} / {targetScore} ⭐
              </span>
              <span className="font-black text-xs sm:text-sm text-orange-700 flex items-center gap-1.5 whitespace-nowrap">
                <span>2-Bola</span>
                <span className="w-6 h-6 rounded-lg bg-orange-500 text-white inline-flex items-center justify-center text-xs font-black">
                  2
                </span>
              </span>
            </div>
            <div className="h-3 bg-orange-100 rounded-full overflow-hidden border border-orange-200">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-orange-500 rounded-full transition-all duration-300"
                style={{ width: `${Math.max(4, p2Pct)}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Split Side-by-Side Game Arena */}
      <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-4 items-start">
        {/* Player 1 Board */}
        <div
          key={`p1-${roundKey}`}
          className={`rounded-[30px] border-3 p-2.5 sm:p-3.5 transition-shadow ${
            winner === 1
              ? 'border-emerald-400 bg-emerald-50/60 shadow-xl ring-4 ring-emerald-200'
              : 'border-sky-300 bg-sky-50/45 shadow-md'
          }`}
        >
          <div className="flex items-center justify-between px-2 pb-2.5 mb-2 border-b border-sky-200/70">
            <span className="font-black text-sm sm:text-base text-sky-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-sky-500 text-white inline-flex items-center justify-center text-sm shadow-xs">
                1
              </span>
              <span>1-Bola</span>
            </span>
            <span className="font-black text-xs sm:text-sm text-sky-800 tabular-nums">
              {p1Score} / {targetScore} ⭐
            </span>
          </div>
          {renderPlayer(
            1,
            (pts) => handlePlayerScore(1, pts),
            handlePlayerGift
          )}
        </div>

        {/* Player 2 Board */}
        <div
          key={`p2-${roundKey}`}
          className={`rounded-[30px] border-3 p-2.5 sm:p-3.5 transition-shadow ${
            winner === 2
              ? 'border-emerald-400 bg-emerald-50/60 shadow-xl ring-4 ring-emerald-200'
              : 'border-orange-300 bg-orange-50/45 shadow-md'
          }`}
        >
          <div className="flex items-center justify-between px-2 pb-2.5 mb-2 border-b border-orange-200/70">
            <span className="font-black text-sm sm:text-base text-orange-900 flex items-center gap-2">
              <span className="w-7 h-7 rounded-xl bg-orange-500 text-white inline-flex items-center justify-center text-sm shadow-xs">
                2
              </span>
              <span>2-Bola</span>
            </span>
            <span className="font-black text-xs sm:text-sm text-orange-800 tabular-nums">
              {p2Score} / {targetScore} ⭐
            </span>
          </div>
          {renderPlayer(
            2,
            (pts) => handlePlayerScore(2, pts),
            handlePlayerGift
          )}
        </div>

        {/* Shared Victory Overlay */}
        {winner !== null && (
          <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
            <div className="bg-white rounded-[36px] border-4 border-amber-300 shadow-2xl max-w-md w-full p-6 sm:p-8 text-center animate-in zoom-in-95 duration-200">
              <div className="w-20 h-20 mx-auto mb-3 rounded-3xl bg-gradient-to-br from-amber-400 to-orange-500 text-white flex items-center justify-center text-4xl shadow-lg">
                🏆
              </div>

              <h3 className="text-2xl sm:text-3xl font-black text-slate-900">
                {winner}-Bola G&apos;olib!
              </h3>

              <p className="text-sm sm:text-base font-bold text-slate-600 mt-1.5">
                {p1Score} ⭐ — {p2Score} ⭐
              </p>

              <div className="mt-3 inline-flex items-center gap-2 px-4 py-1.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-black text-sm">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>+{starsReward + 2} ⭐ · +1 🎁</span>
              </div>

              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleRestart}
                  className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl bg-gradient-to-r from-indigo-600 to-blue-600 hover:brightness-105 text-white font-black text-base flex items-center justify-center gap-2 shadow-lg cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
                >
                  <RotateCcw className="w-5 h-5" />
                  <span>Qayta o&apos;ynash</span>
                </button>
                <button
                  onClick={() => {
                    soundFx.playClick();
                    stopSpeech();
                    onBack();
                  }}
                  className="w-full sm:w-auto min-h-[48px] px-5 py-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-black text-base flex items-center justify-center gap-2 cursor-pointer transition-transform active:scale-95 whitespace-nowrap"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>O&apos;yinlar</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
