import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Coins,
  Home,
  RefreshCw,
  RotateCcw,
  Star,
} from 'lucide-react';
import { CUSTOMERS, calculateStars } from '../data/stages';
import type { AttemptRecord, PizzaProblem, StageConfig, StageId } from '../types/game';
import { FractionDisplay } from './FractionDisplay';

interface StageSummaryProps {
  stage: StageConfig;
  attempts: AttemptRecord[];
  isRetryMode: boolean;
  totalCoins: number;
  onRetryWrongOnly: (wrongProblems: PizzaProblem[]) => void;
  onReplayFullStage: () => void;
  onNextStage: (nextId: StageId) => void;
  onGoHome: () => void;
}

export const StageSummary: React.FC<StageSummaryProps> = ({
  stage,
  attempts,
  isRetryMode,
  totalCoins,
  onRetryWrongOnly,
  onReplayFullStage,
  onNextStage,
  onGoHome,
}) => {
  const totalCount = attempts.length;
  const correctCount = attempts.filter((a) => a.isCorrect).length;
  const wrongAttempts = attempts.filter((a) => !a.isCorrect);
  const earnedCoins = attempts.reduce((sum, a) => sum + a.coinsEarned, 0);
  const stars = calculateStars(correctCount, totalCount);

  const getPraiseTitle = () => {
    if (stars === 3) {
      return isRetryMode ? '틀린 문제를 모두 정복했어요!' : '완벽한 분수 피자 요리사예요!';
    }
    if (stars === 2) {
      return '아주 잘했어요! 조금만 더 연습하면 만점이에요!';
    }
    return '멋진 도전이었어요! 틀린 문제만 다시 풀어 볼까요?';
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD] text-slate-900">
      <div className="h-3 w-full awning-stripes border-b border-red-200/80" aria-hidden="true" />

      <main className="flex-1 mx-auto w-full max-w-5xl px-4 sm:px-6 py-6 sm:py-8 flex flex-col justify-center">
        <div className="rounded-3xl bg-white border border-slate-200 shadow-md p-6 sm:p-8 flex flex-col gap-6">
          {/* Header & Stars */}
          <div className="text-center flex flex-col items-center">
            <p className={`font-display text-xl sm:text-2xl ${stage.accentTextClass}`}>
              {isRetryMode
                ? `${stage.badgeLabel} · 틀린 문제 다시 풀기 결과`
                : `${stage.badgeLabel} · ${stage.title} 영업 끝!`}
            </p>
            <h1 className="mt-1 font-display text-3xl sm:text-5xl text-slate-900 [text-wrap:balance]">
              {getPraiseTitle()}
            </h1>

            {/* Earned Stars */}
            <div
              className="mt-5 flex items-center justify-center gap-4"
              aria-label={`별 3개 중 ${stars}개 획득`}
            >
              {[1, 2, 3].map((n) => {
                const filled = n <= stars;
                return (
                  <Star
                    key={n}
                    className={`h-14 w-14 sm:h-16 sm:w-16 transition-transform ${
                      filled
                        ? 'fill-amber-400 text-amber-500 scale-105 drop-shadow-sm'
                        : 'fill-slate-100 text-slate-300'
                    }`}
                  />
                );
              })}
            </div>
          </div>

          {/* Key Quantitative Results Strip (Unboxed, Hairline Dividers) */}
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 rounded-2xl bg-slate-50 border border-slate-200">
            <div className="p-4 sm:p-5 text-center">
              <p className="text-base font-bold text-slate-500">맞힌 손님</p>
              <p className="mt-1 font-display text-3xl sm:text-4xl text-emerald-700 tabular-nums">
                {correctCount} / {totalCount}명
              </p>
            </div>
            <div className="p-4 sm:p-5 text-center">
              <p className="text-base font-bold text-slate-500">이번에 번 동전</p>
              <p className="mt-1 inline-flex items-center justify-center gap-2 font-display text-3xl sm:text-4xl text-amber-600 tabular-nums">
                <Coins className="h-8 w-8 text-amber-500" />
                <span>+{earnedCoins}개</span>
              </p>
            </div>
            <div className="p-4 sm:p-5 text-center">
              <p className="text-base font-bold text-slate-500">가게 전체 동전</p>
              <p className="mt-1 font-display text-3xl sm:text-4xl text-slate-800 tabular-nums">
                {totalCoins}개
              </p>
            </div>
          </div>

          {/* Per-Customer Order Recap Grid */}
          <div>
            <h2 className="font-display text-xl sm:text-2xl text-slate-800 mb-3">
              오늘의 손님 주문 기록
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {attempts.map((attempt, idx) => {
                const customer = CUSTOMERS[attempt.problem.customerId] ?? CUSTOMERS.minsu;
                return (
                  <div
                    key={`${attempt.problemId}-${idx}`}
                    className={`rounded-2xl p-3.5 sm:p-4 border-2 flex flex-col items-center justify-between gap-2.5 text-center ${
                      attempt.isCorrect
                        ? 'bg-emerald-50/60 border-emerald-200'
                        : 'bg-amber-50 border-amber-300'
                    }`}
                  >
                    <span className="font-display text-lg sm:text-xl text-slate-900 whitespace-nowrap">
                      {idx + 1}. {customer.name}
                    </span>

                    <div className="flex items-center justify-center py-0.5">
                      {attempt.problem.stageId === 4 && attempt.problem.addends ? (
                        <div className="inline-flex items-center gap-1.5 font-display text-lg text-slate-900">
                          <FractionDisplay
                            numerator={attempt.problem.addends[0].numerator}
                            denominator={attempt.problem.addends[0].denominator}
                            size="sm"
                          />
                          <span>+</span>
                          <FractionDisplay
                            numerator={attempt.problem.addends[1].numerator}
                            denominator={attempt.problem.addends[1].denominator}
                            size="sm"
                          />
                        </div>
                      ) : (
                        <FractionDisplay
                          numerator={attempt.problem.target.numerator}
                          denominator={attempt.problem.target.denominator}
                          size="sm"
                        />
                      )}
                    </div>

                    {attempt.isCorrect ? (
                      <span className="inline-flex items-center justify-center gap-1 text-sm sm:text-base font-bold text-emerald-700 whitespace-nowrap">
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        <span>성공</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center justify-center gap-1 text-sm sm:text-base font-bold text-amber-800 whitespace-nowrap">
                        <RefreshCw className="h-4 w-4 shrink-0" />
                        <span>다시 풀기</span>
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 pt-3 border-t border-slate-200">
            {wrongAttempts.length > 0 && (
              <button
                type="button"
                onClick={() => onRetryWrongOnly(wrongAttempts.map((a) => a.problem))}
                className="inline-flex items-center justify-center gap-2.5 min-h-[64px] px-7 py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-700 active:scale-[0.98] text-white font-display text-2xl shadow-md transition-transform whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-300"
              >
                <RefreshCw className="h-6 w-6" />
                <span>틀린 문제만 다시 풀기 ({wrongAttempts.length}문제)</span>
              </button>
            )}

            {stage.id < 4 && (
              <button
                type="button"
                onClick={() => onNextStage((stage.id + 1) as StageId)}
                className={`inline-flex items-center justify-center gap-2.5 min-h-[64px] px-7 py-3.5 rounded-2xl font-display text-2xl shadow-md active:scale-[0.98] transition-transform whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300 ${
                  wrongAttempts.length === 0
                    ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                    : 'bg-sky-600 hover:bg-sky-700 text-white'
                }`}
              >
                <span>{stage.id + 1}단계 도전하기</span>
                <ArrowRight className="h-6 w-6" />
              </button>
            )}

            <button
              type="button"
              onClick={onReplayFullStage}
              className="inline-flex items-center justify-center gap-2 min-h-[58px] px-6 py-3 rounded-2xl border-2 border-slate-200 bg-white hover:bg-slate-50 text-slate-800 font-display text-xl whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-300"
            >
              <RotateCcw className="h-5 w-5" />
              <span>처음부터 다시 하기</span>
            </button>

            <button
              type="button"
              onClick={onGoHome}
              className="inline-flex items-center justify-center gap-2 min-h-[58px] px-6 py-3 rounded-2xl border-2 border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-display text-xl whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-300"
            >
              <Home className="h-5 w-5" />
              <span>단계 선택으로</span>
            </button>
          </div>
        </div>
      </main>
    </div>
  );
};
