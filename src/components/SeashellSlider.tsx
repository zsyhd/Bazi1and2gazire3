import React, { useRef } from 'react';
import { MAX_COUNT, MIN_COUNT, toPersianDigits } from '../game/customers';
import { SeashellThumbSvg } from './SvgIcons';

interface SeashellSliderProps {
  count: number; // 1..10
  unitFa: string; // e.g. 'بستنی' | 'کوفته' | 'شب‌تاب'
  accentColor: string;
  onChange: (nextCount: number) => void;
  onGazeShift?: (normX: number) => void;
  disabled?: boolean;
  showGuidePulse?: boolean;
}

/**
 * Playful 1..10 Countable Control:
 * - Chunky "+ اضافه کن" button
 * - Big live Persian readout ("۸ بستنی" / "۶ کوفته" / "۴ شب‌تاب")
 * - Compact "- کم کن" button
 * - Tactile 1..10 Seashell Slider underneath
 */
export function SeashellSlider({
  count,
  unitFa,
  accentColor,
  onChange,
  onGazeShift,
  disabled = false,
  showGuidePulse = false,
}: SeashellSliderProps) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);
  const countRef = useRef(count);
  countRef.current = count;

  const stepCount = (delta: number) => {
    if (disabled) return;
    const next = Math.max(MIN_COUNT, Math.min(MAX_COUNT, countRef.current + delta));
    if (next !== countRef.current) {
      onChange(next);
      onGazeShift?.(((next - MIN_COUNT) / (MAX_COUNT - MIN_COUNT)) * 2 - 1);
    }
  };

  const updateFromClientX = (clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    const nextCount = Math.round(MIN_COUNT + ratio * (MAX_COUNT - MIN_COUNT));
    if (nextCount !== countRef.current) {
      onChange(nextCount);
    }
    onGazeShift?.(ratio * 2 - 1);
  };

  const handleTrackPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (disabled) return;
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handleTrackPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || disabled) return;
    updateFromClientX(e.clientX);
  };

  const handleTrackPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const handleTrackKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (disabled) return;
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault();
      stepCount(1);
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault();
      stepCount(-1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      onChange(MIN_COUNT);
    } else if (e.key === 'End') {
      e.preventDefault();
      onChange(MAX_COUNT);
    }
  };

  const thumbPercent = ((count - MIN_COUNT) / (MAX_COUNT - MIN_COUNT)) * 100;

  return (
    <div className="w-full max-w-[235px] sm:max-w-sm px-0.5 sm:px-1 select-none touch-none flex flex-col gap-1 sm:gap-1.5">
      {/* Countable Add / Live Count / Subtract Row */}
      <div dir="rtl" className="flex items-center justify-between gap-1 sm:gap-2">
        <button
          type="button"
          data-testid="pour-plus-btn"
          aria-label={`اضافه کردن یک ${unitFa}`}
          disabled={disabled || count >= MAX_COUNT}
          onClick={() => stepCount(1)}
          className={`btn-squishy px-2 sm:px-4 py-1 sm:py-2 rounded-xl sm:rounded-2xl bg-[#2A9D8F] text-[#FDF6E9] text-xs sm:text-base font-black whitespace-nowrap disabled:opacity-45 ${
            showGuidePulse ? 'ring-4 ring-[#E9C46A]' : ''
          }`}
        >
          + اضافه کن
        </button>

        <div
          data-testid="live-slider-number"
          className="px-2 sm:px-4 py-0.5 sm:py-1 rounded-xl sm:rounded-2xl bg-[#FDF6E9] border-[2.5px] border-[#1B3B4B] shadow-[0_2px_0_#1B3B4B] text-sm sm:text-xl font-black text-[#1B3B4B] tabular-nums whitespace-nowrap"
        >
          {toPersianDigits(count)} {unitFa}
        </div>

        <button
          type="button"
          data-testid="pour-minus-btn"
          aria-label={`کم کردن یک ${unitFa}`}
          disabled={disabled || count <= MIN_COUNT}
          onClick={() => stepCount(-1)}
          className="btn-squishy px-2 sm:px-3.5 py-1 sm:py-2 rounded-xl sm:rounded-2xl bg-[#FDF6E9] text-[#1B3B4B] text-[11px] sm:text-sm font-extrabold whitespace-nowrap disabled:opacity-45"
        >
          - کم کن
        </button>
      </div>

      {/* Tactile 1..10 Seashell Slider */}
      <div dir="ltr" className="px-1">
        <div
          ref={trackRef}
          role="slider"
          tabIndex={disabled ? -1 : 0}
          aria-label={`تنظیم تعداد ${unitFa}`}
          aria-valuemin={MIN_COUNT}
          aria-valuemax={MAX_COUNT}
          aria-valuenow={count}
          onPointerDown={handleTrackPointerDown}
          onPointerMove={handleTrackPointerMove}
          onPointerUp={handleTrackPointerUp}
          onPointerCancel={handleTrackPointerUp}
          onKeyDown={handleTrackKeyDown}
          className="relative h-9 sm:h-11 flex items-center cursor-pointer focus-visible:outline-none group"
        >
          {/* Wooden grooved track */}
          <div className="relative w-full h-4 sm:h-4.5 rounded-full bg-[#FDF6E9] border-[3px] border-[#1B3B4B] overflow-hidden shadow-[inset_0_3px_0_rgba(27,59,75,0.14)]">
            <div
              className="h-full transition-[width] duration-75"
              style={{
                width: `${Math.max(7, thumbPercent)}%`,
                backgroundColor: accentColor,
              }}
            />
            {/* 1..10 discrete tick notches */}
            <div className="absolute inset-0 flex justify-between px-2.5 items-center pointer-events-none">
              {[2, 3, 4, 5, 6, 7, 8, 9].map((tick) => (
                <span
                  key={tick}
                  className={`w-0.5 rounded-full bg-[#1B3B4B] ${
                    tick === 5 ? 'h-2.5 opacity-45' : 'h-1.5 opacity-22'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Chunky Seashell Drag Thumb */}
          <div
            className={`absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center transition-transform duration-100 group-active:scale-110 group-focus-visible:ring-4 group-focus-visible:ring-[#E76F51] rounded-full ${
              showGuidePulse ? 'ring-4 ring-[#E9C46A]' : ''
            }`}
            style={{ left: `${thumbPercent}%` }}
          >
            <SeashellThumbSvg className="w-9 h-9 sm:w-11 sm:h-11 drop-shadow-[0_3px_0_#1B3B4B]" />
          </div>
        </div>

        {/* Clean 1 · 5 · 10 markers */}
        <div className="flex items-center justify-between px-0.5 -mt-1 text-[10px] sm:text-[11px] font-extrabold text-[#1B3B4B] opacity-85">
          <span>{toPersianDigits(1)}</span>
          <span>{toPersianDigits(5)}</span>
          <span>{toPersianDigits(10)}</span>
        </div>
      </div>
    </div>
  );
}
