import { useEffect, useState } from 'react';
import { GamePlay } from './components/GamePlay';
import { StageSummary } from './components/StageSummary';
import { TitleScreen } from './components/TitleScreen';
import { calculateStars, getStageById } from './data/stages';
import type { AppScreen, AttemptRecord, PizzaProblem, SavedProgress, StageId } from './types/game';
import { sound } from './utils/sound';

const STORAGE_KEY = 'fraction_pizza_shop_progress_v1';

const INITIAL_PROGRESS: SavedProgress = {
  totalCoins: 0,
  stages: {
    1: { bestStars: 0, bestCorrect: 0, completedCount: 0 },
    2: { bestStars: 0, bestCorrect: 0, completedCount: 0 },
    3: { bestStars: 0, bestCorrect: 0, completedCount: 0 },
    4: { bestStars: 0, bestCorrect: 0, completedCount: 0 },
  },
};

function loadProgress(): SavedProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<SavedProgress>;
    return {
      totalCoins: typeof parsed.totalCoins === 'number' ? parsed.totalCoins : 0,
      stages: {
        1: parsed.stages?.[1] ?? INITIAL_PROGRESS.stages[1],
        2: parsed.stages?.[2] ?? INITIAL_PROGRESS.stages[2],
        3: parsed.stages?.[3] ?? INITIAL_PROGRESS.stages[3],
        4: parsed.stages?.[4] ?? INITIAL_PROGRESS.stages[4],
      },
    };
  } catch {
    return INITIAL_PROGRESS;
  }
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('TITLE');
  const [activeStageId, setActiveStageId] = useState<StageId>(1);
  const [activeProblems, setActiveProblems] = useState<PizzaProblem[]>([]);
  const [isRetryMode, setIsRetryMode] = useState(false);
  const [lastAttempts, setLastAttempts] = useState<AttemptRecord[]>([]);
  const [roundKey, setRoundKey] = useState(0);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [progress, setProgress] = useState<SavedProgress>(loadProgress);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors in restricted iframe environments
    }
  }, [progress]);

  const handleToggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      sound.enabled = next;
      return next;
    });
  };

  const startFullStage = (stageId: StageId) => {
    const stage = getStageById(stageId);
    setActiveStageId(stageId);
    setActiveProblems(stage.problems);
    setIsRetryMode(false);
    setLastAttempts([]);
    setRoundKey((k) => k + 1);
    setScreen('PLAYING');
  };

  const startRetryWrongOnly = (wrongProblems: PizzaProblem[]) => {
    if (wrongProblems.length === 0) return;
    setActiveProblems(wrongProblems);
    setIsRetryMode(true);
    setLastAttempts([]);
    setRoundKey((k) => k + 1);
    setScreen('PLAYING');
  };

  const handleCompleteRound = (attempts: AttemptRecord[]) => {
    const earnedCoins = attempts.reduce((sum, a) => sum + a.coinsEarned, 0);
    const correctCount = attempts.filter((a) => a.isCorrect).length;
    const totalCount = attempts.length;

    setProgress((prev) => {
      const prevStage = prev.stages[activeStageId] ?? {
        bestStars: 0,
        bestCorrect: 0,
        completedCount: 0,
      };

      const nextStage = isRetryMode
        ? {
            ...prevStage,
            // If they mastered all missed questions in retry mode, reward 3 stars if not already 3
            bestStars:
              correctCount === totalCount && prevStage.completedCount > 0
                ? Math.max(prevStage.bestStars, 3)
                : prevStage.bestStars,
          }
        : {
            bestStars: Math.max(prevStage.bestStars, calculateStars(correctCount, totalCount)),
            bestCorrect: Math.max(prevStage.bestCorrect, correctCount),
            completedCount: prevStage.completedCount + 1,
          };

      return {
        totalCoins: prev.totalCoins + earnedCoins,
        stages: {
          ...prev.stages,
          [activeStageId]: nextStage,
        },
      };
    });

    setLastAttempts(attempts);
    setScreen('SUMMARY');
  };

  const activeStage = getStageById(activeStageId);

  if (screen === 'PLAYING') {
    return (
      <GamePlay
        key={roundKey}
        stage={activeStage}
        problems={activeProblems}
        isRetryMode={isRetryMode}
        totalCoins={progress.totalCoins}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onExitToTitle={() => setScreen('TITLE')}
        onCompleteRound={handleCompleteRound}
      />
    );
  }

  if (screen === 'SUMMARY') {
    return (
      <StageSummary
        stage={activeStage}
        attempts={lastAttempts}
        isRetryMode={isRetryMode}
        totalCoins={progress.totalCoins}
        onRetryWrongOnly={startRetryWrongOnly}
        onReplayFullStage={() => startFullStage(activeStageId)}
        onNextStage={(nextId) => startFullStage(nextId)}
        onGoHome={() => setScreen('TITLE')}
      />
    );
  }

  return (
    <TitleScreen
      progress={progress}
      soundEnabled={soundEnabled}
      onToggleSound={handleToggleSound}
      onSelectStage={startFullStage}
    />
  );
}
