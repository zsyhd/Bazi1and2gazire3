import {
  CUSTOMERS,
  MAX_COUNT,
  MIN_COUNT,
  REAL_WORLD_QUIZ,
  toPersianDigits,
  type CustomerConfig,
  type ItemId,
  type QuizAnswerType,
} from './customers';

export type GamePhase =
  | 'title'
  | 'classify'
  | 'regress'
  | 'round_summary'
  | 'quiz'
  | 'victory';
export type CharacterMood = 'idle' | 'thinking' | 'success' | 'fail';
export type RegressionOutcome = 'exact' | 'close' | 'overflow' | 'too_little';

export interface RegressionResult {
  outcome: RegressionOutcome;
  stars: number;
  error: number;
  guessedCount: number;
  targetCount: number;
  showTargetGuide: boolean;
  feedbackFa: string;
}

export interface GameState {
  phase: GamePhase;
  customerIndex: number;
  completedCustomers: number;
  totalStars: number;
  lastRoundStars: number;
  count: number; // 1..10 countable treats
  hasAdjustedCount: boolean;
  selectedItem: ItemId | null;
  lastRegressionResult: RegressionResult | null;
  classificationErrorItem: ItemId | null;
  quizIndex: number;
  quizWrongChoice: QuizAnswerType | null;
  quizStreak: number;
  bestQuizStreak: number;
  delfiMood: CharacterMood;
  customerMood: CharacterMood;
  feedbackFa: string;
  showTargetGuide: boolean;
  overflowCount: number;
  regressionAttempts: number;
  roundKey: number;
}

export const DEFAULT_COUNT = 3;

export function countToPercent(count: number): number {
  const clamped = Math.max(0, Math.min(MAX_COUNT, count));
  return clamped * 10;
}

export function createInitialGameState(autostart = false): GameState {
  return {
    phase: autostart ? 'classify' : 'title',
    customerIndex: 0,
    completedCustomers: 0,
    totalStars: 0,
    lastRoundStars: 0,
    count: DEFAULT_COUNT,
    hasAdjustedCount: false,
    selectedItem: null,
    lastRegressionResult: null,
    classificationErrorItem: null,
    quizIndex: 0,
    quizWrongChoice: null,
    quizStreak: 0,
    bestQuizStreak: 0,
    delfiMood: 'idle',
    customerMood: 'idle',
    feedbackFa: '',
    showTargetGuide: false,
    overflowCount: 0,
    regressionAttempts: 0,
    roundKey: 1,
  };
}

export function getCurrentCustomer(state: GameState): CustomerConfig {
  const safeIndex = Math.max(0, Math.min(state.customerIndex, CUSTOMERS.length - 1));
  return CUSTOMERS[safeIndex];
}

export function evaluateClassification(customer: CustomerConfig, chosenItem: ItemId): boolean {
  return customer.correctItem === chosenItem;
}

/**
 * Child-friendly 1..10 Regression evaluation highlighting numeric distance:
 * - exact (error === 0): 3 stars!
 * - close (error === 1): 2 stars + "فقط ۱ دانه فاصله داشت!"
 * - too much (diff >= 2): Comical overflow + retry!
 * - too little (diff <= -2): Still hungry/low + retry!
 */
export function evaluateRegression(targetCount: number, guessedCount: number): RegressionResult {
  const clampedGuess = Math.max(MIN_COUNT, Math.min(MAX_COUNT, Math.round(guessedCount)));
  const diff = clampedGuess - targetCount;
  const error = Math.abs(diff);

  if (error === 0) {
    return {
      outcome: 'exact',
      stars: 3,
      error,
      guessedCount: clampedGuess,
      targetCount,
      showTargetGuide: true,
      feedbackFa: 'دقیق پیش‌بینی کردی!',
    };
  }

  if (error === 1) {
    return {
      outcome: 'close',
      stars: 2,
      error,
      guessedCount: clampedGuess,
      targetCount,
      showTargetGuide: true,
      feedbackFa: `فقط ${toPersianDigits(1)} دانه فاصله داشت!`,
    };
  }

  if (diff >= 2) {
    return {
      outcome: 'overflow',
      stars: 0,
      error,
      guessedCount: clampedGuess,
      targetCount,
      showTargetGuide: false,
      feedbackFa: 'خیلی زیاد شد!',
    };
  }

  return {
    outcome: 'too_little',
    stars: 0,
    error,
    guessedCount: clampedGuess,
    targetCount,
    showTargetGuide: false,
    feedbackFa: 'هنوز کمه! الگو رو ببین!',
  };
}

export function getLiveCustomerMoodDuringCount(
  targetCount: number,
  currentCount: number,
): CharacterMood {
  if (currentCount >= targetCount + 2) return 'fail';
  if (Math.abs(currentCount - targetCount) <= 1) return 'thinking';
  return 'idle';
}

export function computeWaveAmplitude(fillPercent: number, maxAmplitude = 6.5): number {
  const clamped = Math.max(0, Math.min(100, fillPercent));
  const edgeZone = 14;
  if (clamped <= 0 || clamped >= 100) return 0;
  if (clamped < edgeZone) {
    return (clamped / edgeZone) * maxAmplitude;
  }
  if (clamped > 100 - edgeZone) {
    return ((100 - clamped) / edgeZone) * maxAmplitude;
  }
  return maxAmplitude;
}

export function computeShiverOffset(timeSec: number): { x: number; y: number; rot: number } {
  const waveA = Math.sin(timeSec * 31.4);
  const waveB = Math.sin(timeSec * 49.7 + 1.1);
  return {
    x: waveA * 3.6 + waveB * 2.1,
    y: Math.abs(waveA) * 1.1,
    rot: waveA * 2.4 - waveB * 1.4,
  };
}

export function getRecoveryStage(completedCustomers: number, total = CUSTOMERS.length): number {
  if (total <= 0) return 0;
  return Math.max(0, Math.min(total, completedCustomers));
}

export function startGame(state: GameState): GameState {
  return {
    ...createInitialGameState(true),
    roundKey: state.roundKey + 1,
  };
}

export function applyClassificationAttempt(
  state: GameState,
  chosenItem: ItemId,
): { nextState: GameState; correct: boolean } {
  if (state.phase !== 'classify') {
    return { nextState: state, correct: false };
  }
  const customer = getCurrentCustomer(state);
  const correct = evaluateClassification(customer, chosenItem);

  if (correct) {
    return {
      correct: true,
      nextState: {
        ...state,
        phase: 'regress',
        selectedItem: chosenItem,
        classificationErrorItem: null,
        count: DEFAULT_COUNT,
        hasAdjustedCount: false,
        lastRegressionResult: null,
        showTargetGuide: false,
        regressionAttempts: 0,
        delfiMood: 'thinking',
        customerMood: getLiveCustomerMoodDuringCount(customer.targetCount, DEFAULT_COUNT),
        feedbackFa: 'آفرین! از روی الگو چند تا؟',
      },
    };
  }

  return {
    correct: false,
    nextState: {
      ...state,
      classificationErrorItem: chosenItem,
      delfiMood: 'fail',
      customerMood: 'fail',
      feedbackFa: customer.wrongCategoryHintFa,
    },
  };
}

export function applyCountChange(state: GameState, nextCount: number): GameState {
  if (state.phase !== 'regress') return state;
  const customer = getCurrentCustomer(state);
  const clamped = Math.max(MIN_COUNT, Math.min(MAX_COUNT, Math.round(nextCount)));
  return {
    ...state,
    count: clamped,
    hasAdjustedCount: true,
    delfiMood: 'thinking',
    customerMood: getLiveCustomerMoodDuringCount(customer.targetCount, clamped),
    feedbackFa: '',
  };
}

export function applyRegressionSubmit(state: GameState): {
  nextState: GameState;
  result: RegressionResult;
} {
  const customer = getCurrentCustomer(state);
  const result = evaluateRegression(customer.targetCount, state.count);

  if (state.phase !== 'regress') {
    return { nextState: state, result };
  }

  if (result.outcome === 'exact' || result.outcome === 'close') {
    return {
      result,
      nextState: {
        ...state,
        phase: 'round_summary',
        completedCustomers: state.completedCustomers + 1,
        totalStars: state.totalStars + result.stars,
        lastRoundStars: result.stars,
        lastRegressionResult: result,
        showTargetGuide: result.showTargetGuide,
        delfiMood: 'success',
        customerMood: 'success',
        feedbackFa: result.feedbackFa,
      },
    };
  }

  const nextAttempts = state.regressionAttempts + 1;
  const helpfulFeedback =
    nextAttempts >= 2 ? customer.patternHintFa : result.feedbackFa;

  return {
    result,
    nextState: {
      ...state,
      lastRegressionResult: result,
      showTargetGuide: false,
      regressionAttempts: nextAttempts,
      delfiMood: 'fail',
      customerMood: 'fail',
      feedbackFa: helpfulFeedback,
      overflowCount:
        result.outcome === 'overflow' ? state.overflowCount + 1 : state.overflowCount,
    },
  };
}

export function advanceToNextCustomer(state: GameState): GameState {
  if (state.phase !== 'round_summary') return state;

  const nextIndex = state.customerIndex + 1;
  if (nextIndex >= CUSTOMERS.length) {
    return {
      ...state,
      phase: 'quiz',
      quizIndex: 0,
      quizWrongChoice: null,
      quizStreak: 0,
      delfiMood: 'thinking',
      customerMood: 'idle',
      feedbackFa: 'کارت رو بنداز توی دستگاهِ درست!',
    };
  }

  return {
    ...state,
    phase: 'classify',
    customerIndex: nextIndex,
    selectedItem: null,
    count: DEFAULT_COUNT,
    hasAdjustedCount: false,
    lastRegressionResult: null,
    classificationErrorItem: null,
    showTargetGuide: false,
    regressionAttempts: 0,
    delfiMood: 'idle',
    customerMood: 'idle',
    feedbackFa: '',
    roundKey: state.roundKey + 1,
  };
}

export function applyQuizAnswer(
  state: GameState,
  chosenType: QuizAnswerType,
): { nextState: GameState; correct: boolean } {
  if (state.phase !== 'quiz') {
    return { nextState: state, correct: false };
  }
  const currentQ = REAL_WORLD_QUIZ[state.quizIndex];
  if (!currentQ) {
    return { nextState: state, correct: false };
  }

  if (chosenType === currentQ.correctType) {
    const nextStreak = state.quizStreak + 1;
    const nextBest = Math.max(state.bestQuizStreak, nextStreak);
    const nextQuizIdx = state.quizIndex + 1;
    if (nextQuizIdx >= REAL_WORLD_QUIZ.length) {
      return {
        correct: true,
        nextState: {
          ...state,
          phase: 'victory',
          quizWrongChoice: null,
          quizStreak: nextStreak,
          bestQuizStreak: nextBest,
          delfiMood: 'success',
          customerMood: 'success',
          feedbackFa: 'عمو اختاپوس خوب شد!',
        },
      };
    }
    return {
      correct: true,
      nextState: {
        ...state,
        quizIndex: nextQuizIdx,
        quizWrongChoice: null,
        quizStreak: nextStreak,
        bestQuizStreak: nextBest,
        delfiMood: 'success',
        feedbackFa: nextStreak >= 2 ? `عالی! ${toPersianDigits(nextStreak)} تا پشتِ هم!` : 'آفرین! کارتِ بعدی!',
      },
    };
  }

  return {
    correct: false,
    nextState: {
      ...state,
      quizWrongChoice: chosenType,
      quizStreak: 0,
      delfiMood: 'fail',
      feedbackFa: currentQ.hintFa,
    },
  };
}
