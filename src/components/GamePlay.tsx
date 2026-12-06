import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Coins,
  Plus,
  RotateCcw,
  Scissors,
  UtensilsCrossed,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CUSTOMERS, FLAVOR_NAMES, evaluateAnswer } from '../data/stages';
import type { AttemptRecord, PizzaProblem, StageConfig } from '../types/game';
import { sound } from '../utils/sound';
import { ExplanationPanel } from './ExplanationPanel';
import { FractionDisplay } from './FractionDisplay';
import { InteractivePizza } from './InteractivePizza';
import { SuccessModal } from './SuccessModal';

interface GamePlayProps {
  stage: StageConfig;
  problems: PizzaProblem[];
  isRetryMode: boolean;
  totalCoins: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onExitToTitle: () => void;
  onCompleteRound: (attempts: AttemptRecord[]) => void;
}

export const GamePlay: React.FC<GamePlayProps> = ({
  stage,
  problems,
  isRetryMode,
  totalCoins,
  soundEnabled,
  onToggleSound,
  onExitToTitle,
  onCompleteRound,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [slices, setSlices] = useState<number | null>(null);
  const [selectedIndices, setSelectedIndices] = useState<number[]>([]);
  const [attempts, setAttempts] = useState<AttemptRecord[]>([]);
  const [feedback, setFeedback] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [helperNotice, setHelperNotice] = useState<string | null>(null);
  const [imgFailed, setImgFailed] = useState<Record<string, boolean>>({});
  const [sessionCoins, setSessionCoins] = useState(0);
  const [coinsBeforeReward, setCoinsBeforeReward] = useState(totalCoins);

  const currentProblem = problems[currentIndex];
  const customer = CUSTOMERS[currentProblem.customerId] ?? CUSTOMERS.minsu;
  const isLastCustomer = currentIndex === problems.length - 1;
  const rewardPerCorrect = isRetryMode ? 5 : 10;

  const handleChooseCutter = (count: number) => {
    if (feedback !== 'idle') return;
    sound.playCut();
    setSlices(count);
    setSelectedIndices([]);
    setHelperNotice(null);
  };

  const handleToggleSlice = (idx: number) => {
    if (feedback !== 'idle') return;
    setHelperNotice(null);
    setSelectedIndices((prev) => {
      const exists = prev.includes(idx);
      sound.playSliceSelect(!exists);
      if (exists) {
        return prev.filter((item) => item !== idx);
      }
      return [...prev, idx];
    });
  };

  const handleClearSelection = () => {
    if (feedback !== 'idle') return;
    if (selectedIndices.length > 0) {
      sound.playSliceSelect(false);
    }
    setSelectedIndices([]);
    setHelperNotice(null);
  };

  const handleServe = () => {
    if (feedback !== 'idle') return;

    if (slices === null) {
      setHelperNotice('먼저 오른쪽 위에서 피자를 몇 조각으로 나눌지 골라 주세요!');
      return;
    }

    if (selectedIndices.length === 0) {
      setHelperNotice('피자 조각을 터치해서 손님에게 줄 만큼 담아 주세요!');
      return;
    }

    const isCorrect = evaluateAnswer(
      currentProblem.stageId,
      currentProblem.target,
      slices,
      selectedIndices.length
    );

    const earned = isCorrect ? rewardPerCorrect : 0;
    const record: AttemptRecord = {
      problemId: currentProblem.id,
      problem: currentProblem,
      isCorrect,
      chosenSlices: slices,
      chosenCount: selectedIndices.length,
      coinsEarned: earned,
    };

    setAttempts((prev) => [...prev, record]);
    if (isCorrect) {
      sound.playSuccess();
      setCoinsBeforeReward(totalCoins + sessionCoins);
      setSessionCoins((prev) => prev + earned);
      setFeedback('correct');
    } else {
      sound.playGentleWrong();
      setFeedback('wrong');
    }
  };

  const handleNextCustomer = () => {
    if (isLastCustomer) {
      sound.playStageComplete();
      onCompleteRound(attempts);
      return;
    }
    setCurrentIndex((prev) => prev + 1);
    setSlices(null);
    setSelectedIndices([]);
    setFeedback('idle');
    setHelperNotice(null);
  };

  return (
    <div className="min-h-dvh [@media(min-width:768px)_and_(min-height:600px)]:h-dvh [@media(min-width:768px)_and_(min-height:600px)]:overflow-hidden flex flex-col bg-[#FAFBFD] text-slate-900">
      {/* Subtle Top Awning */}
      <div className="h-2 w-full awning-stripes border-b border-red-200/80 shrink-0" aria-hidden="true" />

      {/* Compact 3-Zone Game Top Bar */}
      <header className="w-full bg-white border-b border-slate-200 shrink-0">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4">
          {/* Zone 1: Back + Stage Name */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onExitToTitle}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 font-display text-lg whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-300"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>단계 선택</span>
            </button>
            <span className={`hidden sm:inline font-display text-xl lg:text-2xl whitespace-nowrap ${stage.accentTextClass}`}>
              {isRetryMode ? `${stage.badgeLabel} 틀린 문제 다시 풀기` : `${stage.badgeLabel} · ${stage.title}`}
            </span>
          </div>

          {/* Zone 2: Customer Progress */}
          <div className="flex items-center gap-2 sm:gap-3" aria-label={`손님 ${currentIndex + 1} / ${problems.length}`}>
            <div className="hidden lg:flex items-center gap-1.5">
              {problems.map((p, idx) => {
                const attempt = attempts[idx];
                const isCurrent = idx === currentIndex;
                return (
                  <div
                    key={p.id}
                    className={`h-7 w-7 rounded-full flex items-center justify-center font-display text-sm tabular-nums border-2 transition-transform ${
                      attempt
                        ? attempt.isCorrect
                          ? 'bg-emerald-500 border-emerald-600 text-white'
                          : 'bg-amber-400 border-amber-500 text-slate-900'
                        : isCurrent
                          ? 'bg-orange-600 border-orange-700 text-white scale-110'
                          : 'bg-slate-100 border-slate-200 text-slate-400'
                    }`}
                  >
                    {attempt?.isCorrect ? <Check className="h-4 w-4 stroke-[3]" /> : idx + 1}
                  </div>
                );
              })}
            </div>
            <span className="font-display text-xl lg:text-2xl text-slate-800 tabular-nums whitespace-nowrap">
              손님 {currentIndex + 1} / {problems.length}
            </span>
          </div>

          {/* Zone 3: Coins & Sound */}
          <div className="flex items-center gap-2.5 shrink-0">
            <div className="flex items-center gap-1.5 font-display text-xl lg:text-2xl text-amber-700 tabular-nums whitespace-nowrap">
              <Coins className="h-6 w-6 text-amber-500" />
              <span>{totalCoins + sessionCoins}</span>
            </div>
            <button
              type="button"
              onClick={onToggleSound}
              className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-300"
              aria-label={soundEnabled ? '소리 끄기' : '소리 켜기'}
            >
              {soundEnabled ? <Volume2 className="h-5 w-5 text-orange-600" /> : <VolumeX className="h-5 w-5 text-slate-400" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Interactive Counter Stage — Side-by-side on Landscape Tablets & Electronic Whiteboards with Zero Scroll */}
      <main className="flex-1 min-h-0 mx-auto w-full max-w-7xl px-4 sm:px-6 py-3 sm:py-4 flex flex-col">
        <div className="flex-1 min-h-0 grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-6 items-stretch">
          {/* LEFT COLUMN: Customer & Order Ticket */}
          <section className="md:col-span-5 rounded-3xl bg-white border border-slate-200 shadow-sm p-4 sm:p-5 lg:p-6 flex flex-col justify-between gap-3 sm:gap-4 min-h-0">
            <div className="flex flex-col gap-3 sm:gap-4">
              {/* Customer Avatar + Name */}
              <div className="flex items-center gap-3.5 sm:gap-4">
                <div
                  className="h-20 w-20 lg:h-24 lg:w-24 shrink-0 rounded-3xl overflow-hidden border-2 border-slate-200"
                  style={{ backgroundColor: customer.bgTint }}
                >
                  {!imgFailed[customer.id] ? (
                    <img
                      src={customer.image}
                      alt={`${customer.name} 손님`}
                      referrerPolicy="no-referrer"
                      onError={() => setImgFailed((prev) => ({ ...prev, [customer.id]: true }))}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center font-display text-2xl text-slate-700">
                      {customer.name}
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <p className="font-display text-2xl lg:text-3xl text-slate-900 truncate">
                    {customer.name} 손님
                  </p>
                  <p className="mt-0.5 text-base lg:text-lg font-bold text-slate-500">
                    {FLAVOR_NAMES[currentProblem.flavor]} 주문
                  </p>
                </div>
              </div>

              {/* Order Speech Bubble */}
              <div
                className={`rounded-3xl p-4 sm:p-5 border-2 ${stage.accentSoftBgClass} ${stage.accentBorderClass}`}
              >
                {currentProblem.stageId === 4 && currentProblem.addends ? (
                  /* Stage 4: Two Orders Addition */
                  <div className="flex flex-col gap-2.5">
                    <p className="text-base sm:text-lg lg:text-xl font-bold text-slate-800 leading-snug">
                      “{currentProblem.orderGreeting}”
                    </p>
                    <div className="rounded-2xl bg-white border border-emerald-200 px-3 py-3 sm:py-4 flex items-center justify-center gap-3 sm:gap-4">
                      <div className="flex flex-col items-center">
                        <span className="text-xs sm:text-sm font-bold text-red-700 mb-1">
                          {currentProblem.addendLabels?.[0] ?? '첫 주문'}
                        </span>
                        <FractionDisplay
                          numerator={currentProblem.addends[0].numerator}
                          denominator={currentProblem.addends[0].denominator}
                          size="lg"
                          colorClass="text-red-700"
                          barClass="bg-red-700"
                        />
                      </div>

                      <Plus className="h-8 w-8 text-slate-700 stroke-[3] shrink-0" />

                      <div className="flex flex-col items-center">
                        <span className="text-xs sm:text-sm font-bold text-amber-700 mb-1">
                          {currentProblem.addendLabels?.[1] ?? '둘째 주문'}
                        </span>
                        <FractionDisplay
                          numerator={currentProblem.addends[1].numerator}
                          denominator={currentProblem.addends[1].denominator}
                          size="lg"
                          colorClass="text-amber-700"
                          barClass="bg-amber-700"
                        />
                      </div>
                    </div>
                    <p className="text-center font-display text-lg lg:text-xl text-emerald-800">
                      두 주문을 합친 만큼 담아 주세요!
                    </p>
                  </div>
                ) : (
                  /* Stages 1, 2, 3: Single Fraction Order */
                  <div className="flex flex-col gap-2.5">
                    <p className="text-base sm:text-lg lg:text-xl font-bold text-slate-800 leading-snug">
                      “{currentProblem.orderGreeting}”
                    </p>
                    <div className="rounded-2xl bg-white border border-slate-200 px-4 py-3 sm:py-4 flex items-center justify-center gap-3 sm:gap-4">
                      <span className="font-display text-2xl lg:text-3xl text-slate-800">피자</span>
                      <FractionDisplay
                        numerator={currentProblem.target.numerator}
                        denominator={currentProblem.target.denominator}
                        size="xl"
                        colorClass={stage.accentTextClass}
                        barClass="bg-slate-900"
                      />
                      <span className="font-display text-2xl lg:text-3xl text-slate-800">주세요!</span>
                    </div>
                    {currentProblem.specialNote && (
                      <p className="text-sm sm:text-base lg:text-lg font-bold text-sky-800 bg-white/85 rounded-xl px-3 py-2 text-center leading-snug">
                        {currentProblem.specialNote}
                      </p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Live Pizza Box Status */}
            <div className="pt-3 border-t border-slate-100">
              <div className="rounded-2xl bg-slate-50 border border-slate-200 px-4 py-3 sm:px-5 sm:py-3.5 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs sm:text-sm lg:text-base font-bold text-slate-500">지금 피자 상자에 담긴 양</p>
                  <p className="mt-0.5 font-display text-lg sm:text-xl lg:text-2xl text-slate-900 tabular-nums">
                    {slices === null
                      ? '아직 나누지 않았어요'
                      : `${slices}조각 중 ${selectedIndices.length}조각`}
                  </p>
                </div>
                <div className="shrink-0">
                  {slices !== null ? (
                    <FractionDisplay
                      numerator={selectedIndices.length}
                      denominator={slices}
                      size="md"
                      colorClass={selectedIndices.length > 0 ? 'text-orange-600' : 'text-slate-400'}
                      barClass={selectedIndices.length > 0 ? 'bg-orange-600' : 'bg-slate-400'}
                    />
                  ) : (
                    <span className="font-display text-3xl text-slate-300">—</span>
                  )}
                </div>
              </div>
            </div>
          </section>

          {/* RIGHT COLUMN: Pizza Cutting & Touch Board */}
          <section className="md:col-span-7 rounded-3xl bg-white border border-slate-200 shadow-sm p-4 sm:p-5 lg:p-6 flex flex-col justify-between gap-3 min-h-0">
            {/* Step 1: Slice Cutter Selector */}
            <div className="shrink-0">
              <div className="flex items-center justify-between gap-2 mb-2">
                <h2 className="flex items-center gap-2 font-display text-lg sm:text-xl lg:text-2xl text-slate-900">
                  <Scissors className="h-5 w-5 sm:h-6 sm:w-6 text-orange-600" />
                  <span>1. 몇 조각으로 나눌까요?</span>
                </h2>
                {slices !== null && (
                  <span className="text-sm sm:text-base font-bold text-orange-700 tabular-nums">
                    전체 {slices}조각
                  </span>
                )}
              </div>

              <div
                className={`grid gap-2 ${
                  currentProblem.cutterOptions.length === 5
                    ? 'grid-cols-3 sm:grid-cols-5'
                    : 'grid-cols-3 sm:grid-cols-6'
                }`}
              >
                {currentProblem.cutterOptions.map((option) => {
                  const isActive = slices === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      disabled={feedback !== 'idle'}
                      onClick={() => handleChooseCutter(option)}
                      className={`min-h-[50px] lg:min-h-[56px] px-2 py-2 rounded-2xl font-display text-xl lg:text-2xl tabular-nums border-2 transition-all whitespace-nowrap cursor-pointer disabled:opacity-60 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-300 ${
                        isActive
                          ? 'bg-orange-600 border-orange-700 text-white shadow-md scale-[1.03]'
                          : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-orange-50 hover:border-orange-300'
                      }`}
                    >
                      {option}조각
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Interactive SVG Pizza — Auto-scales cleanly inside remaining viewport height */}
            <div className="flex-1 min-h-0 flex flex-col items-center justify-center py-1">
              <p className="mb-1.5 font-display text-lg sm:text-xl lg:text-2xl text-slate-700 text-center shrink-0">
                {slices === null
                  ? '위에서 조각 수를 먼저 터치해 보세요!'
                  : '2. 피자 조각을 터치해서 주문한 만큼 담아 보세요!'}
              </p>

              <div className="flex-1 min-h-0 w-full flex items-center justify-center">
                <InteractivePizza
                  slices={slices}
                  selectedIndices={selectedIndices}
                  onToggleSlice={handleToggleSlice}
                  flavor={currentProblem.flavor}
                  readOnly={feedback !== 'idle'}
                  sizeClassName="aspect-square w-full max-w-[300px] sm:max-w-[330px] md:w-auto md:h-full md:max-h-[340px] lg:max-h-[390px]"
                />
              </div>

              {/* Inline Gentle Reminder */}
              {helperNotice && (
                <p
                  role="status"
                  className="mt-1.5 rounded-xl bg-amber-50 border border-amber-300 px-4 py-1.5 text-sm sm:text-base font-bold text-amber-900 text-center shrink-0"
                >
                  {helperNotice}
                </p>
              )}
            </div>

            {/* Bottom Controls */}
            <div className="flex items-center gap-3 pt-2 border-t border-slate-100 shrink-0">
              <button
                type="button"
                disabled={feedback !== 'idle' || selectedIndices.length === 0}
                onClick={handleClearSelection}
                className="inline-flex items-center justify-center gap-2 min-h-[54px] lg:min-h-[60px] px-4 sm:px-5 py-2.5 rounded-2xl border-2 border-slate-200 bg-slate-50 hover:bg-slate-100 disabled:opacity-45 text-slate-700 font-display text-lg sm:text-xl whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-slate-300"
              >
                <RotateCcw className="h-5 w-5" />
                <span>다시 담기</span>
              </button>

              <button
                type="button"
                disabled={feedback !== 'idle'}
                onClick={handleServe}
                className={`flex-1 inline-flex items-center justify-center gap-2.5 min-h-[54px] lg:min-h-[60px] px-6 py-2.5 rounded-2xl font-display text-xl sm:text-2xl lg:text-3xl text-white shadow-md active:scale-[0.98] transition-all whitespace-nowrap cursor-pointer disabled:opacity-50 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-300 ${
                  slices !== null && selectedIndices.length > 0
                    ? 'bg-red-600 hover:bg-red-700'
                    : 'bg-slate-400 hover:bg-slate-500'
                }`}
              >
                <UtensilsCrossed className="h-6 w-6" />
                <span>손님에게 드리기!</span>
              </button>
            </div>
          </section>
        </div>
      </main>

      {/* Centered Celebration Modal when Correct */}
      {feedback === 'correct' && slices !== null && (
        <SuccessModal
          problem={currentProblem}
          chosenSlices={slices}
          chosenCount={selectedIndices.length}
          coinsEarned={rewardPerCorrect}
          previousTotalCoins={coinsBeforeReward}
          onContinue={handleNextCustomer}
          isLastCustomer={isLastCustomer}
        />
      )}

      {/* Friendly Pictorial Answer Guide Modal when Wrong */}
      {feedback === 'wrong' && slices !== null && (
        <ExplanationPanel
          problem={currentProblem}
          chosenSlices={slices}
          chosenCount={selectedIndices.length}
          onContinue={handleNextCustomer}
          isLastCustomer={isLastCustomer}
        />
      )}
    </div>
  );
};
