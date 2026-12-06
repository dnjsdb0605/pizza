export type StageId = 1 | 2 | 3 | 4;

export type PizzaFlavor = 'pepperoni' | 'cheese' | 'veggie' | 'pineapple';

export interface CustomerPersona {
  id: string;
  name: string;
  image: string;
  bgTint: string;
  accentColor: string;
}

export interface FractionValue {
  numerator: number;
  denominator: number;
}

export interface PizzaProblem {
  id: string;
  stageId: StageId;
  customerId: string;
  flavor: PizzaFlavor;
  orderGreeting: string;
  /** Primary ordered fraction (stages 1, 2, 3) */
  target: FractionValue;
  /** For stage 4: two orders to add together (same denominator) */
  addends?: [FractionValue, FractionValue];
  /** Labels for stage 4 addends, e.g. ["내 몫", "친구 몫"] */
  addendLabels?: [string, string];
  /** Available slice cutter buttons for this problem */
  cutterOptions: number[];
  /** For stage 3: recommended equivalent denominator shown in the pictorial explanation */
  exampleEquivalentDenominator?: number;
  /** For stage 3: extra helpful order instruction */
  specialNote?: string;
}

export interface StageConfig {
  id: StageId;
  badgeLabel: string;
  title: string;
  shortDesc: string;
  accentHex: string;
  accentBgClass: string;
  accentSoftBgClass: string;
  accentTextClass: string;
  accentBorderClass: string;
  exampleText: string;
  problems: PizzaProblem[];
}

export interface AttemptRecord {
  problemId: string;
  problem: PizzaProblem;
  isCorrect: boolean;
  chosenSlices: number;
  chosenCount: number;
  coinsEarned: number;
}

export interface StageProgress {
  bestStars: number;
  bestCorrect: number;
  completedCount: number;
}

export interface SavedProgress {
  totalCoins: number;
  stages: Record<StageId, StageProgress>;
}

export type AppScreen = 'TITLE' | 'PLAYING' | 'SUMMARY';
