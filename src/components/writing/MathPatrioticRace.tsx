import React, { useState, useEffect, useRef, useCallback } from 'react';
import { RotateCcw, Trophy, Volume2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { AppLanguage } from '../../data/alphabetNumbersData';
import {
  generateProgressiveMathRace,
  getMathRaceText,
  RaceMathQuestion,
  TOTAL_RACE_QUESTIONS,
} from '../../data/mathRaceData';
import {
  BAYROQ_TOTAL_STEPS,
  GERB_TOTAL_STEPS,
  PatrioticArtworkSvg,
  PatrioticArtworkType,
} from './PatrioticArtworkSvg';
import { soundFx, speakLanguage, SupportedSpeechLang } from '../../utils/audio';
import { recordTopicAttempt } from '../../utils/learningAnalytics';

interface MathPatrioticRaceProps {
  players: 1 | 2;
  lang: AppLanguage;
  filterOp: '+' | '-' | 'all';
  onEarnStars: (stars: number) => void;
  onTaskProgress?: () => void;
  onAwardGift?: () => void;
}

interface PlayerState {
  questions: RaceMathQuestion[];
  solvedCount: number; // 0 .. 14 (0..7 = Gerb, 8..13 = Bayroq, 14 = Done)
  wrongOption: number | null;
  lockedUntil: number;
  correctOptionFlash: number | null;
  stageBanner: string | null;
}

function createInitialPlayerState(
  filterOp: '+' | '-' | 'all',
  playerKey: string
): PlayerState {
  return {
    questions: generateProgressiveMathRace(filterOp, playerKey),
    solvedCount: 0,
    wrongOption: null,
    lockedUntil: 0,
    correctOptionFlash: null,
    stageBanner: null,
  };
}

function getArtworkProgress(solvedCount: number): {
  artwork: PatrioticArtworkType;
  filled: number;
  total: number;
  gerbComplete: boolean;
} {
  if (solvedCount < GERB_TOTAL_STEPS) {
    return {
      artwork: 'gerb',
      filled: solvedCount,
      total: GERB_TOTAL_STEPS,
      gerbComplete: false,
    };
  }
  return {
    artwork: 'bayroq',
    filled: Math.min(BAYROQ_TOTAL_STEPS, solvedCount - GERB_TOTAL_STEPS),
    total: BAYROQ_TOTAL_STEPS,
    gerbComplete: true,
  };
}

export const MathPatrioticRace: React.FC<MathPatrioticRaceProps> = ({
  players,
  lang,
  filterOp,
  onEarnStars,
  onTaskProgress,
  onAwardGift,
}) => {
  const t = getMathRaceText(lang);

  const [p1, setP1] = useState<PlayerState>(() =>
    createInitialPlayerState(filterOp, 'p1')
  );
  const [p2, setP2] = useState<PlayerState>(() =>
    createInitialPlayerState(filterOp, 'p2')
  );
  const p1Ref = useRef<PlayerState>(p1);
  const p2Ref = useRef<PlayerState>(p2);
  p1Ref.current = p1;
  p2Ref.current = p2;

  const [winner, setWinner] = useState<1 | 2 | null>(null);
  const winnerRef = useRef<1 | 2 | null>(null);
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  const resetRace = useCallback(() => {
    clearTimers();
    winnerRef.current = null;
    setWinner(null);
    const next1 = createInitialPlayerState(filterOp, 'p1');
    const next2 = createInitialPlayerState(filterOp, 'p2');
    p1Ref.current = next1;
    p2Ref.current = next2;
    setP1(next1);
    setP2(next2);
  }, [clearTimers, filterOp]);

  // Reset when mode (1P vs 2P) or operator filter changes
  useEffect(() => {
    resetRace();
  }, [players, filterOp, resetRace]);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const speakEquation = (q: RaceMathQuestion) => {
    const opWord =
      lang === 'ru'
        ? q.operation === '+'
          ? 'плюс'
          : 'минус'
        : lang === 'en'
        ? q.operation === '+'
          ? 'plus'
          : 'minus'
        : q.operation === '+'
        ? "qo'shuv"
        : 'ayruv';
    speakLanguage(`${q.num1} ${opWord} ${q.num2}`, lang as SupportedSpeechLang);
  };

  const handleAnswer = useCallback(
    (playerNum: 1 | 2, chosenOption: number) => {
      if (winnerRef.current !== null) return;

      const now = Date.now();
      const playerRef = playerNum === 1 ? p1Ref : p2Ref;
      const setPlayer = playerNum === 1 ? setP1 : setP2;
      const prev = playerRef.current;

      if (prev.solvedCount >= TOTAL_RACE_QUESTIONS) return;
      if (now < prev.lockedUntil) return;
      if (prev.correctOptionFlash !== null) return;

      const currentQ = prev.questions[prev.solvedCount];
      if (!currentQ) return;

      if (chosenOption === currentQ.result) {
        const nextSolved = prev.solvedCount + 1;
        const justFinishedGerb = nextSolved === GERB_TOTAL_STEPS;
        const justFinishedAll = nextSolved >= TOTAL_RACE_QUESTIONS;

        const nextFlashState: PlayerState = {
          ...prev,
          correctOptionFlash: chosenOption,
          wrongOption: null,
        };
        playerRef.current = nextFlashState;
        setPlayer(nextFlashState);

        recordTopicAttempt(
          'math',
          true,
          `${currentQ.num1} ${currentQ.operation} ${currentQ.num2}`
        );

        if (justFinishedAll) {
          winnerRef.current = playerNum;
          setWinner(playerNum);
          soundFx.playFanfare();
          confetti({
            particleCount: 110,
            spread: 90,
            origin: {
              x: players === 2 ? (playerNum === 1 ? 0.25 : 0.75) : 0.5,
              y: 0.55,
            },
          });
          onEarnStars(players === 2 ? 6 : 5);
          onTaskProgress?.();
          onAwardGift?.();

          const winMsg = players === 1 ? t.allDone1P : t.allDone2P(playerNum);
          speakLanguage(winMsg, lang as SupportedSpeechLang);
        } else if (justFinishedGerb) {
          soundFx.playSuccess();
          confetti({
            particleCount: 45,
            spread: 65,
            origin: {
              x: players === 2 ? (playerNum === 1 ? 0.25 : 0.75) : 0.5,
              y: 0.45,
            },
          });
          onEarnStars(2);
          speakLanguage(t.gerbDone, lang as SupportedSpeechLang);
        } else {
          soundFx.playStar();
          if (players === 1) {
            onEarnStars(1);
          }
        }

        const advanceTimer = setTimeout(() => {
          setPlayer((curr) => ({
            ...curr,
            solvedCount: nextSolved,
            correctOptionFlash: null,
            wrongOption: null,
            stageBanner: justFinishedGerb ? t.gerbDone : curr.stageBanner,
          }));

          if (justFinishedGerb) {
            const clearBanner = setTimeout(() => {
              setPlayer((curr) => ({ ...curr, stageBanner: null }));
            }, 1700);
            timersRef.current.push(clearBanner);
          }
        }, 200);
        timersRef.current.push(advanceTimer);
        return;
      }

      // Wrong answer: brief gentle penalty lock only for this player
      const nextWrongState: PlayerState = {
        ...prev,
        wrongOption: chosenOption,
        lockedUntil: now + 620,
      };
      playerRef.current = nextWrongState;
      setPlayer(nextWrongState);

      soundFx.playGentleRetry();
      recordTopicAttempt(
        'math',
        false,
        `${currentQ.num1} ${currentQ.operation} ${currentQ.num2} != ${chosenOption}`
      );

      const unlockTimer = setTimeout(() => {
        setPlayer((curr) => ({
          ...curr,
          wrongOption: null,
          lockedUntil: 0,
        }));
      }, 620);
      timersRef.current.push(unlockTimer);
    },
    [lang, onAwardGift, onEarnStars, onTaskProgress, players, t]
  );

  // Desktop keyboard support: Player 1 uses 1/2/3 (or A/S/D), Player 2 uses 7/8/9 (or J/K/L)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (winnerRef.current !== null) return;
      const key = e.key.toLowerCase();

      const p1Idx =
        key === '1' || key === 'a'
          ? 0
          : key === '2' || key === 's'
          ? 1
          : key === '3' || key === 'd'
          ? 2
          : -1;
      if (p1Idx >= 0) {
        const q = p1.questions[p1.solvedCount];
        if (q && q.options[p1Idx] !== undefined) {
          handleAnswer(1, q.options[p1Idx]);
        }
        return;
      }

      if (players === 2) {
        const p2Idx =
          key === '7' || key === 'j'
            ? 0
            : key === '8' || key === 'k'
            ? 1
            : key === '9' || key === 'l'
            ? 2
            : -1;
        if (p2Idx >= 0) {
          const q = p2.questions[p2.solvedCount];
          if (q && q.options[p2Idx] !== undefined) {
            handleAnswer(2, q.options[p2Idx]);
          }
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleAnswer, p1.questions, p1.solvedCount, p2.questions, p2.solvedCount, players]);

  const renderArena = (playerNum: 1 | 2, state: PlayerState) => {
    const isP1 = playerNum === 1;
    const accent = isP1
      ? {
          ring: 'border-sky-200',
          headerText: 'text-sky-900',
          barBg: 'bg-sky-100',
          barFill: 'bg-sky-500',
          btnBg: '#0284C7',
          btnShadow: '#0369A1',
          stageBg: 'bg-sky-50/50',
        }
      : {
          ring: 'border-amber-200',
          headerText: 'text-amber-900',
          barBg: 'bg-amber-100',
          barFill: 'bg-amber-500',
          btnBg: '#EA580C',
          btnShadow: '#C2410C',
          stageBg: 'bg-amber-50/50',
        };

    const { artwork, filled, total, gerbComplete } = getArtworkProgress(state.solvedCount);
    const currentQ =
      state.questions[Math.min(state.solvedCount, state.questions.length - 1)];
    const totalPct = Math.round((state.solvedCount / TOTAL_RACE_QUESTIONS) * 100);
    const tierLabel =
      currentQ.tier === 1
        ? t.stageEasy
        : currentQ.tier === 2
        ? t.stageMedium
        : currentQ.tier === 3
        ? t.stageHard
        : t.stageExpert;

    const isLocked = Date.now() < state.lockedUntil;
    const isThisWinner = winner === playerNum;

    return (
      <div
        className={`bg-white rounded-3xl p-4 sm:p-5 border-2 ${accent.ring} shadow-lg flex flex-col justify-between transition-transform duration-200 ${
          isThisWinner ? 'ring-4 ring-emerald-400' : ''
        }`}
      >
        {/* Top Row: Player / Artwork Title + Clean Unboxed Progress */}
        <div>
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-slate-100">
            <div className="flex items-center gap-2 min-w-0">
              {players === 2 && (
                <span className={`text-sm sm:text-base font-black whitespace-nowrap ${accent.headerText}`}>
                  {isP1 ? t.player1 : t.player2}
                </span>
              )}
              {players === 2 && (
                <span className="text-slate-300 font-bold" aria-hidden="true">·</span>
              )}
              <span className="text-sm sm:text-base font-extrabold text-slate-800 whitespace-nowrap">
                {artwork === 'gerb' ? t.gerb : t.bayroq}
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-slate-500 tabular-nums whitespace-nowrap shrink-0">
              <span>{tierLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="text-slate-800 font-black">
                {filled} / {total}
              </span>
            </div>
          </div>

          {/* Smooth Combined Progress Strip (Gerb + Bayroq) */}
          <div className={`mt-2.5 h-2 w-full rounded-full ${accent.barBg} overflow-hidden`}>
            <div
              className={`h-full rounded-full ${accent.barFill} transition-all duration-300`}
              style={{ width: `${totalPct}%` }}
            />
          </div>
        </div>

        {/* Patriotic Artwork Stage (Colorless -> Color per Correct Answer) */}
        <div
          className={`relative my-3 rounded-2xl ${accent.stageBg} border border-slate-100 p-3 flex flex-col items-center justify-center min-h-[190px] sm:min-h-[220px]`}
        >
          {/* Mini Gerb -> Bayroq step indicator */}
          <div className="w-full flex items-center justify-between text-xs font-bold text-slate-500 mb-1 px-1">
            <span className={gerbComplete ? 'text-emerald-600' : 'text-slate-800'}>
              {gerbComplete ? `✓ ${t.gerb}` : `1. ${t.gerb}`}
            </span>
            <span className={artwork === 'bayroq' ? 'text-slate-800' : 'text-slate-400'}>
              2. {t.bayroq}
            </span>
          </div>

          <div
            className={`w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center transition-transform duration-300 ${
              state.correctOptionFlash !== null ? 'scale-105' : 'scale-100'
            }`}
          >
            <PatrioticArtworkSvg type={artwork} filledSteps={filled} className="w-full h-full drop-shadow-sm" />
          </div>

          {state.stageBanner && (
            <div className="mt-1 px-3 py-1 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-black shadow-sm">
              {state.stageBanner}
            </div>
          )}
        </div>

        {/* Equation & Tactile Answer Buttons */}
        <div className="pt-1">
          <div className="flex items-center justify-center gap-2.5 mb-3">
            <div className="text-3xl sm:text-4xl font-black text-slate-900 tabular-nums tracking-tight">
              {currentQ.num1} {currentQ.operation === '+' ? '+' : '−'} {currentQ.num2} ={' '}
              <span className="text-emerald-600">
                {state.correctOptionFlash !== null ? currentQ.result : '?'}
              </span>
            </div>

            {players === 1 && (
              <button
                type="button"
                onClick={() => speakEquation(currentQ)}
                aria-label="Eshitish"
                className="p-2 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-800 transition-transform active:scale-95 cursor-pointer shrink-0"
              >
                <Volume2 className="w-5 h-5" />
              </button>
            )}
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            {currentQ.options.map((opt) => {
              const isFlashingCorrect = state.correctOptionFlash === opt;
              const isWrong = state.wrongOption === opt;

              let bg = accent.btnBg;
              let shadow = accent.btnShadow;
              if (isFlashingCorrect) {
                bg = '#10B981';
                shadow = '#059669';
              } else if (isWrong) {
                bg = '#EF4444';
                shadow = '#DC2626';
              }

              return (
                <button
                  key={`${currentQ.id}_${opt}`}
                  type="button"
                  disabled={isLocked || winner !== null}
                  onPointerDown={(e) => {
                    e.preventDefault();
                    handleAnswer(playerNum, opt);
                  }}
                  style={{
                    backgroundColor: bg,
                    boxShadow: isWrong
                      ? `0 2px 0px ${shadow}`
                      : `0 6px 0px ${shadow}, 0 8px 14px rgba(15, 23, 42, 0.14)`,
                  }}
                  className={`min-h-[58px] sm:min-h-[66px] rounded-2xl border-2 border-white/60 text-white text-2xl sm:text-3xl font-black tabular-nums transition-transform duration-100 active:translate-y-1 cursor-pointer select-none touch-manipulation ${
                    isFlashingCorrect ? 'scale-105 ring-4 ring-emerald-200' : ''
                  } ${isWrong ? 'translate-y-1 opacity-90' : ''}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="relative">
      {/* Arena Layout: Centered Single Card (1P) OR Side-by-Side Split Arena (2P) */}
      <div
        className={
          players === 2
            ? 'grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 items-stretch'
            : 'max-w-xl mx-auto'
        }
      >
        {renderArena(1, p1)}
        {players === 2 && renderArena(2, p2)}
      </div>

      {/* Victory Overlay */}
      {winner !== null && (
        <div className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-md w-full text-center shadow-2xl border-2 border-amber-200">
            <div className="w-16 h-16 mx-auto mb-3 rounded-2xl bg-amber-100 text-amber-600 flex items-center justify-center">
              <Trophy className="w-9 h-9" />
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 mb-2">
              {players === 1 ? t.allDone1P : `${winner === 1 ? t.player1 : t.player2} — ${t.winner}!`}
            </h3>

            <div className="flex items-center justify-center gap-4 my-4">
              <div className="w-24 h-24">
                <PatrioticArtworkSvg type="gerb" filledSteps={GERB_TOTAL_STEPS} />
              </div>
              <div className="w-28 h-24">
                <PatrioticArtworkSvg type="bayroq" filledSteps={BAYROQ_TOTAL_STEPS} />
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                soundFx.playClick();
                resetRace();
              }}
              className="mt-2 w-full py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-base flex items-center justify-center gap-2 shadow-md transition-transform active:scale-95 cursor-pointer whitespace-nowrap"
            >
              <RotateCcw className="w-5 h-5" />
              <span>{t.restart}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
