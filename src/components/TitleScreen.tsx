import React, { useState } from 'react';
import { Coins, Play, Star, Volume2, VolumeX } from 'lucide-react';
import { PIZZERIA_BANNER_IMAGE, STAGES } from '../data/stages';
import type { SavedProgress, StageId } from '../types/game';

interface TitleScreenProps {
  progress: SavedProgress;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onSelectStage: (stageId: StageId) => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  progress,
  soundEnabled,
  onToggleSound,
  onSelectStage,
}) => {
  const [bannerError, setBannerError] = useState(false);

  // Recommend the first stage that doesn't yet have 3 stars, or stage 1
  const nextRecommendedStage: StageId =
    (STAGES.find((s) => (progress.stages[s.id]?.bestStars ?? 0) < 3)?.id as StageId | undefined) ?? 1;

  const totalStars = ([1, 2, 3, 4] as StageId[]).reduce(
    (sum, id) => sum + (progress.stages[id]?.bestStars ?? 0),
    0
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFBFD] text-slate-900">
      {/* Cheerful Pizzeria Awning Accent */}
      <div className="h-3 w-full awning-stripes border-b border-red-200/80" aria-hidden="true" />

      {/* Clean 3-Zone Top Bar */}
      <header className="w-full bg-white border-b border-slate-200">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-4 flex items-center justify-between gap-6">
          <div className="font-display text-2xl sm:text-3xl text-red-600 tracking-tight whitespace-nowrap shrink-0">
            분수 피자 가게
          </div>

          <div className="hidden md:flex items-center gap-3 text-base font-bold text-slate-600 whitespace-nowrap">
            <span>초등 3~4학년 분수 학습</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">별 {totalStars} / 12개</span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-2 text-lg sm:text-xl font-display text-amber-700 tabular-nums whitespace-nowrap">
              <Coins className="h-6 w-6 text-amber-500" />
              <span>동전 {progress.totalCoins}개</span>
            </div>
            <button
              type="button"
              onClick={onToggleSound}
              className="flex h-12 w-12 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-300"
              aria-label={soundEnabled ? '소리 끄기' : '소리 켜기'}
              title={soundEnabled ? '소리 켜짐' : '소리 꺼짐'}
            >
              {soundEnabled ? <Volume2 className="h-6 w-6 text-orange-600" /> : <VolumeX className="h-6 w-6 text-slate-400" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-6xl px-5 sm:px-8 py-6 sm:py-8 flex flex-col gap-8">
        {/* Hero Split */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 rounded-3xl bg-white border border-slate-200 shadow-sm p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div>
              <p className="text-base sm:text-lg font-bold text-orange-600 mb-2">
                피자 요리사가 되어 분수를 배워요
              </p>
              <h1 className="font-display text-4xl sm:text-5xl text-slate-900 leading-tight [text-wrap:balance]">
                손님이 주문한 만큼 피자를 나누어 담아 주세요!
              </h1>
              <p className="mt-4 text-lg sm:text-xl text-slate-600 leading-relaxed font-medium">
                몇 조각으로 나눌지 고르고, 조각을 터치해서 손님에게 내어 주면 반짝이는 동전과 별을 받을 수 있어요.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 text-base font-bold text-slate-700 pt-2 border-t border-slate-100">
              <span>1. 조각 수 고르기</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>2. 피자 조각 터치</span>
              <span aria-hidden="true" className="text-slate-300">·</span>
              <span>3. 틀린 문제 다시 풀기</span>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onSelectStage(nextRecommendedStage)}
                className="inline-flex items-center justify-center gap-3 min-h-[64px] px-8 py-4 rounded-2xl bg-red-600 hover:bg-red-700 active:scale-[0.98] text-white font-display text-2xl sm:text-3xl shadow-md transition-transform whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-red-300"
              >
                <Play className="h-7 w-7 fill-current" />
                <span>{nextRecommendedStage}단계 바로 시작하기</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-3xl overflow-hidden border border-slate-200 shadow-sm bg-orange-50 min-h-[240px]">
            {!bannerError ? (
              <img
                src={PIZZERIA_BANNER_IMAGE}
                alt="따뜻한 화덕과 맛있는 피자가 있는 분수 피자 가게 풍경"
                referrerPolicy="no-referrer"
                onError={() => setBannerError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-orange-100 to-amber-50">
                <span className="font-display text-4xl text-red-600">분수 피자 가게</span>
                <span className="mt-2 text-lg font-bold text-orange-800">따끈따끈한 피자가 구워지고 있어요!</span>
              </div>
            )}
          </div>
        </section>

        {/* 4 Stage Selection Cards */}
        <section aria-labelledby="stage-select-heading">
          <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
            <h2 id="stage-select-heading" className="font-display text-2xl sm:text-3xl text-slate-900">
              어느 단계부터 영업해 볼까요?
            </h2>
            <p className="text-base sm:text-lg font-bold text-slate-500">
              단계마다 손님 8명이 기다리고 있어요
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STAGES.map((stage) => {
              const stProgress = progress.stages[stage.id] ?? {
                bestStars: 0,
                bestCorrect: 0,
                completedCount: 0,
              };

              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => onSelectStage(stage.id)}
                  className="group text-left rounded-3xl bg-white border-2 border-slate-200 hover:border-slate-400 p-5 sm:p-6 shadow-sm hover:shadow-md active:scale-[0.99] transition-all flex flex-col justify-between gap-5 cursor-pointer focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-orange-300"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`font-display text-xl ${stage.accentTextClass}`}>
                        {stage.badgeLabel}
                      </span>
                      <div className="flex items-center gap-0.5" aria-label={`별 ${stProgress.bestStars}개`}>
                        {[1, 2, 3].map((n) => (
                          <Star
                            key={n}
                            className={`h-6 w-6 ${
                              n <= stProgress.bestStars
                                ? 'fill-amber-400 text-amber-500'
                                : 'fill-slate-100 text-slate-300'
                            }`}
                          />
                        ))}
                      </div>
                    </div>

                    <h3 className="mt-2 font-display text-2xl sm:text-3xl text-slate-900">
                      {stage.title}
                    </h3>

                    <p className="mt-2 text-base sm:text-lg font-medium text-slate-600 leading-snug">
                      {stage.shortDesc}
                    </p>

                    <p className={`mt-3 font-display text-xl tabular-nums ${stage.accentTextClass}`}>
                      예: {stage.exampleText}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-sm sm:text-base font-bold text-slate-500 tabular-nums">
                      {stProgress.completedCount > 0
                        ? `최고 ${stProgress.bestCorrect} / 8명`
                        : '손님 8명'}
                    </span>
                    <span
                      className={`inline-flex items-center justify-center px-4 py-2 rounded-xl text-white font-display text-lg whitespace-nowrap ${stage.accentBgClass}`}
                    >
                      시작하기
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};
