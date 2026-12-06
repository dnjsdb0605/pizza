import React from 'react';
import { ArrowRight, Equal, Lightbulb, Plus } from 'lucide-react';
import type { PizzaProblem } from '../types/game';
import { josaNumber } from '../utils/korean';
import { FractionDisplay } from './FractionDisplay';
import { InteractivePizza } from './InteractivePizza';

interface ExplanationPanelProps {
  problem: PizzaProblem;
  chosenSlices: number;
  chosenCount: number;
  onContinue: () => void;
  isLastCustomer: boolean;
}

export const ExplanationPanel: React.FC<ExplanationPanelProps> = ({
  problem,
  chosenSlices,
  chosenCount,
  onContinue,
  isLastCustomer,
}) => {
  const { stageId, target, addends, addendLabels, exampleEquivalentDenominator, flavor } = problem;

  // Compute the ideal pictorial answer
  const answerSlices =
    stageId === 3
      ? exampleEquivalentDenominator ?? target.denominator * 2
      : target.denominator;
  const answerCount =
    stageId === 3
      ? (target.numerator * answerSlices) / target.denominator
      : target.numerator;

  const answerIndices = Array.from({ length: answerCount }, (_, i) => i);
  const studentIndices = Array.from({ length: chosenCount }, (_, i) => i);

  // Stage 4 dual-color role map so students see addend 1 + addend 2 clearly
  const stage4RoleMap: Record<number, 'primary' | 'secondary'> | undefined =
    stageId === 4 && addends
      ? Object.fromEntries(
          answerIndices.map((idx) => [idx, idx < addends[0].numerator ? 'primary' : 'secondary'])
        )
      : undefined;

  // Friendly, grammatically natural Korean explanation text
  const getExplanationText = () => {
    if (stageId === 1) {
      if (chosenSlices !== target.denominator) {
        return `분모가 ${josaNumber(target.denominator, '이니까/니까')} 피자를 똑같이 ${target.denominator}조각으로 나누어야 해요. 그중에서 1조각만 담으면 정답이에요!`;
      }
      return `피자를 ${target.denominator}조각으로 아주 잘 나누었어요! 단위분수니까 그중에서 딱 1조각만 담으면 돼요.`;
    }

    if (stageId === 2) {
      if (chosenSlices !== target.denominator) {
        return `먼저 분모(${target.denominator})만큼 피자를 ${target.denominator}조각으로 나누고, 분자(${target.numerator})만큼 ${target.numerator}조각을 담아 보세요!`;
      }
      return `${target.denominator}조각으로 잘 나누었어요! 분자가 ${josaNumber(target.numerator, '이니까/니까')} ${target.numerator}조각을 담으면 딱 맞아요.`;
    }

    if (stageId === 3) {
      const mult = answerSlices / target.denominator;
      return `${target.denominator}조각 중 ${target.numerator}조각과 ${answerSlices}조각 중 ${answerCount}조각은 피자 크기가 똑같아요! 분모와 분자에 똑같이 ${josaNumber(mult, '을/를')} 곱하면 크기가 같은 분수가 돼요.`;
    }

    if (stageId === 4 && addends) {
      return `분모가 ${josaNumber(target.denominator, '으로/로')} 같으니까 피자를 ${target.denominator}조각으로 나누고, ${addends[0].numerator}조각과 ${addends[1].numerator}조각을 더해 모두 ${answerCount}조각을 담으면 돼요!`;
    }

    return `전체를 ${answerSlices}조각으로 나눈 뒤 ${answerCount}조각을 담으면 정답이에요!`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-3 sm:p-6 backdrop-blur-[2px] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="explanation-title"
    >
      <div className="w-full max-w-4xl rounded-3xl bg-white border-2 border-amber-300 shadow-2xl p-5 sm:p-7 my-auto">
        {/* Header */}
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
              <Lightbulb className="h-7 w-7" />
            </div>
            <div>
              <h2 id="explanation-title" className="font-display text-2xl sm:text-3xl text-slate-900">
                아쉽지만 괜찮아요! 그림으로 정답을 알아볼까요?
              </h2>
              <p className="text-base sm:text-lg text-slate-600 font-medium mt-0.5">
                이 문제는 단계가 끝나면 틀린 문제만 다시 풀 수 있어요.
              </p>
            </div>
          </div>
        </div>

        {/* Visual Diagram Area */}
        {stageId === 3 ? (
          /* Stage 3: Show Original Ordered Fraction == Equivalent Answer Fraction with matching overlay */
          <div className="mt-5 grid grid-cols-1 md:grid-cols-11 items-center gap-4">
            <div className="md:col-span-5 rounded-2xl bg-sky-50/70 border border-sky-200 p-4 flex flex-col items-center">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-display text-xl text-sky-900">손님이 주문한 양</span>
                <FractionDisplay
                  numerator={target.numerator}
                  denominator={target.denominator}
                  size="sm"
                  colorClass="text-sky-700"
                  barClass="bg-sky-700"
                />
              </div>
              <InteractivePizza
                slices={target.denominator}
                selectedIndices={Array.from({ length: target.numerator }, (_, i) => i)}
                flavor={flavor}
                readOnly
                sizeClassName="w-full max-w-[200px]"
              />
              <p className="mt-2 text-base font-bold text-sky-800">
                {target.denominator}조각 중 {target.numerator}조각
              </p>
            </div>

            <div className="md:col-span-1 flex justify-center">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-600 text-white shadow-sm">
                <Equal className="h-7 w-7" />
              </div>
            </div>

            <div className="md:col-span-5 rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 flex flex-col items-center">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-display text-xl text-emerald-900">크기가 같은 정답</span>
                <FractionDisplay
                  numerator={answerCount}
                  denominator={answerSlices}
                  size="sm"
                  colorClass="text-emerald-700"
                  barClass="bg-emerald-700"
                />
              </div>
              <InteractivePizza
                slices={answerSlices}
                selectedIndices={answerIndices}
                flavor={flavor}
                readOnly
                overlayDenominator={target.denominator}
                sizeClassName="w-full max-w-[200px]"
              />
              <p className="mt-2 text-base font-bold text-emerald-800">
                {answerSlices}조각 중 {answerCount}조각 (파란 점선과 크기가 같아요!)
              </p>
            </div>
          </div>
        ) : (
          /* Stages 1, 2, 4: Side-by-side comparison of Student Pizza vs Correct Pizza */
          <div className="mt-5 grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Student's attempt */}
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 flex flex-col items-center">
              <div className="flex items-center gap-3 mb-2">
                <span className="font-display text-xl text-slate-700">내가 담은 피자</span>
                <FractionDisplay
                  numerator={chosenCount}
                  denominator={chosenSlices}
                  size="sm"
                  colorClass="text-slate-700"
                  barClass="bg-slate-600"
                />
              </div>
              <InteractivePizza
                slices={chosenSlices}
                selectedIndices={studentIndices}
                flavor={flavor}
                readOnly
                sizeClassName="w-full max-w-[210px]"
              />
              <p className="mt-2 text-base font-bold text-slate-600 tabular-nums">
                {chosenSlices}조각 중 {chosenCount}조각 담았어요
              </p>
            </div>

            {/* Correct pictorial answer */}
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 flex flex-col items-center">
              <div className="flex items-center gap-2 mb-2">
                <span className="font-display text-xl text-emerald-900">정답 피자</span>
                {stageId === 4 && addends ? (
                  <span className="inline-flex items-center gap-1.5">
                    <FractionDisplay
                      numerator={addends[0].numerator}
                      denominator={addends[0].denominator}
                      size="sm"
                      colorClass="text-red-700"
                      barClass="bg-red-700"
                    />
                    <Plus className="h-5 w-5 text-slate-700" />
                    <FractionDisplay
                      numerator={addends[1].numerator}
                      denominator={addends[1].denominator}
                      size="sm"
                      colorClass="text-amber-700"
                      barClass="bg-amber-700"
                    />
                    <Equal className="h-5 w-5 text-slate-700" />
                    <FractionDisplay
                      numerator={answerCount}
                      denominator={answerSlices}
                      size="sm"
                      colorClass="text-emerald-800"
                      barClass="bg-emerald-800"
                    />
                  </span>
                ) : (
                  <FractionDisplay
                    numerator={answerCount}
                    denominator={answerSlices}
                    size="sm"
                    colorClass="text-emerald-800"
                    barClass="bg-emerald-800"
                  />
                )}
              </div>
              <InteractivePizza
                slices={answerSlices}
                selectedIndices={answerIndices}
                flavor={flavor}
                readOnly
                sliceRoleMap={stage4RoleMap}
                sizeClassName="w-full max-w-[210px]"
              />
              {stageId === 4 && addends && addendLabels ? (
                <div className="mt-2 flex flex-wrap items-center justify-center gap-4 text-sm sm:text-base font-bold">
                  <span className="text-red-700">
                    빨간 조각: {addendLabels[0]} {addends[0].numerator}개
                  </span>
                  <span aria-hidden="true" className="text-slate-400">·</span>
                  <span className="text-amber-700">
                    노란 조각: {addendLabels[1]} {addends[1].numerator}개
                  </span>
                </div>
              ) : (
                <p className="mt-2 text-base font-bold text-emerald-800 tabular-nums">
                  {answerSlices}조각 중 {answerCount}조각을 담아요!
                </p>
              )}
            </div>
          </div>
        )}

        {/* Friendly Text Explanation */}
        <div className="mt-5 rounded-2xl bg-amber-50 border border-amber-200 px-5 py-4 text-center">
          <p className="text-lg sm:text-xl font-bold text-slate-800 leading-relaxed">
            {getExplanationText()}
          </p>
        </div>

        {/* Action Button */}
        <div className="mt-5 flex justify-center">
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex items-center justify-center gap-2.5 min-h-[60px] px-9 py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-700 active:scale-[0.98] text-white font-display text-2xl shadow-md transition-transform whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-300"
          >
            <span>{isLastCustomer ? '이해했어요! 결과 보기' : '이해했어요! 다음 손님 맞기'}</span>
            <ArrowRight className="h-6 w-6" />
          </button>
        </div>
      </div>
    </div>
  );
};
