import React, { useEffect, useState } from 'react';
import { toPersianDigits, type ShopItem } from '../game/customers';

const INK = '#1B3B4B';

interface CountableOrderTraySvgProps {
  item: ShopItem;
  count: number; // 1..10
  targetCount: number; // 1..10
  showTargetGuide: boolean;
  overflowTrigger: number;
  errorShakeTrigger: number;
  className?: string;
}

/** Coordinates for 10 neatly arranged countable items (2 rows of 5 for effortless child subitizing!) */
const ICECREAM_SLOTS = [
  { x: 46, y: 78 },
  { x: 86, y: 78 },
  { x: 126, y: 78 },
  { x: 166, y: 78 },
  { x: 206, y: 78 },
  { x: 46, y: 142 },
  { x: 86, y: 142 },
  { x: 126, y: 142 },
  { x: 166, y: 142 },
  { x: 206, y: 142 },
];

const MEATBALL_SLOTS = [
  { x: 64, y: 92 },
  { x: 96, y: 88 },
  { x: 128, y: 90 },
  { x: 160, y: 88 },
  { x: 192, y: 92 },
  { x: 74, y: 118 },
  { x: 104, y: 122 },
  { x: 134, y: 120 },
  { x: 164, y: 122 },
  { x: 184, y: 116 },
];

const FIREFLY_SLOTS = [
  { x: 72, y: 78 },
  { x: 102, y: 70 },
  { x: 132, y: 76 },
  { x: 162, y: 72 },
  { x: 184, y: 82 },
  { x: 76, y: 118 },
  { x: 106, y: 112 },
  { x: 136, y: 120 },
  { x: 164, y: 114 },
  { x: 180, y: 128 },
];

function MiniIceCreamCone({
  x,
  y,
  ghost = false,
  extraHighlight = false,
}: {
  x: number;
  y: number;
  ghost?: boolean;
  extraHighlight?: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g className={ghost ? '' : 'animate-treat-pop'}>
        {extraHighlight && (
          <circle cx="0" cy="-6" r="22" fill="none" stroke="#E76F51" strokeWidth="3" strokeDasharray="5 4" />
        )}
        <g
          stroke={ghost ? '#B57642' : INK}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={ghost ? '4 4' : undefined}
          opacity={ghost ? 0.55 : 1}
        >
          {/* Waffle cone */}
          <path d="M-11 -2 L0 23 L11 -2 Z" fill={ghost ? 'none' : '#D99B66'} />
          {/* Aqua scoop */}
          <circle cx="0" cy="-8" r="12" fill={ghost ? 'none' : '#6EC5B8'} />
          {/* Creamy top swirl */}
          <circle cx="0" cy="-16" r="8" fill={ghost ? 'none' : '#FDF6E9'} />
          {!ghost && <circle cx="0" cy="-24" r="3.4" fill="#E76F51" />}
        </g>
      </g>
    </g>
  );
}

function MiniSoupMeatball({
  x,
  y,
  ghost = false,
  extraHighlight = false,
}: {
  x: number;
  y: number;
  ghost?: boolean;
  extraHighlight?: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g className={ghost ? '' : 'animate-treat-pop'}>
        {extraHighlight && (
          <circle cx="0" cy="0" r="16" fill="none" stroke="#FDF6E9" strokeWidth="3" strokeDasharray="4 4" />
        )}
        <g
          stroke={ghost ? '#FDF6E9' : INK}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={ghost ? '4 4' : undefined}
          opacity={ghost ? 0.65 : 1}
        >
          <circle cx="0" cy="0" r="12" fill={ghost ? 'none' : '#E76F51'} />
          {!ghost && (
            <>
              <circle cx="-3.5" cy="-3.5" r="3" fill="#F4A261" stroke="none" />
              <circle cx="3" cy="2" r="2" fill="#E9C46A" stroke="none" />
            </>
          )}
        </g>
      </g>
    </g>
  );
}

function MiniFirefly({
  x,
  y,
  idx,
  ghost = false,
  extraHighlight = false,
}: {
  x: number;
  y: number;
  idx: number;
  ghost?: boolean;
  extraHighlight?: boolean;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <g className={ghost ? '' : 'animate-treat-pop'}>
        {extraHighlight && (
          <circle cx="0" cy="0" r="17" fill="none" stroke="#E76F51" strokeWidth="3" strokeDasharray="4 4" />
        )}
        {!ghost && <circle cx="0" cy="0" r="14" fill="#E9C46A" opacity="0.38" />}
        <g
          stroke={ghost ? '#B57642' : INK}
          strokeWidth="2.3"
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray={ghost ? '3 3' : undefined}
          opacity={ghost ? 0.55 : 1}
        >
          {/* Little flutter wings */}
          <ellipse
            cx="-8"
            cy="-5"
            rx="6"
            ry="3.6"
            transform={`rotate(${idx % 2 === 0 ? -24 : -14} -8 -5)`}
            fill={ghost ? 'none' : '#FDF6E9'}
          />
          <ellipse
            cx="8"
            cy="-5"
            rx="6"
            ry="3.6"
            transform={`rotate(${idx % 2 === 0 ? 24 : 14} 8 -5)`}
            fill={ghost ? 'none' : '#FDF6E9'}
          />
          {/* Glowing firefly body */}
          <circle cx="0" cy="1" r="8" fill={ghost ? 'none' : '#E9C46A'} />
          {!ghost && <circle cx="-2.5" cy="-1.5" r="2.2" fill="#FDF6E9" stroke="none" />}
        </g>
      </g>
    </g>
  );
}

/**
 * Playful Toca-Boca Countable Order Tray (1..10):
 * Shows real, countable physical treats (Sea Ice Cream Cones, Soup Meatballs, or Glowing Fireflies)
 * popping in one-by-one so children count joyfully by eye & ear instead of reading a dry beaker!
 */
export function CountableOrderTraySvg({
  item,
  count,
  targetCount,
  showTargetGuide,
  overflowTrigger,
  errorShakeTrigger,
  className = 'w-44 h-36 sm:w-60 sm:h-44',
}: CountableOrderTraySvgProps) {
  const [shaking, setShaking] = useState(false);
  const [showOverflowBurst, setShowOverflowBurst] = useState(false);

  useEffect(() => {
    if (overflowTrigger <= 0) return;
    setShaking(true);
    setShowOverflowBurst(true);
    const t1 = window.setTimeout(() => setShaking(false), 440);
    const t2 = window.setTimeout(() => setShowOverflowBurst(false), 780);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [overflowTrigger]);

  useEffect(() => {
    if (errorShakeTrigger <= 0) return;
    setShaking(true);
    const t = window.setTimeout(() => setShaking(false), 400);
    return () => window.clearTimeout(t);
  }, [errorShakeTrigger]);

  const clampedCount = Math.max(0, Math.min(10, Math.round(count)));
  const maxVisibleSlots = showTargetGuide
    ? Math.max(clampedCount, targetCount)
    : clampedCount;

  return (
    <div
      className={`relative inline-flex items-center justify-center ${shaking ? 'animate-damped-shake' : ''}`}
      data-testid="countable-order-tray"
    >
      <svg
        viewBox="0 0 252 192"
        className={className}
        aria-label={`سینی ${item.labelFa} با ${toPersianDigits(clampedCount)} ${item.unitFa}`}
      >
        {/* Soft painted tray contact shadow */}
        <ellipse cx="126" cy="176" rx="102" ry="11" fill="#B57642" opacity="0.45" />

        {/* Comical Overflow Burst Drops when kid serves way too many! */}
        {showOverflowBurst && (
          <g stroke={INK} strokeWidth="2.5">
            <circle cx="44" cy="28" r="9" fill={item.liquidColor} />
            <circle cx="126" cy="16" r="11" fill={item.liquidWaveBack} />
            <circle cx="208" cy="28" r="9" fill={item.liquidColor} />
            <circle cx="78" cy="20" r="6" fill="#E9C46A" />
            <circle cx="174" cy="20" r="6" fill="#E9C46A" />
          </g>
        )}

        {/* ==================== 1. SEA ICE CREAM STAND (بستنیِ دریایی) ==================== */}
        {item.id === 'icecream' && (
          <g>
            {/* Cream serving board */}
            <rect
              x="16"
              y="26"
              width="220"
              height="148"
              rx="24"
              fill="#FDF6E9"
              stroke={INK}
              strokeWidth="3.2"
            />
            {/* Two wooden cone-holder shelves */}
            <rect x="28" y="88" width="196" height="12" rx="6" fill="#D99B66" stroke={INK} strokeWidth="2.8" />
            <rect x="28" y="152" width="196" height="12" rx="6" fill="#D99B66" stroke={INK} strokeWidth="2.8" />

            {ICECREAM_SLOTS.slice(0, maxVisibleSlots).map((slot, idx) => {
              const isGhost = showTargetGuide && idx >= clampedCount && idx < targetCount;
              const isExtra = showTargetGuide && idx >= targetCount && idx < clampedCount;
              return (
                <MiniIceCreamCone
                  key={idx}
                  x={slot.x}
                  y={slot.y}
                  ghost={isGhost}
                  extraHighlight={isExtra}
                />
              );
            })}
          </g>
        )}

        {/* ==================== 2. STEAMING SOUP BOWL (سوپِ داغ + کوفته‌ها) ==================== */}
        {item.id === 'soup' && (
          <g>
            {/* Warm steam curls */}
            <path d="M88 32 C84 22 92 18 88 10" fill="none" stroke="#E76F51" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M126 26 C122 16 130 12 126 4" fill="none" stroke="#F4A261" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M164 32 C160 22 168 18 164 10" fill="none" stroke="#E76F51" strokeWidth="3.2" strokeLinecap="round" />

            {/* Big ceramic bowl base */}
            <path
              d="M28 96 H224 C222 146 184 174 126 174 C68 174 30 146 28 96 Z"
              fill="#2A9D8F"
              stroke={INK}
              strokeWidth="3.4"
              strokeLinejoin="round"
            />
            {/* Decorative cream wave stripe on bowl */}
            <path
              d="M52 138 Q126 152 200 138"
              fill="none"
              stroke="#FDF6E9"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Wide oval soup surface */}
            <ellipse
              cx="126"
              cy="98"
              rx="98"
              ry="42"
              fill="#F4A261"
              stroke={INK}
              strokeWidth="3.4"
            />
            <ellipse cx="126" cy="100" rx="88" ry="34" fill="#E9C46A" opacity="0.6" />

            {/* Countable Soup Meatballs */}
            {MEATBALL_SLOTS.slice(0, maxVisibleSlots).map((slot, idx) => {
              const isGhost = showTargetGuide && idx >= clampedCount && idx < targetCount;
              const isExtra = showTargetGuide && idx >= targetCount && idx < clampedCount;
              return (
                <MiniSoupMeatball
                  key={idx}
                  x={slot.x}
                  y={slot.y}
                  ghost={isGhost}
                  extraHighlight={isExtra}
                />
              );
            })}
          </g>
        )}

        {/* ==================== 3. GLOWING FIREFLY LANTERN JAR (چراغِ شب‌تاب) ==================== */}
        {item.id === 'lantern' && (
          <g>
            {/* Lantern handle */}
            <path
              d="M96 26 C96 10 156 10 156 26"
              fill="none"
              stroke={INK}
              strokeWidth="3.4"
              strokeLinecap="round"
            />
            {/* Glass jar body */}
            <rect
              x="44"
              y="38"
              width="164"
              height="128"
              rx="32"
              fill="#1B3B4B"
              fillOpacity="0.9"
              stroke={INK}
              strokeWidth="3.4"
            />
            {/* Soft warm glow inside scales with firefly count */}
            <ellipse
              cx="126"
              cy="102"
              rx="66"
              ry="48"
              fill="#E9C46A"
              opacity={0.12 + (clampedCount / 10) * 0.25}
            />
            {/* Glass shine */}
            <path d="M58 64 V134" stroke="#FDF6E9" strokeWidth="4.5" strokeLinecap="round" opacity="0.35" />

            {/* Countable Glowing Fireflies */}
            {FIREFLY_SLOTS.slice(0, maxVisibleSlots).map((slot, idx) => {
              const isGhost = showTargetGuide && idx >= clampedCount && idx < targetCount;
              const isExtra = showTargetGuide && idx >= targetCount && idx < clampedCount;
              return (
                <MiniFirefly
                  key={idx}
                  x={slot.x}
                  y={slot.y}
                  idx={idx}
                  ghost={isGhost}
                  extraHighlight={isExtra}
                />
              );
            })}

            {/* Wooden lantern cap & base */}
            <rect x="74" y="24" width="104" height="18" rx="8" fill="#D99B66" stroke={INK} strokeWidth="3.2" />
            <rect x="64" y="160" width="124" height="14" rx="7" fill="#B57642" stroke={INK} strokeWidth="3.2" />
          </g>
        )}
      </svg>
    </div>
  );
}
