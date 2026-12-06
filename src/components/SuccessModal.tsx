import React, { useEffect, useState } from 'react';
import { ArrowRight, Coins, Equal, Plus, Sparkles } from 'lucide-react';
import { CUSTOMERS } from '../data/stages';
import type { PizzaProblem } from '../types/game';
import { josaFraction } from '../utils/korean';
import { FractionDisplay } from './FractionDisplay';

interface SuccessModalProps {
  problem: PizzaProblem;
  chosenSlices: number;
  chosenCount: number;
  coinsEarned: number;
  previousTotalCoins: number;
  onContinue: () => void;
  isLastCustomer: boolean;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({
  problem,
  chosenSlices,
  chosenCount,
  coinsEarned,
  previousTotalCoins,
  onContinue,
  isLastCustomer,
}) => {
  const customer = CUSTOMERS[problem.customerId] ?? CUSTOMERS.minsu;
  const [imgError, setImgError] = useState(false);
  const [displayedCoins, setDisplayedCoins] = useState(previousTotalCoins);

  const stackCoinCount = coinsEarned >= 10 ? 5 : 3;
  const isEquivalentUsed = chosenSlices !== problem.target.denominator;

  // Smoothly count up total coins as the coin stack lands
  useEffect(() => {
    const targetCoins = previousTotalCoins + coinsEarned;
    if (coinsEarned <= 0) return;
    let current = previousTotalCoins;
    const stepMs = Math.max(45, Math.floor(450 / coinsEarned));
    const timer = window.setInterval(() => {
      current += 1;
      setDisplayedCoins(current);
      if (current >= targetCoins) {
        window.clearInterval(timer);
      }
    }, stepMs);
    return () => window.clearInterval(timer);
  }, [previousTotalCoins, coinsEarned]);

  const getPraiseText = () => {
    const { stageId, target, addends } = problem;

    if (isEquivalentUsed) {
      if (stageId === 3) {
        return `우와, 정말 최고예요! ${josaFraction(target.numerator, target.denominator, '과/와')} ${josaFraction(chosenCount, chosenSlices, '은/는')} 크기가 똑같아요!`;
      }
      return `크기가 같은 분수로 담았네요! ${chosenCount}/${chosenSlices} = ${josaFraction(target.numerator, target.denominator, '이에요/예요')}!`;
    }

    if (stageId === 4 && addends) {
      return `와, 맛있겠다! 두 주문을 딱 맞게 더해 주셨어요!`;
    }

    return `고마워요! 주문한 ${target.numerator}/${target.denominator} 피자가 딱 맞게 왔어요!`;
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-4 sm:p-6 backdrop-blur-[2px] overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-modal-title"
    >
      <div className="w-full max-w-2xl rounded-3xl bg-white border-2 border-emerald-300 shadow-2xl p-6 sm:p-8 my-auto animate-modal-enter">
        {/* Top Joyful Banner */}
        <div className="text-center">
          <div className="inline-flex items-center gap-2 font-display text-2xl sm:text-3xl text-emerald-700">
            <Sparkles className="h-7 w-7 text-amber-500" />
            <h2 id="success-modal-title">
              {isEquivalentUsed && problem.stageId !== 3
                ? '크기가 같은 분수로 정답이에요!'
                : '정답이에요! 아주 잘했어요!'}
            </h2>
            <Sparkles className="h-7 w-7 text-amber-500" />
          </div>
        </div>

        {/* Center Row: Big Beaming Smiling Customer + Animated Coin Stack */}
        <div className="mt-5 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
          {/* Customer Beaming Face */}
          <div className="sm:col-span-6 flex flex-col items-center">
            <div className="relative animate-happy-pop">
              <div
                className="absolute -inset-3 rounded-full bg-gradient-to-tr from-amber-200/80 via-yellow-100/70 to-emerald-100/70 blur-md"
                aria-hidden="true"
              />

              <div
                className="relative h-36 w-36 sm:h-40 sm:w-40 rounded-full overflow-hidden border-4 border-amber-400 shadow-lg"
                style={{ backgroundColor: customer.bgTint }}
              >
                {!imgError ? (
                  <img
                    src={customer.image}
                    alt={`활짝 웃고 있는 ${customer.name} 손님`}
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="w-full h-full object-cover scale-110 brightness-[1.04]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center font-display text-3xl text-slate-800">
                    {customer.name}
                  </div>
                )}

                <div
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-amber-300/15 via-transparent to-transparent"
                  aria-hidden="true"
                />
              </div>

              {/* Expressive Beaming Smile Reaction Badge */}
              <div
                className="absolute -bottom-2 -right-2 h-14 w-14 rounded-full bg-amber-400 border-4 border-white shadow-md flex items-center justify-center animate-sparkle-float"
                aria-hidden="true"
              >
                <svg viewBox="0 0 48 48" className="h-10 w-10">
                  <path
                    d="M 11 20 Q 16 13 21 20"
                    fill="none"
                    stroke="#78350F"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M 27 20 Q 32 13 37 20"
                    fill="none"
                    stroke="#78350F"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <circle cx="11" cy="25" r="3.2" fill="#FB7185" opacity="0.7" />
                  <circle cx="37" cy="25" r="3.2" fill="#FB7185" opacity="0.7" />
                  <path
                    d="M 14 26 Q 24 38 34 26 Z"
                    fill="#DC2626"
                    stroke="#78350F"
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <svg
                viewBox="0 0 24 24"
                className="absolute -top-2 -left-2 h-8 w-8 text-amber-400 fill-amber-400 animate-sparkle-float"
                aria-hidden="true"
              >
                <path d="M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6L12 2z" />
              </svg>
              <svg
                viewBox="0 0 24 24"
                className="absolute top-3 -right-4 h-6 w-6 text-emerald-400 fill-emerald-400 animate-sparkle-float"
                style={{ animationDelay: '300ms' }}
                aria-hidden="true"
              >
                <path d="M12 2l2.6 6.4L21 11l-6.4 2.6L12 20l-2.6-6.4L3 11l6.4-2.6L12 2z" />
              </svg>
            </div>

            <p className="mt-3 font-display text-2xl text-slate-900">
              활짝 웃는 {customer.name} 손님
            </p>
          </div>

          {/* Stacking Golden Coins Animation */}
          <div className="sm:col-span-6 rounded-2xl bg-amber-50 border-2 border-amber-200 p-5 flex flex-col items-center justify-center">
            <p className="font-display text-xl text-amber-800">동전이 차곡차곡 쌓였어요!</p>

            <div className="mt-3 h-28 flex flex-col-reverse items-center justify-start relative">
              {Array.from({ length: stackCoinCount }, (_, idx) => (
                <div
                  key={idx}
                  className="animate-coin-drop -mt-2.5 first:mt-0"
                  style={{ animationDelay: `${idx * 95}ms` }}
                >
                  <svg viewBox="0 0 92 32" className="w-24 h-8 drop-shadow-sm" aria-hidden="true">
                    <ellipse cx="46" cy="19" rx="40" ry="11" fill="#D97706" />
                    <ellipse cx="46" cy="14" rx="40" ry="11" fill="#FBBF24" stroke="#B45309" strokeWidth="2.5" />
                    <ellipse cx="46" cy="14" rx="31" ry="7.2" fill="none" stroke="#FEF08A" strokeWidth="2" />
                    <ellipse cx="33" cy="11.5" rx="9" ry="2.2" fill="#FEF9C3" opacity="0.85" />
                  </svg>
                </div>
              ))}
            </div>

            <div className="mt-2 flex items-center gap-2 font-display text-3xl text-amber-700 tabular-nums">
              <Coins className="h-7 w-7 text-amber-500" />
              <span>+{coinsEarned} 동전!</span>
            </div>
            <p className="mt-1 text-base font-bold text-slate-600 tabular-nums">
              가게 전체 동전: {displayedCoins}개
            </p>
          </div>
        </div>

        {/* Visual Math Confirmation & Quote */}
        <div className="mt-5 rounded-2xl bg-emerald-50 border border-emerald-200 px-5 py-4 flex flex-col items-center gap-2 text-center">
          <div className="flex items-center justify-center gap-2.5 sm:gap-3 flex-wrap">
            {problem.stageId === 4 && problem.addends ? (
              <>
                <FractionDisplay
                  numerator={problem.addends[0].numerator}
                  denominator={problem.addends[0].denominator}
                  size="md"
                  colorClass="text-red-700"
                  barClass="bg-red-700"
                />
                <Plus className="h-6 w-6 text-slate-700" />
                <FractionDisplay
                  numerator={problem.addends[1].numerator}
                  denominator={problem.addends[1].denominator}
                  size="md"
                  colorClass="text-amber-700"
                  barClass="bg-amber-700"
                />
                <Equal className="h-6 w-6 text-slate-700" />
                <FractionDisplay
                  numerator={problem.target.numerator}
                  denominator={problem.target.denominator}
                  size="md"
                  colorClass="text-emerald-700"
                  barClass="bg-emerald-700"
                />
                {isEquivalentUsed && (
                  <>
                    <Equal className="h-6 w-6 text-slate-700" />
                    <FractionDisplay
                      numerator={chosenCount}
                      denominator={chosenSlices}
                      size="md"
                      colorClass="text-sky-700"
                      barClass="bg-sky-700"
                    />
                  </>
                )}
              </>
            ) : isEquivalentUsed ? (
              <>
                <FractionDisplay
                  numerator={chosenCount}
                  denominator={chosenSlices}
                  size="md"
                  colorClass="text-sky-700"
                  barClass="bg-sky-700"
                />
                <Equal className="h-6 w-6 text-slate-700" />
                <FractionDisplay
                  numerator={problem.target.numerator}
                  denominator={problem.target.denominator}
                  size="md"
                  colorClass="text-emerald-700"
                  barClass="bg-emerald-700"
                />
              </>
            ) : (
              <FractionDisplay
                numerator={chosenCount}
                denominator={chosenSlices}
                size="md"
                colorClass="text-emerald-700"
                barClass="bg-emerald-700"
              />
            )}
          </div>
          <p className="font-display text-xl sm:text-2xl text-slate-900 leading-snug">
            “{getPraiseText()}”
          </p>
        </div>

        {/* Continue Button */}
        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={onContinue}
            className="inline-flex items-center justify-center gap-2.5 min-h-[64px] px-10 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:scale-[0.98] text-white font-display text-2xl sm:text-3xl shadow-md transition-transform whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300"
          >
            <span>{isLastCustomer ? '영업 결과 보기' : '다음 손님 맞기'}</span>
            <ArrowRight className="h-7 w-7" />
          </button>
        </div>
      </div>
    </div>
  );
};
