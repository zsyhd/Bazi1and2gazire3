import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  CrossMarkSvg,
  MagnifierIconSvg,
} from './components/AiVisualsSvg';
import { CelebrationParticles } from './components/CelebrationParticles';
import { CustomerSvg, DelfiSvg } from './components/CharactersSvg';
import { CountableOrderTraySvg } from './components/CountableOrderTraySvg';
import { SeashellSlider } from './components/SeashellSlider';
import { ShopBackgroundSvg } from './components/ShopBackgroundSvg';
import { SortingFinaleGame } from './components/SortingFinaleGame';
import {
  CheckIconSvg,
  ClueIconSvg,
  ItemIconSvg,
  StarSvg,
} from './components/SvgIcons';
import { soundEngine } from './game/audio';
import {
  CUSTOMERS,
  ITEMS,
  REAL_WORLD_QUIZ,
  toPersianDigits,
  type ItemId,
  type QuizAnswerType,
} from './game/customers';
import {
  advanceToNextCustomer,
  applyClassificationAttempt,
  applyCountChange,
  applyQuizAnswer,
  applyRegressionSubmit,
  computeShiverOffset,
  createInitialGameState,
  getCurrentCustomer,
  getRecoveryStage,
  startGame,
  type GameState,
} from './game/rules';
import { useEyeLife } from './hooks/useEyeLife';

function shouldAutostart(): boolean {
  if (typeof window === 'undefined') return false;
  return new URLSearchParams(window.location.search).get('autostart') === '1';
}

interface ActiveTreatDrag {
  itemId: ItemId;
  startX: number;
  startY: number;
  x: number;
  y: number;
  moved: boolean;
}

export default function App() {
  const [state, setState] = useState<GameState>(() =>
    createInitialGameState(shouldAutostart()),
  );
  const [delfiGazeOverride, setDelfiGazeOverride] = useState<{
    x: number;
    y: number;
  } | null>(null);
  const [shiverOffset, setShiverOffset] = useState({ x: 0, y: 0, rot: 0 });
  const [overflowTrigger, setOverflowTrigger] = useState(0);
  const [errorShakeTrigger, setErrorShakeTrigger] = useState(0);
  const [wrongBtnShake, setWrongBtnShake] = useState<ItemId | null>(null);
  const [wrongQuizShake, setWrongQuizShake] = useState<QuizAnswerType | null>(null);
  const [portholeHintPulse, setPortholeHintPulse] = useState(false);
  const [celebrationBurst, setCelebrationBurst] = useState(0);
  const [particleClearKey, setParticleClearKey] = useState(0);

  // Stage 1 Drag-and-Drop state (drag treat onto customer's serving tray or customer!)
  const trayDropRef = useRef<HTMLDivElement | null>(null);
  const customerDropRef = useRef<HTMLDivElement | null>(null);
  const [activeDrag, setActiveDrag] = useState<ActiveTreatDrag | null>(null);
  const [isOverTray, setIsOverTray] = useState(false);

  const customer = getCurrentCustomer(state);
  const recoveryStage = getRecoveryStage(state.completedCustomers);
  const activeItem = ITEMS[state.selectedItem ?? customer.correctItem];
  const currentQuiz = REAL_WORLD_QUIZ[state.quizIndex] ?? REAL_WORLD_QUIZ[0];

  // Mirror game state machine onto document.body.dataset.state
  useEffect(() => {
    const bodyState =
      state.phase === 'title'
        ? 'title'
        : state.phase === 'victory'
          ? 'gameover'
          : 'playing';
    document.body.dataset.state = bodyState;
  }, [state.phase]);

  // Independent asynchronous Eye Life
  const delfiEye = useEyeLife(0, -1.2, 0.4, delfiGazeOverride);
  const customerEye = useEyeLife(850, 1.3, 0.3, null);
  const octopusEye = useEyeLife(1700, 0.9, 0.6, null);

  // Organic non-harmonic dual-sine shiver while customer is in fail mood
  useEffect(() => {
    if (state.customerMood !== 'fail') {
      setShiverOffset({ x: 0, y: 0, rot: 0 });
      return;
    }
    let rafId = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const elapsedSec = (now - start) / 1000;
      setShiverOffset(computeShiverOffset(elapsedSec));
      if (elapsedSec < 0.95) {
        rafId = requestAnimationFrame(tick);
      } else {
        setShiverOffset({ x: 0, y: 0, rot: 0 });
      }
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [state.customerMood, state.overflowCount, state.classificationErrorItem]);

  const handleStart = useCallback(() => {
    soundEngine.playWoodClick();
    setDelfiGazeOverride(null);
    setOverflowTrigger(0);
    setErrorShakeTrigger(0);
    setWrongBtnShake(null);
    setWrongQuizShake(null);
    setPortholeHintPulse(false);
    setActiveDrag(null);
    setIsOverTray(false);
    setParticleClearKey((k) => k + 1);
    setState((prev) => startGame(prev));
  }, []);

  useEffect(() => {
    if (state.phase !== 'title') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleStart();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [state.phase, handleStart]);

  const handlePickCategory = useCallback(
    (itemId: ItemId) => {
      soundEngine.playWoodClick();
      const { nextState, correct } = applyClassificationAttempt(state, itemId);
      setState(nextState);
      if (correct) {
        soundEngine.playClassifyCorrect();
        setWrongBtnShake(null);
        setPortholeHintPulse(false);
        setDelfiGazeOverride({ x: 0, y: 1.8 });
      } else {
        soundEngine.playFailWobble();
        setWrongBtnShake(itemId);
        setPortholeHintPulse(true);
        window.setTimeout(() => setWrongBtnShake(null), 500);
        window.setTimeout(() => setPortholeHintPulse(false), 1200);
      }
    },
    [state],
  );

  // Hit-test Stage 1 Serving Tray OR Customer body for forgiving kid-friendly drop
  const isPointInServeZone = (clientX: number, clientY: number): boolean => {
    const pad = 28;
    const hitRect = (el: HTMLDivElement | null) => {
      if (!el) return false;
      const r = el.getBoundingClientRect();
      return (
        clientX >= r.left - pad &&
        clientX <= r.right + pad &&
        clientY >= r.top - pad &&
        clientY <= r.bottom + pad
      );
    };
    return hitRect(trayDropRef.current) || hitRect(customerDropRef.current);
  };

  const handleTreatPointerDown = (
    e: React.PointerEvent<HTMLButtonElement>,
    itemId: ItemId,
  ) => {
    if (state.phase !== 'classify') return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setActiveDrag({
      itemId,
      startX: e.clientX,
      startY: e.clientY,
      x: e.clientX,
      y: e.clientY,
      moved: false,
    });
    setIsOverTray(false);
  };

  const handleTreatPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!activeDrag) return;
    const dx = e.clientX - activeDrag.startX;
    const dy = e.clientY - activeDrag.startY;
    const moved = activeDrag.moved || Math.hypot(dx, dy) > 8;
    setActiveDrag({ ...activeDrag, x: e.clientX, y: e.clientY, moved });
    if (moved) {
      const over = isPointInServeZone(e.clientX, e.clientY);
      setIsOverTray(over);
      setDelfiGazeOverride({
        x: over ? -2.0 : ((e.clientX / window.innerWidth) * 2 - 1) * 2,
        y: over ? -0.4 : 1.5,
      });
    }
  };

  const handleTreatPointerUp = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (!activeDrag) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const { itemId, moved } = activeDrag;
    const droppedOnZone = moved && isPointInServeZone(e.clientX, e.clientY);
    setActiveDrag(null);
    setIsOverTray(false);
    setDelfiGazeOverride(null);

    // Support BOTH Drag-and-Drop onto tray/customer AND quick Tap/Click!
    if (!moved || droppedOnZone) {
      handlePickCategory(itemId);
    }
  };

  const handleCountChange = (nextCount: number) => {
    soundEngine.playXylophoneNote(nextCount);
    setState((prev) => applyCountChange(prev, nextCount));
  };

  const handleServeOrder = () => {
    soundEngine.playWoodClick();
    const { nextState, result } = applyRegressionSubmit(state);
    setState(nextState);

    if (result.outcome === 'exact' || result.outcome === 'close') {
      soundEngine.playSuccessChord(result.stars);
      setCelebrationBurst((n) => n + 1);
      setDelfiGazeOverride({ x: -1.6, y: -0.4 });
    } else if (result.outcome === 'overflow') {
      soundEngine.playOverflowSplash();
      setOverflowTrigger((n) => n + 1);
    } else {
      soundEngine.playFailWobble();
      setErrorShakeTrigger((n) => n + 1);
    }
  };

  const handleNextCustomer = () => {
    soundEngine.playWoodClick();
    const next = advanceToNextCustomer(state);
    setState(next);
    setDelfiGazeOverride(null);
    setOverflowTrigger(0);
    setErrorShakeTrigger(0);
    setWrongBtnShake(null);
    setPortholeHintPulse(false);
    // Clear lingering celebration particles immediately so the next round starts crisp!
    setParticleClearKey((k) => k + 1);
  };

  const handleAnswerQuiz = (chosenType: QuizAnswerType) => {
    soundEngine.playWoodClick();
    const { nextState, correct } = applyQuizAnswer(state, chosenType);
    setState(nextState);
    if (correct) {
      setWrongQuizShake(null);
      if (nextState.phase === 'victory') {
        soundEngine.playVictoryFanfare();
        setCelebrationBurst((n) => n + 1);
      } else {
        soundEngine.playClassifyCorrect();
        setCelebrationBurst((n) => n + 1);
      }
    } else {
      soundEngine.playFailWobble();
      setWrongQuizShake(chosenType);
      window.setTimeout(() => setWrongQuizShake(null), 460);
    }
  };

  const isLastCustomer = state.customerIndex === CUSTOMERS.length - 1;
  const showActiveCustomer =
    state.phase === 'classify' ||
    state.phase === 'regress' ||
    state.phase === 'round_summary';
  const isFirstCustomerHint =
    state.customerIndex === 0 &&
    ((state.phase === 'classify' && state.classificationErrorItem === null) ||
      (state.phase === 'regress' && !state.hasAdjustedCount));

  return (
    <main
      dir="rtl"
      data-testid="game-root"
      data-phase={state.phase}
      className="relative w-full h-dvh overflow-clip flex flex-col bg-[#D99B66] text-[#1B3B4B]"
    >
      {/* Underwater celebration SVG particles (clears instantly on Next Customer!) */}
      <CelebrationParticles burstKey={celebrationBurst} clearKey={particleClearKey} />

      {/* ==================== UPPER & MIDDLE SCENE: SHOP STALL INTERIOR + BEHIND-THE-STALL PERSPECTIVE ==================== */}
      <section className="relative flex-1 min-h-0 w-full overflow-hidden bg-[#FDF6E9]">
        {/* Painted Gouache Shop Stall Background (Awning, Living Porthole + Wall Gauge, Signboard, Back-Corner Uncle Octopus) */}
        <div className="absolute inset-0">
          <ShopBackgroundSvg
            phase={state.phase}
            customer={customer}
            recoveryStage={recoveryStage}
            octopusEye={octopusEye}
            portholeHintPulse={portholeHintPulse}
          />
        </div>

        {/* True Shop-Stall Perspective: Purple Delfi INSIDE wooden serving booth (right) + Customer IN FRONT of stall (left) */}
        <div className="absolute inset-x-0 bottom-[-6px] z-10 flex items-end justify-center gap-4 sm:gap-14 md:gap-20 px-3 pointer-events-none">
          {/* PURPLE DELFI — Genuinely INSIDE the framed wooden shop booth behind the counter! */}
          <div className="relative flex flex-col items-center">
            {/* Short friendly spoken feedback bubble ONLY when needed */}
            {state.feedbackFa && state.phase !== 'title' && state.phase !== 'victory' && (
              <div
                role="status"
                aria-live="polite"
                className="mb-4 sm:mb-5 px-3 py-1 sm:px-3.5 rounded-2xl bg-[#FDF6E9] border-[3px] border-[#1B3B4B] shadow-[0_3px_0_#1B3B4B] text-xs sm:text-base font-extrabold text-[#1B3B4B] whitespace-nowrap animate-shelf-pop z-20"
              >
                {state.feedbackFa}
              </div>
            )}

            {/* Framed Wooden Stall Serving Booth behind Purple Delfi */}
            <div className="relative flex items-end justify-center px-2.5 sm:px-4 pt-5 sm:pt-7 rounded-t-3xl bg-[#D99B66]/30 border-x-[3px] border-t-[3px] border-[#1B3B4B] shadow-[inset_0_4px_0_rgba(253,246,233,0.6)]">
              {/* Tiny stall booth sign strip */}
              <span className="absolute -top-3 left-1/2 -translate-x-1/2 z-10 px-2.5 py-0.5 rounded-lg bg-[#E9C46A] border-2 border-[#1B3B4B] text-[10px] sm:text-xs font-black text-[#1B3B4B] whitespace-nowrap">
                پشتِ دکه
              </span>
              <DelfiSvg
                mood={state.delfiMood}
                eye={delfiEye}
                className="w-24 h-24 sm:w-36 sm:h-36 md:w-40 md:h-40"
              />
            </div>
          </div>

          {/* ACTIVE SEA CUSTOMER — Standing slightly LARGER & CLOSER in front of the stall counter! */}
          {showActiveCustomer && (
            <div
              ref={customerDropRef}
              key={state.roundKey}
              className={`relative flex items-end animate-customer-enter transition-transform duration-150 ${
                isOverTray ? 'scale-105' : ''
              }`}
            >
              {/* Visual Clue Bubble in Stage 1 */}
              {state.phase === 'classify' && (
                <div
                  data-testid="clue-bubble"
                  className="animate-clue-float absolute -top-16 sm:-top-20 left-1/2 -translate-x-1/2 z-20"
                >
                  <div className="relative w-15 h-15 sm:w-20 sm:h-20 rounded-full bg-[#FDF6E9] border-[3px] border-[#1B3B4B] shadow-[0_4px_0_#1B3B4B] ring-4 ring-[#E9C46A]/80 flex items-center justify-center">
                    <ClueIconSvg
                      type={customer.clue}
                      className="w-10 h-10 sm:w-14 sm:h-14"
                    />
                    <div className="absolute -top-2 -right-2 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#FDF6E9] border-2 border-[#1B3B4B] flex items-center justify-center">
                      <MagnifierIconSvg className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#FDF6E9] border-[2.5px] border-[#1B3B4B]" />
                  </div>
                </div>
              )}

              <CustomerSvg
                species={customer.species}
                mood={isOverTray ? 'thinking' : state.customerMood}
                eye={customerEye}
                sizeScale={customer.sizeScale}
                shiverOffset={shiverOffset}
                failReaction={customer.failReaction}
                className="w-30 h-30 sm:w-44 sm:h-44 md:w-48 md:h-48 drop-shadow-[0_4px_0_rgba(27,59,75,0.16)]"
              />
            </div>
          )}
        </div>
      </section>

      {/* ==================== LOWER STAGE: WOODEN INTERACTIVE COUNTER ==================== */}
      <section className="relative shrink-0 z-20 h-[40dvh] sm:h-[41dvh] min-h-[218px] max-h-[365px] bg-[#D99B66] border-t-[4px] border-[#1B3B4B] flex flex-col">
        {/* Top wooden counter lip + clear 2-step / Game-2 Mode Indicator */}
        <div className="relative h-9 sm:h-10 w-full bg-[#B57642] border-b-[3px] border-[#1B3B4B] shrink-0 flex items-center justify-center px-2">
          {(state.phase === 'classify' ||
            state.phase === 'regress' ||
            state.phase === 'round_summary') && (
            <div
              data-testid="stage-indicator"
              className="flex items-center gap-2 sm:gap-3 text-xs sm:text-sm font-extrabold"
            >
              <div
                className={`px-3 py-0.5 rounded-xl border-2 border-[#1B3B4B] whitespace-nowrap transition-colors ${
                  state.phase === 'classify'
                    ? 'bg-[#E9C46A] text-[#1B3B4B] shadow-[0_2px_0_#1B3B4B]'
                    : 'bg-[#FDF6E9]/45 text-[#1B3B4B]/70'
                }`}
              >
                ۱. کدوم دسته؟ (طبقه‌بندی)
              </div>
              <span className="text-[#FDF6E9] font-black" aria-hidden="true">
                ←
              </span>
              <div
                className={`px-3 py-0.5 rounded-xl border-2 border-[#1B3B4B] whitespace-nowrap transition-colors ${
                  state.phase === 'regress'
                    ? 'bg-[#6EC5B8] text-[#1B3B4B] shadow-[0_2px_0_#1B3B4B]'
                    : 'bg-[#FDF6E9]/45 text-[#1B3B4B]/70'
                }`}
              >
                ۲. چند تا؟ (رگرسیون)
              </div>
            </div>
          )}

          {state.phase === 'quiz' && (
            <div className="px-4 py-0.5 rounded-xl bg-[#E9C46A] border-2 border-[#1B3B4B] shadow-[0_2px_0_#1B3B4B] text-xs sm:text-sm font-black text-[#1B3B4B] whitespace-nowrap">
              بازی ۲: میزِ مرتب‌سازیِ عمو اختاپوس (دسته‌بندی یا پیش‌بینی؟)
            </div>
          )}
        </div>

        {/* Subtle painted wood-grain streaks */}
        <svg
          viewBox="0 0 1200 260"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 top-10 w-full h-full opacity-20"
          aria-hidden="true"
        >
          <path d="M0 54 Q300 42 600 58 T1200 50" fill="none" stroke="#B57642" strokeWidth="5" />
          <path d="M0 132 Q360 144 720 126 T1200 136" fill="none" stroke="#B57642" strokeWidth="4" />
          <path d="M0 210 Q280 198 640 212 T1200 202" fill="none" stroke="#B57642" strokeWidth="5" />
        </svg>

        {/* Active Stage Counter Surface */}
        <div className="relative flex-1 w-full max-w-4xl mx-auto px-2.5 sm:px-4 py-1.5 sm:py-2 flex items-center justify-center">
          {/* ---------- TITLE SCREEN ---------- */}
          {state.phase === 'title' && (
            <div className="flex flex-col items-center justify-center gap-4 sm:gap-5 animate-shelf-pop">
              <div className="animate-plaque-swing">
                <svg
                  viewBox="0 0 460 112"
                  className="w-[300px] sm:w-[410px] h-auto"
                  role="img"
                  aria-label="مغازه‌ی عمو اختاپوس"
                >
                  <g stroke="#1B3B4B" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="8" y="10" width="444" height="90" rx="22" fill="#FDF6E9" />
                    <rect x="18" y="20" width="424" height="70" rx="15" fill="none" stroke="#D99B66" strokeWidth="3" strokeDasharray="8 6" />
                    <circle cx="34" cy="55" r="7" fill="#E9C46A" />
                    <circle cx="426" cy="55" r="7" fill="#E9C46A" />
                  </g>
                  <text
                    x="230"
                    y="67"
                    textAnchor="middle"
                    fill="#1B3B4B"
                    fontSize="36"
                    fontWeight="900"
                    fontFamily="Vazirmatn, sans-serif"
                  >
                    مغازه‌ی عمو اختاپوس
                  </text>
                </svg>
              </div>

              <button
                type="button"
                data-start="true"
                onClick={handleStart}
                className="btn-squishy px-10 py-3.5 rounded-2xl bg-[#E76F51] text-[#FDF6E9] text-xl sm:text-2xl font-black tracking-tight whitespace-nowrap"
              >
                شروع بازی
              </button>
            </div>
          )}

          {/* ---------- STAGE 1: DRAG-AND-DROP (OR TAP) SORTING CRATES + CUSTOMER SERVING TRAY ---------- */}
          {state.phase === 'classify' && (
            <div className="w-full flex flex-row items-center justify-center gap-2.5 sm:gap-7">
              {/* Treat Shelf Crates (Right in RTL) — Drag or Tap! */}
              <div className="flex flex-col items-center gap-1">
                <div className="flex items-stretch justify-center gap-2 sm:gap-3 p-1.5 sm:p-2 rounded-3xl bg-[#B57642] border-[3px] border-[#1B3B4B] shadow-[inset_0_4px_0_rgba(27,59,75,0.22)]">
                  {customer.options.map((itemId, idx) => {
                    const item = ITEMS[itemId];
                    const isShaking = wrongBtnShake === itemId;
                    const isHintTarget = isFirstCustomerHint && itemId === customer.correctItem;
                    const isBeingDragged = activeDrag?.moved && activeDrag.itemId === itemId;

                    return (
                      <button
                        key={`${state.roundKey}-${itemId}`}
                        type="button"
                        data-testid={`treat-crate-${itemId}`}
                        onPointerDown={(e) => handleTreatPointerDown(e, itemId)}
                        onPointerMove={handleTreatPointerMove}
                        onPointerUp={handleTreatPointerUp}
                        onPointerCancel={handleTreatPointerUp}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handlePickCategory(itemId);
                          }
                        }}
                        onMouseEnter={() =>
                          setDelfiGazeOverride({
                            x: idx === 0 ? 1.8 : idx === customer.options.length - 1 ? -1.8 : 0,
                            y: 2.0,
                          })
                        }
                        onMouseLeave={() => setDelfiGazeOverride(null)}
                        style={{ animationDelay: `${idx * 70}ms` }}
                        className={`touch-none cursor-grab active:cursor-grabbing btn-squishy animate-shelf-pop relative select-none ${
                          isShaking ? 'animate-damped-shake' : ''
                        } ${isHintTarget ? 'ring-4 ring-[#E9C46A]' : ''} ${
                          isBeingDragged ? 'opacity-35 scale-95' : ''
                        } flex flex-col items-center justify-center gap-1 min-w-[76px] sm:min-w-[116px] px-2 py-2 sm:px-3.5 sm:py-2.5 rounded-2xl bg-[#FDF6E9] text-[#1B3B4B]`}
                      >
                        {isShaking && (
                          <span className="absolute -top-2.5 -left-2.5">
                            <CrossMarkSvg className="w-6 h-6 sm:w-7 sm:h-7" />
                          </span>
                        )}

                        <div
                          className="w-11 h-11 sm:w-16 sm:h-16 rounded-xl border-[2.5px] border-[#1B3B4B] flex items-center justify-center pointer-events-none"
                          style={{ backgroundColor: item.buttonBg }}
                        >
                          <ItemIconSvg item={itemId} className="w-9 h-9 sm:w-13 sm:h-13" />
                        </div>
                        <span className="text-[11px] sm:text-sm font-extrabold whitespace-nowrap pointer-events-none">
                          {item.labelFa}
                        </span>
                      </button>
                    );
                  })}
                </div>
                <span className="text-[10px] sm:text-xs font-extrabold text-[#FDF6E9] drop-shadow-[0_1px_0_#1B3B4B]">
                  خوراکیِ درست رو بکش روی سینی (یا بزن روش)
                </span>
              </div>

              {/* Customer's Interactive Wooden Serving Tray Drop-Zone (Left in RTL, directly below Customer!) */}
              <div
                ref={trayDropRef}
                data-testid="customer-serving-tray"
                className={`shrink-0 w-[108px] h-[94px] sm:w-[154px] sm:h-[132px] rounded-3xl border-[3px] border-dashed flex flex-col items-center justify-center gap-1 p-2 transition-all duration-150 ${
                  isOverTray
                    ? 'bg-[#E9C46A]/65 border-[#1B3B4B] ring-4 ring-[#E9C46A] scale-105'
                    : 'bg-[#FDF6E9]/80 border-[#1B3B4B]/70 shadow-[inset_0_4px_0_rgba(27,59,75,0.12)]'
                }`}
              >
                <svg viewBox="0 0 88 50" className="w-16 h-9 sm:w-22 sm:h-12" aria-hidden="true">
                  <g stroke="#1B3B4B" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 22 H80 L72 42 H16 Z" fill="#D99B66" />
                    <ellipse cx="44" cy="22" rx="36" ry="9" fill="#FDF6E9" />
                    <path d="M2 20 Q8 16 12 22" fill="none" strokeWidth="3.2" />
                    <path d="M86 20 Q80 16 76 22" fill="none" strokeWidth="3.2" />
                  </g>
                </svg>
                <span className="text-[11px] sm:text-sm font-black text-[#1B3B4B] text-center leading-tight">
                  {isOverTray ? 'ولش کن اینجا!' : `سینیِ ${customer.nameFa}`}
                </span>
              </div>
            </div>
          )}

          {/* Floating Lifted Treat Card while Dragging in Stage 1 */}
          {activeDrag?.moved && (
            <div
              className="pointer-events-none fixed z-50 flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-2xl bg-[#FDF6E9] border-[3px] border-[#1B3B4B] shadow-[0_10px_0_rgba(27,59,75,0.32)]"
              style={{
                left: activeDrag.x,
                top: activeDrag.y,
                transform: 'translate(-50%, -50%) scale(1.12) rotate(-5deg)',
              }}
            >
              <div
                className="w-14 h-14 rounded-xl border-[2.5px] border-[#1B3B4B] flex items-center justify-center"
                style={{ backgroundColor: ITEMS[activeDrag.itemId].buttonBg }}
              >
                <ItemIconSvg item={activeDrag.itemId} className="w-12 h-12" />
              </div>
              <span className="text-xs font-black text-[#1B3B4B] whitespace-nowrap">
                {ITEMS[activeDrag.itemId].labelFa}
              </span>
            </div>
          )}

          {/* ---------- STAGE 2: COUNTABLE PATTERN PREDICTION TRAY (REGRESSION) ---------- */}
          {state.phase === 'regress' && (
            <div className="w-full flex flex-row items-center justify-center gap-2 sm:gap-7 animate-shelf-pop">
              {/* Countable Physical Treats Tray */}
              <div className="shrink-0">
                <CountableOrderTraySvg
                  item={activeItem}
                  count={state.count}
                  targetCount={customer.targetCount}
                  showTargetGuide={state.showTargetGuide}
                  overflowTrigger={overflowTrigger}
                  errorShakeTrigger={errorShakeTrigger}
                  className="w-[132px] h-[102px] sm:w-60 sm:h-44"
                />
              </div>

              {/* Countable Controls (+ اضافه کن / - کم کن / 1..10 Seashell Slider) + Serve CTA */}
              <div className="flex-1 min-w-0 max-w-[235px] sm:max-w-sm flex flex-col items-center gap-1.5 sm:gap-2.5">
                <SeashellSlider
                  count={state.count}
                  unitFa={activeItem.unitFa}
                  accentColor={activeItem.liquidColor}
                  onChange={handleCountChange}
                  showGuidePulse={isFirstCustomerHint}
                  onGazeShift={(normX) =>
                    setDelfiGazeOverride({
                      x: normX * 2.2,
                      y: 1.8,
                    })
                  }
                />

                <button
                  type="button"
                  onClick={handleServeOrder}
                  className="btn-squishy px-5 sm:px-9 py-1.5 sm:py-2.5 rounded-xl sm:rounded-2xl bg-[#E76F51] text-[#FDF6E9] text-sm sm:text-xl font-black whitespace-nowrap"
                >
                  بده به مشتری!
                </button>
              </div>
            </div>
          )}

          {/* ---------- CONCRETE DYNAMIC ROUND COMPARISON CARD ---------- */}
          {state.phase === 'round_summary' && state.lastRegressionResult && (
            <div className="w-full flex items-center justify-center gap-2.5 sm:gap-8 animate-shelf-pop">
              <div className="shrink-0 hidden sm:block">
                <CountableOrderTraySvg
                  item={activeItem}
                  count={state.count}
                  targetCount={customer.targetCount}
                  showTargetGuide={state.showTargetGuide}
                  overflowTrigger={0}
                  errorShakeTrigger={0}
                  className="w-36 h-28 sm:w-52 sm:h-40"
                />
              </div>

              <div className="flex flex-col items-center gap-1.5 sm:gap-2.5 px-4 py-2 sm:px-6 sm:py-3.5 rounded-3xl bg-[#FDF6E9] border-[3px] border-[#1B3B4B] shadow-[0_5px_0_#1B3B4B]">
                <div
                  className="flex items-center gap-1.5"
                  aria-label={`${state.lastRoundStars} ستاره از ۳`}
                >
                  {[1, 2, 3].map((idx) => (
                    <StarSvg
                      key={idx}
                      filled={idx <= state.lastRoundStars}
                      className="w-7 h-7 sm:w-8 sm:h-8"
                    />
                  ))}
                </div>

                <div className="flex flex-col gap-1 text-xs sm:text-base font-bold text-[#1B3B4B]">
                  <div className="flex items-center gap-2">
                    <CheckIconSvg className="w-5 h-5 shrink-0" />
                    <span>
                      طبقه‌بندی (اسم) ←{' '}
                      <strong className="font-black text-[#2A9D8F]">
                        {activeItem.labelFa}
                      </strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckIconSvg className="w-5 h-5 shrink-0" />
                    <span>
                      رگرسیون (عدد) ←{' '}
                      <strong className="font-black text-[#E76F51] tabular-nums">
                        {toPersianDigits(state.lastRegressionResult.guessedCount)} {activeItem.unitFa}
                      </strong>
                      {state.lastRegressionResult.error > 0 && (
                        <span className="text-xs sm:text-sm font-bold text-[#1B3B4B]/75 mr-1.5">
                          (الگو: {toPersianDigits(state.lastRegressionResult.targetCount)})
                        </span>
                      )}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleNextCustomer}
                  className="btn-squishy mt-0.5 px-6 py-2 rounded-2xl bg-[#2A9D8F] text-[#FDF6E9] text-sm sm:text-lg font-black whitespace-nowrap"
                >
                  {isLastCustomer ? 'بازی ۲: دسته‌بندی یا پیش‌بینی؟' : 'مشتری بعدی'}
                </button>
              </div>
            </div>
          )}

          {/* ---------- GAME 2 GAMIFIED FINALE: UNCLE OCTOPUS'S SORTING BENCH (6 CONTRAST PAIRS!) ---------- */}
          {state.phase === 'quiz' && (
            <SortingFinaleGame
              currentQuiz={currentQuiz}
              quizIndex={state.quizIndex}
              quizStreak={state.quizStreak}
              wrongChoice={wrongQuizShake}
              onAnswer={handleAnswerQuiz}
              onGazeShift={(normX) =>
                setDelfiGazeOverride(normX === 0 ? null : { x: normX, y: 1.6 })
              }
            />
          )}

          {/* ---------- VICTORY SCREEN (Uncle Octopus Recovered + Pattern Detective Badge!) ---------- */}
          {state.phase === 'victory' && (
            <div className="flex flex-col items-center justify-center gap-2 sm:gap-2.5 px-5 py-3 sm:px-9 sm:py-4 rounded-3xl bg-[#FDF6E9] border-[3.5px] border-[#1B3B4B] shadow-[0_6px_0_#1B3B4B] animate-shelf-pop">
              <div className="flex items-center gap-2">
                <h1 className="text-lg sm:text-2xl font-black text-[#1B3B4B]">
                  عمو اختاپوس خوب شد!
                </h1>
                <span className="px-2.5 py-0.5 rounded-xl bg-[#E9C46A] border-2 border-[#1B3B4B] text-[11px] sm:text-xs font-black text-[#1B3B4B]">
                  نشانِ کارآگاهِ الگوها
                </span>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((idx) => (
                    <StarSvg
                      key={idx}
                      filled={state.totalStars >= idx * 3 - 1}
                      className="w-6 h-6 sm:w-8 sm:h-8"
                    />
                  ))}
                </div>
                <span className="text-base sm:text-xl font-black text-[#E76F51] tabular-nums">
                  {toPersianDigits(state.totalStars)} / {toPersianDigits(CUSTOMERS.length * 3)}
                </span>
              </div>

              <div className="px-3 py-1 rounded-xl bg-[#6EC5B8]/25 border-2 border-[#1B3B4B]/20 text-[11px] sm:text-sm font-extrabold text-[#1B3B4B] text-center">
                دسته‌بندی = اسمِ گروه &nbsp;|&nbsp; رگرسیون = پیش‌بینیِ عدد
              </div>

              <button
                type="button"
                data-start="true"
                onClick={handleStart}
                className="btn-squishy px-7 py-2 rounded-2xl bg-[#E76F51] text-[#FDF6E9] text-base sm:text-xl font-black whitespace-nowrap"
              >
                بازیِ دوباره
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
