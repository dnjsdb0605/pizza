import pizzeriaBannerImg from '../assets/images/pizzeria_title_banner_1796592824061.jpg';
import customerMinsuImg from '../assets/images/customer_minsu_1796592823982.jpg';
import customerJiwooImg from '../assets/images/customer_jiwoo_1796592825129.jpg';
import customerHalmeoniImg from '../assets/images/customer_halmeoni_1796592825556.jpg';
import customerBearImg from '../assets/images/customer_bear_1796592825922.jpg';
import customerCatImg from '../assets/images/customer_cat_1796592825871.jpg';
import type { CustomerPersona, StageConfig, StageId } from '../types/game';

export const PIZZERIA_BANNER_IMAGE = pizzeriaBannerImg;

export const CUSTOMERS: Record<string, CustomerPersona> = {
  minsu: {
    id: 'minsu',
    name: '민수',
    image: customerMinsuImg,
    bgTint: '#EFF6FF',
    accentColor: '#2563EB',
  },
  jiwoo: {
    id: 'jiwoo',
    name: '지우',
    image: customerJiwooImg,
    bgTint: '#FEFCE8',
    accentColor: '#CA8A04',
  },
  halmeoni: {
    id: 'halmeoni',
    name: '할머니',
    image: customerHalmeoniImg,
    bgTint: '#ECFDF5',
    accentColor: '#059669',
  },
  bear: {
    id: 'bear',
    name: '곰돌이',
    image: customerBearImg,
    bgTint: '#FFF7ED',
    accentColor: '#D97706',
  },
  cat: {
    id: 'cat',
    name: '치즈냥이',
    image: customerCatImg,
    bgTint: '#FEF2F2',
    accentColor: '#DC2626',
  },
};

export const FLAVOR_NAMES: Record<string, string> = {
  pepperoni: '페퍼로니 피자',
  cheese: '치즈 콘 피자',
  veggie: '채소 듬뿍 피자',
  pineapple: '파인애플 피자',
};

export const STAGES: StageConfig[] = [
  {
    id: 1,
    badgeLabel: '1단계',
    title: '단위분수',
    shortDesc: '똑같이 나누고 딱 1조각만 담아 내요',
    accentHex: '#DC2626',
    accentBgClass: 'bg-red-600 hover:bg-red-700',
    accentSoftBgClass: 'bg-red-50',
    accentTextClass: 'text-red-700',
    accentBorderClass: 'border-red-200',
    exampleText: '1/2, 1/3, 1/4 ...',
    problems: [
      {
        id: 's1-1',
        stageId: 1,
        customerId: 'minsu',
        flavor: 'pepperoni',
        orderGreeting: '안녕하세요! 페퍼로니 피자',
        target: { numerator: 1, denominator: 2 },
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's1-2',
        stageId: 1,
        customerId: 'jiwoo',
        flavor: 'cheese',
        orderGreeting: '고소한 치즈 콘 피자',
        target: { numerator: 1, denominator: 4 },
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's1-3',
        stageId: 1,
        customerId: 'halmeoni',
        flavor: 'veggie',
        orderGreeting: '채소 듬뿍 피자 딱',
        target: { numerator: 1, denominator: 3 },
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's1-4',
        stageId: 1,
        customerId: 'bear',
        flavor: 'pineapple',
        orderGreeting: '달콤한 파인애플 피자',
        target: { numerator: 1, denominator: 5 },
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's1-5',
        stageId: 1,
        customerId: 'cat',
        flavor: 'cheese',
        orderGreeting: '야옹! 맛있는 피자',
        target: { numerator: 1, denominator: 6 },
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's1-6',
        stageId: 1,
        customerId: 'minsu',
        flavor: 'pepperoni',
        orderGreeting: '이번엔 작은 조각으로',
        target: { numerator: 1, denominator: 8 },
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's1-7',
        stageId: 1,
        customerId: 'jiwoo',
        flavor: 'veggie',
        orderGreeting: '간식으로 먹을 피자',
        target: { numerator: 1, denominator: 3 },
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's1-8',
        stageId: 1,
        customerId: 'bear',
        flavor: 'pepperoni',
        orderGreeting: '배가 살짝 고파요! 피자',
        target: { numerator: 1, denominator: 6 },
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
    ],
  },
  {
    id: 2,
    badgeLabel: '2단계',
    title: '진분수',
    shortDesc: '분모만큼 나누고 분자만큼 골라 담아요',
    accentHex: '#EA580C',
    accentBgClass: 'bg-orange-600 hover:bg-orange-700',
    accentSoftBgClass: 'bg-orange-50',
    accentTextClass: 'text-orange-700',
    accentBorderClass: 'border-orange-200',
    exampleText: '2/3, 3/4, 5/6 ...',
    problems: [
      {
        id: 's2-1',
        stageId: 2,
        customerId: 'jiwoo',
        flavor: 'pepperoni',
        orderGreeting: '페퍼로니 피자',
        target: { numerator: 3, denominator: 4 },
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's2-2',
        stageId: 2,
        customerId: 'minsu',
        flavor: 'cheese',
        orderGreeting: '치즈 콘 피자',
        target: { numerator: 2, denominator: 3 },
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's2-3',
        stageId: 2,
        customerId: 'cat',
        flavor: 'pineapple',
        orderGreeting: '맛있는 파인애플 피자',
        target: { numerator: 3, denominator: 5 },
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's2-4',
        stageId: 2,
        customerId: 'halmeoni',
        flavor: 'veggie',
        orderGreeting: '가족과 나눠 먹을 피자',
        target: { numerator: 5, denominator: 6 },
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's2-5',
        stageId: 2,
        customerId: 'bear',
        flavor: 'pepperoni',
        orderGreeting: '페퍼로니 피자',
        target: { numerator: 3, denominator: 8 },
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's2-6',
        stageId: 2,
        customerId: 'jiwoo',
        flavor: 'cheese',
        orderGreeting: '치즈 듬뿍 피자',
        target: { numerator: 4, denominator: 5 },
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's2-7',
        stageId: 2,
        customerId: 'minsu',
        flavor: 'pineapple',
        orderGreeting: '파인애플 피자',
        target: { numerator: 5, denominator: 8 },
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's2-8',
        stageId: 2,
        customerId: 'bear',
        flavor: 'veggie',
        orderGreeting: '아주 배고파요! 피자',
        target: { numerator: 7, denominator: 8 },
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
    ],
  },
  {
    id: 3,
    badgeLabel: '3단계',
    title: '크기가 같은 분수',
    shortDesc: '더 작은 조각으로 나누어 같은 양을 만들어요',
    accentHex: '#0284C7',
    accentBgClass: 'bg-sky-600 hover:bg-sky-700',
    accentSoftBgClass: 'bg-sky-50',
    accentTextClass: 'text-sky-700',
    accentBorderClass: 'border-sky-200',
    exampleText: '1/2 = 2/4 = 3/6',
    problems: [
      {
        id: 's3-1',
        stageId: 3,
        customerId: 'minsu',
        flavor: 'pepperoni',
        orderGreeting: '작은 조각으로 먹을래요! 피자',
        target: { numerator: 1, denominator: 2 },
        cutterOptions: [3, 4, 5, 6, 8],
        exampleEquivalentDenominator: 4,
        specialNote: '2조각 칼이 없어요! 크기가 같은 분수로 담아 주세요.',
      },
      {
        id: 's3-2',
        stageId: 3,
        customerId: 'jiwoo',
        flavor: 'cheese',
        orderGreeting: '조각을 더 작게 잘라서',
        target: { numerator: 1, denominator: 3 },
        cutterOptions: [4, 5, 6, 8, 9],
        exampleEquivalentDenominator: 6,
        specialNote: '3조각 칼 대신 다른 칼로 크기가 같게 만들어 주세요!',
      },
      {
        id: 's3-3',
        stageId: 3,
        customerId: 'halmeoni',
        flavor: 'veggie',
        orderGreeting: '먹기 좋게 더 잘게 나누어',
        target: { numerator: 1, denominator: 4 },
        cutterOptions: [5, 6, 8, 10, 12],
        exampleEquivalentDenominator: 8,
        specialNote: '4조각 칼 대신 크기가 같은 다른 분수로 담아 주세요!',
      },
      {
        id: 's3-4',
        stageId: 3,
        customerId: 'bear',
        flavor: 'pineapple',
        orderGreeting: '친구랑 나눠 먹게 잘게 잘라서',
        target: { numerator: 2, denominator: 3 },
        cutterOptions: [4, 5, 6, 8, 9],
        exampleEquivalentDenominator: 6,
        specialNote: '2/3와 피자 크기가 똑같도록 담아 주세요!',
      },
      {
        id: 's3-5',
        stageId: 3,
        customerId: 'cat',
        flavor: 'pepperoni',
        orderGreeting: '야옹! 작게 썰어서 피자',
        target: { numerator: 3, denominator: 4 },
        cutterOptions: [5, 6, 8, 10, 12],
        exampleEquivalentDenominator: 8,
        specialNote: '3/4과 크기가 같은 분수를 만들어 주세요!',
      },
      {
        id: 's3-6',
        stageId: 3,
        customerId: 'minsu',
        flavor: 'cheese',
        orderGreeting: '작은 조각 피자로 딱',
        target: { numerator: 1, denominator: 2 },
        cutterOptions: [5, 6, 8, 9, 10],
        exampleEquivalentDenominator: 6,
        specialNote: '이번엔 6조각, 8조각, 10조각 중에서 골라 보세요!',
      },
      {
        id: 's3-7',
        stageId: 3,
        customerId: 'jiwoo',
        flavor: 'veggie',
        orderGreeting: '열 조각으로 나누어 볼까요? 피자',
        target: { numerator: 2, denominator: 5 },
        cutterOptions: [4, 6, 8, 10, 12],
        exampleEquivalentDenominator: 10,
        specialNote: '2/5와 크기가 똑같은 양을 담아 주세요!',
      },
      {
        id: 's3-8',
        stageId: 3,
        customerId: 'bear',
        flavor: 'pineapple',
        orderGreeting: '마지막 주문! 작게 나누어',
        target: { numerator: 1, denominator: 6 },
        cutterOptions: [4, 8, 9, 10, 12],
        exampleEquivalentDenominator: 12,
        specialNote: '1/6과 크기가 같은 분수를 찾아 담아 주세요!',
      },
    ],
  },
  {
    id: 4,
    badgeLabel: '4단계',
    title: '두 주문 더하기',
    shortDesc: '분모가 같은 두 주문을 하나로 합쳐 담아요',
    accentHex: '#059669',
    accentBgClass: 'bg-emerald-600 hover:bg-emerald-700',
    accentSoftBgClass: 'bg-emerald-50',
    accentTextClass: 'text-emerald-700',
    accentBorderClass: 'border-emerald-200',
    exampleText: '1/4 + 2/4 = 3/4',
    problems: [
      {
        id: 's4-1',
        stageId: 4,
        customerId: 'minsu',
        flavor: 'pepperoni',
        orderGreeting: '친구랑 같이 먹을래요! 합쳐서 주세요!',
        target: { numerator: 3, denominator: 4 },
        addends: [
          { numerator: 1, denominator: 4 },
          { numerator: 2, denominator: 4 },
        ],
        addendLabels: ['민수 몫', '친구 몫'],
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's4-2',
        stageId: 4,
        customerId: 'jiwoo',
        flavor: 'cheese',
        orderGreeting: '동생 거랑 내 거를 한 상자에 담아 주세요!',
        target: { numerator: 2, denominator: 3 },
        addends: [
          { numerator: 1, denominator: 3 },
          { numerator: 1, denominator: 3 },
        ],
        addendLabels: ['지우 몫', '동생 몫'],
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's4-3',
        stageId: 4,
        customerId: 'halmeoni',
        flavor: 'veggie',
        orderGreeting: '두 손주 줄 피자를 합쳐서 담아 주세요!',
        target: { numerator: 4, denominator: 5 },
        addends: [
          { numerator: 1, denominator: 5 },
          { numerator: 3, denominator: 5 },
        ],
        addendLabels: ['첫째 몫', '둘째 몫'],
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's4-4',
        stageId: 4,
        customerId: 'bear',
        flavor: 'pineapple',
        orderGreeting: '점심이랑 간식을 한꺼번에 살래요!',
        target: { numerator: 5, denominator: 6 },
        addends: [
          { numerator: 2, denominator: 6 },
          { numerator: 3, denominator: 6 },
        ],
        addendLabels: ['점심 몫', '간식 몫'],
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's4-5',
        stageId: 4,
        customerId: 'cat',
        flavor: 'cheese',
        orderGreeting: '야옹! 두 주문을 모두 합쳐 주세요!',
        target: { numerator: 5, denominator: 8 },
        addends: [
          { numerator: 2, denominator: 8 },
          { numerator: 3, denominator: 8 },
        ],
        addendLabels: ['첫 주문', '추가 주문'],
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's4-6',
        stageId: 4,
        customerId: 'minsu',
        flavor: 'pepperoni',
        orderGreeting: '형이랑 같이 먹을 피자를 더해 주세요!',
        target: { numerator: 4, denominator: 6 },
        addends: [
          { numerator: 1, denominator: 6 },
          { numerator: 3, denominator: 6 },
        ],
        addendLabels: ['민수 몫', '형 몫'],
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's4-7',
        stageId: 4,
        customerId: 'jiwoo',
        flavor: 'veggie',
        orderGreeting: '우리 모둠 피자 두 주문을 합쳐 주세요!',
        target: { numerator: 7, denominator: 8 },
        addends: [
          { numerator: 3, denominator: 8 },
          { numerator: 4, denominator: 8 },
        ],
        addendLabels: ['앞줄 주문', '뒷줄 주문'],
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
      {
        id: 's4-8',
        stageId: 4,
        customerId: 'bear',
        flavor: 'pepperoni',
        orderGreeting: '마지막 대주문! 두 개를 합치면 몇 조각일까요?',
        target: { numerator: 5, denominator: 5 },
        addends: [
          { numerator: 2, denominator: 5 },
          { numerator: 3, denominator: 5 },
        ],
        addendLabels: ['큰 곰 몫', '작은 곰 몫'],
        cutterOptions: [2, 3, 4, 5, 6, 8],
      },
    ],
  },
];

export function getStageById(id: StageId): StageConfig {
  return STAGES.find((s) => s.id === id) ?? STAGES[0];
}

export function evaluateAnswer(
  stageId: StageId,
  target: { numerator: number; denominator: number },
  chosenSlices: number,
  chosenCount: number
): boolean {
  if (chosenSlices <= 0 || chosenCount <= 0) return false;

  const isSameAmount = chosenCount * target.denominator === target.numerator * chosenSlices;

  if (stageId === 3) {
    // Stage 3 focuses on finding an equivalent fraction with a different denominator
    return chosenSlices !== target.denominator && isSameAmount;
  }

  // Stages 1, 2, 4: accept both the exact target fraction and any mathematically equivalent fraction
  return isSameAmount;
}

export function calculateStars(correctCount: number, totalCount: number): number {
  if (totalCount === 0) return 0;
  const ratio = correctCount / totalCount;
  if (ratio === 1) return 3;
  if (ratio >= 0.75) return 2;
  if (correctCount >= 1) return 1;
  return 0;
}
