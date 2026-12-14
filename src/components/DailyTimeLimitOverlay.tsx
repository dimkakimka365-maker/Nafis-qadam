import React, { useState, useMemo } from 'react';
import { Clock, ShieldCheck, Users, PlusCircle, CheckCircle2, X } from 'lucide-react';
import { DailyTimeStatus, formatDurationMMSS } from '../utils/dailyTimeLimit';
import { soundFx, speakUzbek } from '../utils/audio';

interface DailyTimeLimitOverlayProps {
  isOpen: boolean;
  childName: string;
  timeStatus: DailyTimeStatus;
  onAddBonusMinutes: (minutes: number) => void;
  onSwitchProfile: () => void;
  onClose?: () => void;
}

function createMathChallenge(): { a: number; b: number; answer: number } {
  const a = 6 + Math.floor(Math.random() * 4); // 6..9
  const b = 4 + Math.floor(Math.random() * 6); // 4..9
  return { a, b, answer: a * b };
}

export const DailyTimeLimitOverlay: React.FC<DailyTimeLimitOverlayProps> = ({
  isOpen,
  childName,
  timeStatus,
  onAddBonusMinutes,
  onSwitchProfile,
  onClose,
}) => {
  const [showParentGate, setShowParentGate] = useState(false);
  const [challenge, setChallenge] = useState(() => createMathChallenge());
  const [answerInput, setAnswerInput] = useState('');
  const [selectedExtraMinutes, setSelectedExtraMinutes] = useState<number>(5);
  const [errorText, setErrorText] = useState('');

  const usedMinutesRounded = useMemo(
    () => Math.round(timeStatus.usedSeconds / 60),
    [timeStatus.usedSeconds]
  );

  if (!isOpen) return null;

  const handleOpenParentGate = () => {
    soundFx.playClick();
    setChallenge(createMathChallenge());
    setAnswerInput('');
    setErrorText('');
    setShowParentGate((prev) => !prev);
  };

  const handleParentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numeric = parseInt(answerInput.trim(), 10);
    if (Number.isNaN(numeric) || numeric !== challenge.answer) {
      soundFx.playGentleRetry();
      setErrorText("Javob notöğri. Qaytadan hisoblab köring.");
      return;
    }

    soundFx.playSuccess();
    onAddBonusMinutes(selectedExtraMinutes);
    setShowParentGate(false);
    setAnswerInput('');
    setErrorText('');
    speakUzbek(`Ota-ona ruxsati bilan ${selectedExtraMinutes} daqiqa qöşimça vaqt berildi!`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md select-none overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="daily-limit-title"
    >
      <div className="relative w-full max-w-lg bg-white rounded-3xl border border-slate-200 shadow-2xl p-6 sm:p-8 text-center my-4">
        {onClose && (
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              onClose();
            }}
            aria-label="Yopiş"
            className="absolute top-4 right-4 p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-600 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        )}

        <div className="w-16 h-16 mx-auto rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 mb-4">
          <Clock className="w-8 h-8" />
        </div>

        <p className="text-xs font-bold text-slate-500 tabular-nums">
          {timeStatus.age} yoş · Kunlik me&apos;yor: {timeStatus.limitMinutes} daqiqa
        </p>

        <h2
          id="daily-limit-title"
          className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1 text-balance"
        >
          Bugungi vaqt tugadi, {childName}!
        </h2>

        <p className="text-sm sm:text-base font-medium text-slate-600 mt-2 leading-relaxed">
          Közlaringizga dam bering va biroz öynab yuring. Ertaga yangi maşqlar va ertaklar bilan yana davom etamiz.
        </p>

        {/* Clean Summary Metrics */}
        <div className="mt-5 grid grid-cols-2 gap-3 bg-slate-50 border border-slate-200 rounded-2xl p-4 text-left">
          <div>
            <p className="text-xs font-bold text-slate-500">Bugungi foydalaniş</p>
            <p className="text-lg font-black text-slate-900 tabular-nums mt-0.5">
              {usedMinutesRounded} daqiqa
            </p>
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500">Qolgan vaqt</p>
            <p className="text-lg font-black text-rose-700 tabular-nums mt-0.5">
              {formatDurationMMSS(timeStatus.remainingSeconds)}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="mt-6 space-y-3">
          <button
            type="button"
            onClick={() => {
              soundFx.playClick();
              onSwitchProfile();
            }}
            className="w-full py-3 px-5 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <Users className="w-4 h-4" />
            <span>Boşqa bolajon profiliga ötiş</span>
          </button>

          <button
            type="button"
            onClick={handleOpenParentGate}
            className="w-full py-2.5 px-5 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm flex items-center justify-center gap-2 transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4 text-sky-700" />
            <span>Ota-ona uçun: qöşimça vaqt beriş</span>
          </button>
        </div>

        {/* Parent Verification Challenge */}
        {showParentGate && (
          <form
            onSubmit={handleParentSubmit}
            className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-left space-y-3"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-black text-slate-800">
                Ota-ona tasdiqlaşi
              </span>
              <span className="text-xs font-semibold text-slate-500">
                Misolni yeçing
              </span>
            </div>

            <div className="flex items-center gap-2">
              {[5, 10, 15].map((mins) => (
                <button
                  key={mins}
                  type="button"
                  onClick={() => {
                    soundFx.playClick();
                    setSelectedExtraMinutes(mins);
                  }}
                  className={`flex-1 py-2 px-3 rounded-xl text-xs font-extrabold border transition-colors cursor-pointer whitespace-nowrap ${
                    selectedExtraMinutes === mins
                      ? 'bg-sky-600 text-white border-sky-700'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  +{mins} daq
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <label
                htmlFor="parent-math-answer"
                className="text-sm font-black text-slate-900 tabular-nums whitespace-nowrap shrink-0"
              >
                {challenge.a} × {challenge.b} =
              </label>
              <input
                id="parent-math-answer"
                type="number"
                inputMode="numeric"
                value={answerInput}
                onChange={(e) => {
                  setAnswerInput(e.target.value);
                  if (errorText) setErrorText('');
                }}
                placeholder="Javob"
                className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-slate-300 bg-white text-slate-900 font-bold text-sm focus:outline-none focus:border-sky-600"
                required
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs sm:text-sm flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <PlusCircle className="w-4 h-4" />
                <span>Tasdiqlaş</span>
              </button>
            </div>

            {errorText ? (
              <p className="text-xs font-bold text-rose-700">{errorText}</p>
            ) : (
              <p className="text-[11px] font-medium text-slate-500 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                <span>Töğri javob kiritilgaç bugungi vaqt uzaytiriladi.</span>
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
};
