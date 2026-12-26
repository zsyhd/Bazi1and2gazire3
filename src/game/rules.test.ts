import assert from 'node:assert/strict';
import test from 'node:test';
import { CUSTOMERS, REAL_WORLD_QUIZ } from './customers';
import {
  advanceToNextCustomer,
  applyClassificationAttempt,
  applyCountChange,
  applyQuizAnswer,
  applyRegressionSubmit,
  computeShiverOffset,
  computeWaveAmplitude,
  countToPercent,
  createInitialGameState,
  evaluateRegression,
  getCurrentCustomer,
  getLiveCustomerMoodDuringCount,
  getRecoveryStage,
  startGame,
} from './rules';

test('all 5 rounds feature weather-unified 4-card pattern prediction', () => {
  assert.equal(CUSTOMERS.length, 5);
  for (const c of CUSTOMERS) {
    assert.equal(c.patternCards.length, 4);
    const unknownCards = c.patternCards.filter((card) => card.outputCount === null);
    assert.equal(unknownCards.length, 1);
    assert.equal(unknownCards[0].inputLabelFa, c.featureBadgeFa);
    assert.ok(c.targetCount >= 1 && c.targetCount <= 10);
  }
  assert.equal(CUSTOMERS[0].featureBadgeFa, '۳۵°');
  assert.equal(CUSTOMERS[1].featureKind, 'temp_cold');
  assert.equal(CUSTOMERS[1].featureBadgeFa, '۴°');
  assert.equal(CUSTOMERS[2].featureKind, 'night_clock');
  assert.equal(CUSTOMERS[2].featureBadgeFa, 'ساعت ۱۰');
  assert.equal(CUSTOMERS[3].featureBadgeFa, '۶°');
  assert.equal(CUSTOMERS[4].featureBadgeFa, '۴۰°');
});

test('1..10 regression awards 3 stars for exact, 2 for ±1 distance, and patternHint after 2 misses', () => {
  const exact = evaluateRegression(8, 8);
  assert.equal(exact.outcome, 'exact');
  assert.equal(exact.stars, 3);

  const close = evaluateRegression(8, 7);
  assert.equal(close.outcome, 'close');
  assert.equal(close.stars, 2);

  let state = startGame(createInitialGameState(false));
  state = applyClassificationAttempt(state, 'icecream').nextState;
  state = applyCountChange(state, 2);
  const miss1 = applyRegressionSubmit(state);
  assert.equal(miss1.result.outcome, 'too_little');
  const miss2 = applyRegressionSubmit(miss1.nextState);
  assert.equal(miss2.nextState.feedbackFa, CUSTOMERS[0].patternHintFa);
});

test('live customer mood reacts during counting', () => {
  assert.equal(getLiveCustomerMoodDuringCount(4, 7), 'fail');
  assert.equal(getLiveCustomerMoodDuringCount(4, 4), 'thinking');
  assert.equal(getLiveCustomerMoodDuringCount(4, 1), 'idle');
});

test('full 5-round playthrough + 6-card contrast-pair Game 2 finale reaches victory', () => {
  let state = startGame(createInitialGameState(false));
  assert.equal(state.phase, 'classify');

  for (let i = 0; i < CUSTOMERS.length; i++) {
    const customer = getCurrentCustomer(state);

    const wrongItem = customer.options.find((o) => o !== customer.correctItem)!;
    const badAttempt = applyClassificationAttempt(state, wrongItem);
    assert.equal(badAttempt.correct, false);
    assert.equal(badAttempt.nextState.feedbackFa, customer.wrongCategoryHintFa);

    const goodAttempt = applyClassificationAttempt(state, customer.correctItem);
    assert.equal(goodAttempt.correct, true);
    state = goodAttempt.nextState;
    assert.equal(state.phase, 'regress');

    state = applyCountChange(state, customer.targetCount);
    const submit = applyRegressionSubmit(state);
    assert.equal(submit.result.outcome, 'exact');
    state = submit.nextState;
    assert.equal(state.phase, 'round_summary');

    state = advanceToNextCustomer(state);
  }

  assert.equal(state.phase, 'quiz');
  assert.equal(REAL_WORLD_QUIZ.length, 6);

  for (let q = 0; q < REAL_WORLD_QUIZ.length; q++) {
    const item = REAL_WORLD_QUIZ[q];
    const wrong = item.correctType === 'classification' ? 'regression' : 'classification';
    const wrongRes = applyQuizAnswer(state, wrong);
    assert.equal(wrongRes.correct, false);
    assert.equal(wrongRes.nextState.quizStreak, 0);
    assert.equal(wrongRes.nextState.feedbackFa, item.hintFa);

    const rightRes = applyQuizAnswer(state, item.correctType);
    assert.equal(rightRes.correct, true);
    state = rightRes.nextState;
  }

  assert.equal(state.phase, 'victory');
  assert.equal(state.completedCustomers, 5);
  assert.equal(state.totalStars, 15);
  assert.equal(state.bestQuizStreak, 6);
  assert.equal(getRecoveryStage(state.completedCustomers), 5);
});

test('helpers stay bounded', () => {
  assert.equal(countToPercent(8), 80);
  assert.equal(countToPercent(15), 100);
  assert.equal(computeWaveAmplitude(0), 0);
  assert.equal(computeWaveAmplitude(100), 0);
  const offset = computeShiverOffset(0.12);
  assert.ok(Number.isFinite(offset.x) && Number.isFinite(offset.rot));
});
