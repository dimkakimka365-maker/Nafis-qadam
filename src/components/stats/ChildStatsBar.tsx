import React, { useEffect, useState } from 'react';
import { BarChart3, ChevronDown, ChevronUp, AlertTriangle, CheckCircle2, ArrowRight, Clock } from 'lucide-react';
import { SectionType, UserProfile } from '../../types';
import {
  AnalyticsSnapshot,
  ComputedTopicStat,
  buildAnalyticsSnapshot,
} from '../../utils/learningAnalytics';
import {
  AGE_DAILY_TIME_LIMITS,
  DailyTimeStatus,
  formatDurationMMSS,
} from '../../utils/dailyTimeLimit';
import { soundFx } from '../../utils/audio';

interface ChildStatsBarProps {
  userProfile: UserProfile | null;
  totalStars: number;
  totalGifts: number;
  currentSection: SectionType;
  dailyCompletedCount: number;
  timeStatus: DailyTimeStatus;
  onNavigateSection: (section: SectionType) => void;
}

export const ChildStatsBar: React.FC<ChildStatsBarProps> = ({
  userProfile,
  totalStars,
  totalGifts,
  currentSection,
  dailyCompletedCount,
  timeStatus,
  onNavigateSection,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [snapshot, setSnapshot] = useState<AnalyticsSnapshot>(() =>
    buildAnalyticsSnapshot(userProfile, totalStars, totalGifts)
  );

  const refreshSnapshot = () => {
    setSnapshot(buildAnalyticsSnapshot(userProfile, totalStars, totalGifts));
  };

  useEffect(() => {
    refreshSnapshot();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userProfile, totalStars, totalGifts, currentSection, dailyCompletedCount, isExpanded]);

  useEffect(() => {
    const onFocus = () => refreshSnapshot();
    window.addEventListener('focus', onFocus);
    return () => window.removeEventListener('focus', onFocus);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [userProfile, totalStars, totalGifts]);

  const startedTopics = snapshot.topics.filter((t) => t.attempts > 0);
  const totalAttempts = startedTopics.reduce((sum, t) => sum + t.attempts, 0);
  const totalCorrect = startedTopics.reduce((sum, t) => sum + t.correct, 0);
  const overallAccuracy =
    totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

  const problemTopics: ComputedTopicStat[] = startedTopics
    .filter((t) => t.status === 'needs_practice' || t.mistakes > 0)
    .sort((a, b) => {
      if (a.status === 'needs_practice' && b.status !== 'needs_practice') return -1;
      if (b.status === 'needs_practice' && a.status !== 'needs_practice') return 1;
      if (b.mistakes !== a.mistakes) return b.mistakes - a.mistakes;
      return a.accuracyPct - b.accuracyPct;
    });

  const sortedProgressTopics = [...startedTopics].sort(
    (a, b) => b.attempts - a.attempts || b.accuracyPct - a.accuracyPct
  );

  const doneCountTotal =
    snapshot.studiedCardsCount +
    snapshot.completedTalesCount +
    snapshot.bigWordsCompletedCount +
    snapshot.patternCompletedDays;

  const handleToggle = () => {
    soundFx.playClick();
    if (!isExpanded) refreshSnapshot();
    setIsExpanded((prev) => !prev);
  };

  const handlePracticeTopic = (section: SectionType) => {
    soundFx.playClick();
    setIsExpanded(false);
    onNavigateSection(section);
  };

  const getStatusText = (topic: ComputedTopicStat) => {
    if (topic.status === 'mastered') {
      return { label: 'Yaxşi', colorClass: 'text-emerald-700' };
    }
    if (topic.status === 'needs_practice') {
      return { label: 'Maşq kerak', colorClass: 'text-rose-700' };
    }
    return { label: "Örtaça", colorClass: 'text-sky-700' };
  };

  return (
    <section className="max-w-5xl mx-auto w-full px-3 sm:px-4 pt-2">
      <div className="bg-white/92 backdrop-blur-md border border-slate-200/90 rounded-2xl shadow-sm overflow-hidden">
        {/* Compact Top Summary Bar */}
        <div
          onClick={handleToggle}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              handleToggle();
            }
          }}
          className="px-3 sm:px-4 py-2 flex items-center justify-between gap-2 cursor-pointer hover:bg-slate-50/80 transition-colors"
        >
          <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-wrap">
            <div className="flex items-center gap-1.5 text-slate-900 font-black text-xs sm:text-sm whitespace-nowrap shrink-0">
              <BarChart3 className="w-4 h-4 text-sky-600 shrink-0" />
              <span>Statistika</span>
            </div>

            <span className="text-slate-300 hidden sm:inline">|</span>

            <div className="flex items-center gap-2 sm:gap-3 text-xs font-bold text-slate-600 tabular-nums flex-wrap">
              <span className="whitespace-nowrap">
                Qilingan:{' '}
                <strong className="text-slate-900">{totalAttempts + doneCountTotal}</strong>
              </span>
              <span className="text-slate-300">·</span>
              <span className="whitespace-nowrap">
                Holat:{' '}
                <strong
                  className={
                    totalAttempts === 0
                      ? 'text-slate-500'
                      : overallAccuracy >= 75
                        ? 'text-emerald-700'
                        : overallAccuracy >= 60
                          ? 'text-sky-700'
                          : 'text-rose-700'
                  }
                >
                  {totalAttempts > 0 ? `${overallAccuracy}%` : 'Boşlanmagan'}
                </strong>
              </span>
              <span className="text-slate-300">·</span>
              <span className="whitespace-nowrap">
                Muammo:{' '}
                <strong
                  className={
                    problemTopics.length > 0 ? 'text-rose-700' : 'text-emerald-700'
                  }
                >
                  {problemTopics.length > 0 ? `${problemTopics.length} ta dars` : "Yöq"}
                </strong>
              </span>
              <span className="text-slate-300">·</span>
              <span className="whitespace-nowrap inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span>Vaqt ({timeStatus.age} yoş):</span>
                <strong
                  className={
                    timeStatus.isLimitReached
                      ? 'text-rose-700'
                      : timeStatus.remainingSeconds <= 120
                        ? 'text-amber-700'
                        : 'text-emerald-700'
                  }
                >
                  {timeStatus.isLimitReached
                    ? 'Tugadi'
                    : `${formatDurationMMSS(timeStatus.remainingSeconds)} / ${
                        timeStatus.limitMinutes + timeStatus.bonusMinutes
                      } daq`}
                </strong>
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              handleToggle();
            }}
            className="px-2.5 py-1.5 min-h-[34px] rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-extrabold text-xs flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <span>{isExpanded ? 'Yopiş' : 'Oçiş'}</span>
            {isExpanded ? (
              <ChevronUp className="w-3.5 h-3.5" />
            ) : (
              <ChevronDown className="w-3.5 h-3.5" />
            )}
          </button>
        </div>

        {/* Compact Expanded 3-Part Panel */}
        {isExpanded && (
          <div className="border-t border-slate-200/80 p-3 sm:p-4 bg-slate-50/60">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* 1. Nimalar qilgani */}
              <div className="bg-white border border-slate-200 rounded-xl p-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-2">
                  Nimalar qilgani
                </h3>
                <div className="divide-y divide-slate-100 text-xs sm:text-sm">
                  <div className="py-1.5 flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-700">Rasmli kartoçkalar</span>
                    <span className="font-black text-slate-900 tabular-nums">
                      {snapshot.studiedCardsCount} ta
                    </span>
                  </div>
                  <div className="py-1.5 flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-700">Öqilgan ertaklar</span>
                    <span className="font-black text-slate-900 tabular-nums">
                      {snapshot.completedTalesCount} ta
                    </span>
                  </div>
                  <div className="py-1.5 flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-700">Yozilgan sözlar</span>
                    <span className="font-black text-slate-900 tabular-nums">
                      {snapshot.bigWordsCompletedCount} ta
                    </span>
                  </div>
                  <div className="py-1.5 flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-700">Naqş &amp; saralaş</span>
                    <span className="font-black text-slate-900 tabular-nums">
                      {snapshot.patternCompletedDays} / {snapshot.sortingLevel}-daraja
                    </span>
                  </div>
                  <div className="py-1.5 flex items-center justify-between gap-2">
                    <span className="font-bold text-slate-700">Kunlik vazifalar</span>
                    <span className="font-black text-slate-900 tabular-nums">
                      {snapshot.dailyCompletedCount}/{snapshot.dailyTotalCount}
                    </span>
                  </div>
                </div>
              </div>

              {/* 2. Qanday ketayotgani */}
              <div className="bg-white border border-slate-200 rounded-xl p-3">
                <div className="flex items-center justify-between gap-2 mb-2">
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-500">
                    Qanday ketayotgani
                  </h3>
                  {totalAttempts > 0 && (
                    <span className="text-xs font-black text-slate-900 tabular-nums">
                      {overallAccuracy}% umumiy
                    </span>
                  )}
                </div>

                {sortedProgressTopics.length === 0 ? (
                  <p className="text-xs font-bold text-slate-500 py-3">
                    Hali dars yoki öyinlardan natija yiğilmagan.
                  </p>
                ) : (
                  <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                    {sortedProgressTopics.map((topic) => {
                      const st = getStatusText(topic);
                      const barColor =
                        topic.status === 'mastered'
                          ? 'bg-emerald-500'
                          : topic.status === 'needs_practice'
                            ? 'bg-rose-500'
                            : 'bg-sky-500';
                      return (
                        <div key={topic.topicId} className="space-y-1">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <span className="font-extrabold text-slate-800 truncate">
                              {topic.emoji} {topic.title}
                            </span>
                            <span className="flex items-center gap-1.5 whitespace-nowrap shrink-0 tabular-nums">
                              <span className="text-slate-500 font-bold">
                                {topic.correct}/{topic.attempts}
                              </span>
                              <span className={`font-black ${st.colorClass}`}>
                                {topic.accuracyPct}% · {st.label}
                              </span>
                            </span>
                          </div>
                          <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${barColor}`}
                              style={{ width: `${Math.max(4, topic.accuracyPct)}%` }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* 3. Qaysi darslarda muammolari bor */}
              <div className="bg-white border border-slate-200 rounded-xl p-3">
                <h3 className="text-xs font-black uppercase tracking-wider text-slate-500 mb-2">
                  Muammoli darslar
                </h3>

                {problemTopics.length === 0 ? (
                  <div className="py-3 flex items-center gap-2 text-xs font-bold text-emerald-700">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>Hozirça muammoli darslar yöq.</span>
                  </div>
                ) : (
                  <div className="divide-y divide-slate-100 max-h-48 overflow-y-auto pr-1">
                    {problemTopics.map((topic) => (
                      <div key={topic.topicId} className="py-2 first:pt-0 last:pb-0 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <div className="min-w-0">
                            <p className="text-xs font-extrabold text-slate-900 truncate flex items-center gap-1">
                              <AlertTriangle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                              <span>
                                {topic.emoji} {topic.title}
                              </span>
                            </p>
                            <p className="text-[11px] font-bold text-rose-700 tabular-nums">
                              {topic.mistakes} ta xato · {topic.accuracyPct}% töğri
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => handlePracticeTopic(topic.section)}
                            className="px-2.5 py-1.5 min-h-[32px] rounded-lg bg-slate-900 hover:bg-slate-800 text-white font-bold text-[11px] flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
                          >
                            <span>Maşq</span>
                            <ArrowRight className="w-3 h-3" />
                          </button>
                        </div>

                        {topic.recentMistakes.length > 0 && (
                          <p className="text-[11px] font-semibold text-slate-500 truncate">
                            Qiynalgani: {topic.recentMistakes.slice(-2).join(', ')}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* 4. Yoshga qarab kunlik vaqt limiti */}
            <div className="mt-3 bg-white border border-slate-200 rounded-xl p-3">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-sky-700 shrink-0" />
                  <h3 className="text-xs font-black uppercase tracking-wider text-slate-600">
                    Kunlik vaqt limiti ({timeStatus.age} yoş · {timeStatus.limitMinutes} daqiqa
                    {timeStatus.bonusMinutes > 0 ? ` + ${timeStatus.bonusMinutes} daq bonus` : ''})
                  </h3>
                </div>
                <span className="text-xs font-black text-slate-900 tabular-nums">
                  Qoldi: {formatDurationMMSS(timeStatus.remainingSeconds)}
                </span>
              </div>

              <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden mb-3">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    timeStatus.isLimitReached
                      ? 'bg-rose-600'
                      : timeStatus.remainingSeconds <= 120
                        ? 'bg-amber-500'
                        : 'bg-sky-600'
                  }`}
                  style={{ width: `${Math.max(2, timeStatus.progressPct)}%` }}
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-xs tabular-nums">
                {AGE_DAILY_TIME_LIMITS.map((row) => {
                  const isCurrentAge =
                    (timeStatus.age <= 3 && row.age === 3) ||
                    (timeStatus.age >= 12 && row.age === 12) ||
                    timeStatus.age === row.age;
                  return (
                    <div
                      key={row.age}
                      className={`px-2.5 py-1.5 rounded-lg border flex items-center justify-between gap-2 ${
                        isCurrentAge
                          ? 'bg-sky-50 border-sky-300 text-sky-900 font-black'
                          : 'bg-slate-50 border-slate-200/80 text-slate-600 font-semibold'
                      }`}
                    >
                      <span>{row.age} yoş</span>
                      <span>{row.limitMinutes} daq</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
