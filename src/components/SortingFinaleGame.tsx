import React, { useRef, useState } from 'react';
import {
  REAL_WORLD_QUIZ,
  toPersianDigits,
  type QuizAnswerType,
  type RealWorldQuizItem,
} from '../game/customers';
import {
  ClassificationBinSvg,
  RealWorldQuizIconSvg,
  RegressionScaleSvg,
} from './AiVisualsSvg';

interface SortingFinaleGameProps {
  currentQuiz: RealWorldQuizItem;
  quizIndex: number;
  quizStreak: number;
  wrongChoice: QuizAnswerType | null;
  onAnswer: (chosen: QuizAnswerType) => void;
  onGazeShift?: (normX: number) => void;
}

/**
 * Game 2 Gamified Finale ("دسته‌بندی یا پیش‌بینی؟ — میزِ مرتب‌سازیِ عمو اختاپوس"):
 * - Players DRAG the illustrated mission card into either:
 *   - Right Machine: صندوقِ برچسب‌ها (دسته‌بندی — اسمِ گروه)
 *   - Left Machine: ترازوی عددها (رگرسیون — پیش‌بینیِ عدد)
 * - Also supports direct Tap/Click on either machine for effortless accessibility on mobile & desktop!
 */
export function SortingFinaleGame({
  currentQuiz,
  quizIndex,
  quizStreak,
  wrongChoice,
  onAnswer,
  onGazeShift,
}: SortingFinaleGameProps) {
  const classifyBinRef = useRef<HTMLButtonElement | null>(null);
  const regressScaleRef = useRef<HTMLButtonElement | null>(null);

  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null);
  const [hoveredTarget, setHoveredTarget] = useState<QuizAnswerType | null>(null);
  const [celebrateTarget, setCelebrateTarget] = useState<QuizAnswerType | null>(null);

  const detectHoverTarget = (clientX: number, clientY: number): QuizAnswerType | null => {
    const pad = 26;
    const cRect = classifyBinRef.current?.getBoundingClientRect();
    if (
      cRect &&
      clientX >= cRect.left - pad &&
      clientX <= cRect.right + pad &&
      clientY >= cRect.top - pad &&
      clientY <= cRect.bottom + pad
    ) {
      return 'classification';
    }
    const rRect = regressScaleRef.current?.getBoundingClientRect();
    if (
      rRect &&
      clientX >= rRect.left - pad &&
      clientX <= rRect.right + pad &&
      clientY >= rRect.top - pad &&
      clientY <= rRect.bottom + pad
    ) {
      return 'regression';
    }
    return null;
  };

  const triggerChoice = (chosen: QuizAnswerType) => {
    if (chosen === currentQuiz.correctType) {
      setCelebrateTarget(chosen);
      window.setTimeout(() => setCelebrateTarget(null), 420);
    }
    onAnswer(chosen);
  };

  const handleCardPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragPos({ x: e.clientX, y: e.clientY });
    setHoveredTarget(detectHoverTarget(e.clientX, e.clientY));
  };

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragPos) return;
    setDragPos({ x: e.clientX, y: e.clientY });
    const target = detectHoverTarget(e.clientX, e.clientY);
    setHoveredTarget(target);
    if (target === 'classification') onGazeShift?.(1.8);
    else if (target === 'regression') onGazeShift?.(-1.8);
    else onGazeShift?.(0);
  };

  const handleCardPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragPos) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    const target = detectHoverTarget(e.clientX, e.clientY);
    setDragPos(null);
    setHoveredTarget(null);
    onGazeShift?.(0);
    if (target) {
      triggerChoice(target);
    }
  };

  return (
    <div
      key={currentQuiz.id}
      data-testid="sorting-finale-game"
      className="w-full max-w-4xl flex flex-col items-center justify-center gap-1.5 sm:gap-2.5 animate-shelf-pop select-none"
    >
      {/* Top compact progress gems + Combo Streak badge */}
      <div className="flex items-center justify-center gap-2 sm:gap-3">
        <div className="flex items-center gap-1.5" aria-label={`سوال ${quizIndex + 1} از ${REAL_WORLD_QUIZ.length}`}>
          {REAL_WORLD_QUIZ.map((q, idx) => (
            <span
              key={q.id}
              className={`h-2.5 rounded-full border-2 border-[#1B3B4B] transition-all ${
                idx === quizIndex
                  ? 'w-7 bg-[#E76F51]'
                  : idx < quizIndex
                    ? 'w-2.5 bg-[#2A9D8F]'
                    : 'w-2.5 bg-[#FDF6E9]/70'
              }`}
            />
          ))}
        </div>

        <span className="px-2.5 py-0.5 rounded-xl bg-[#FDF6E9] border-2 border-[#1B3B4B] text-[11px] sm:text-xs font-black text-[#1B3B4B]">
          موضوع: {currentQuiz.pairLabelFa}
        </span>

        {quizStreak >= 2 && (
          <span
            data-testid="quiz-streak-badge"
            className="px-2.5 py-0.5 rounded-xl bg-[#E9C46A] border-2 border-[#1B3B4B] text-[11px] sm:text-xs font-black text-[#1B3B4B] animate-shelf-pop"
          >
            زنجیره: {toPersianDigits(quizStreak)}
          </span>
        )}
      </div>

      {/* 3-Column Gamified Sorting Bench: Right = Classification Bin | Center = Draggable Card | Left = Regression Scale */}
      <div className="w-full flex items-stretch justify-center gap-2 sm:gap-5 px-1">
        {/* RIGHT MACHINE (in RTL): Classification Sorting Bin */}
        <button
          ref={classifyBinRef}
          type="button"
          data-testid="drop-classification-bin"
          onClick={() => triggerChoice('classification')}
          className={`btn-squishy flex-1 max-w-[132px] sm:max-w-[185px] flex flex-col items-center justify-center gap-0.5 sm:gap-1 p-2 sm:p-3 rounded-2xl bg-[#FDF6E9] transition-transform ${
            hoveredTarget === 'classification'
              ? 'ring-4 ring-[#E9C46A] scale-105 bg-[#E9C46A]/25'
              : ''
          } ${wrongChoice === 'classification' ? 'animate-damped-shake ring-4 ring-[#E76F51]' : ''}`}
        >
          <ClassificationBinSvg
            active={hoveredTarget === 'classification'}
            celebrate={celebrateTarget === 'classification'}
            className="w-14 h-13 sm:w-22 sm:h-20"
          />
          <span className="text-xs sm:text-base font-black text-[#1B3B4B] whitespace-nowrap">
            صندوقِ دسته‌بندی
          </span>
          <span className="text-[10px] sm:text-xs font-bold text-[#B57642] whitespace-nowrap">
            (اسمِ گروه)
          </span>
        </button>

        {/* CENTER: Draggable Real-World Mission Card */}
        <div
          data-testid="draggable-quiz-card"
          onPointerDown={handleCardPointerDown}
          onPointerMove={handleCardPointerMove}
          onPointerUp={handleCardPointerUp}
          onPointerCancel={handleCardPointerUp}
          className={`touch-none cursor-grab active:cursor-grabbing flex-[1.45] max-w-[230px] sm:max-w-[310px] flex flex-col items-center justify-center gap-1 sm:gap-1.5 px-2.5 py-2 sm:px-4 sm:py-3 rounded-3xl bg-[#FDF6E9] border-[3px] border-[#1B3B4B] shadow-[0_5px_0_#1B3B4B] transition-opacity ${
            dragPos ? 'opacity-35' : 'opacity-100'
          }`}
        >
          <RealWorldQuizIconSvg
            kind={currentQuiz.icon}
            className="w-14 h-11 sm:w-20 sm:h-16 shrink-0"
          />
          <h2 className="text-xs sm:text-lg font-black text-[#1B3B4B] text-center leading-snug">
            {currentQuiz.promptFa}
          </h2>
          <span className="text-[10px] sm:text-xs font-extrabold text-[#2A9D8F] whitespace-nowrap">
            بکش بنداز توی دستگاهِ درست!
          </span>
        </div>

        {/* LEFT MACHINE (in RTL): Regression Number Scale */}
        <button
          ref={regressScaleRef}
          type="button"
          data-testid="drop-regression-scale"
          onClick={() => triggerChoice('regression')}
          className={`btn-squishy flex-1 max-w-[132px] sm:max-w-[185px] flex flex-col items-center justify-center gap-0.5 sm:gap-1 p-2 sm:p-3 rounded-2xl bg-[#FDF6E9] transition-transform ${
            hoveredTarget === 'regression'
              ? 'ring-4 ring-[#6EC5B8] scale-105 bg-[#6EC5B8]/25'
              : ''
          } ${wrongChoice === 'regression' ? 'animate-damped-shake ring-4 ring-[#E76F51]' : ''}`}
        >
          <RegressionScaleSvg
            active={hoveredTarget === 'regression'}
            celebrate={celebrateTarget === 'regression'}
            className="w-14 h-13 sm:w-22 sm:h-20"
          />
          <span className="text-xs sm:text-base font-black text-[#1B3B4B] whitespace-nowrap">
            ترازوی رگرسیون
          </span>
          <span className="text-[10px] sm:text-xs font-bold text-[#2A9D8F] whitespace-nowrap">
            (پیش‌بینیِ عدد)
          </span>
        </button>
      </div>

      {/* Floating Lifted Card Ghost while Dragging */}
      {dragPos && (
        <div
          className="pointer-events-none fixed z-50 flex flex-col items-center justify-center gap-1 px-4 py-2.5 rounded-3xl bg-[#FDF6E9] border-[3px] border-[#1B3B4B] shadow-[0_10px_0_rgba(27,59,75,0.35)]"
          style={{
            left: dragPos.x,
            top: dragPos.y,
            transform: 'translate(-50%, -50%) scale(1.06) rotate(-3deg)',
          }}
        >
          <RealWorldQuizIconSvg kind={currentQuiz.icon} className="w-16 h-13" />
          <span className="text-xs sm:text-sm font-black text-[#1B3B4B] whitespace-nowrap">
            {currentQuiz.promptFa}
          </span>
        </div>
      )}
    </div>
  );
}
