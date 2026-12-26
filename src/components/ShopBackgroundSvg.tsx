import React from 'react';
import {
  toPersianDigits,
  type CustomerConfig,
  type ItemId,
} from '../game/customers';
import type { GamePhase } from '../game/rules';
import { FeatureGaugeSvg, MagnifierIconSvg } from './AiVisualsSvg';
import { UncleOctopusSvg, type EyeAnimState } from './CharactersSvg';

const INK = '#1B3B4B';

interface ShopBackgroundSvgProps {
  phase: GamePhase;
  customer: CustomerConfig;
  recoveryStage: number; // 0..5
  octopusEye: EyeAnimState;
  portholeHintPulse?: boolean;
}

function MiniPatternItemIcon({ item }: { item: ItemId }) {
  if (item === 'icecream') {
    return (
      <g stroke={INK} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 17 L15 31 L21 17 Z" fill="#D99B66" />
        <circle cx="15" cy="13" r="6.5" fill="#6EC5B8" />
        <circle cx="15" cy="8" r="4.5" fill="#FDF6E9" />
        <circle cx="15" cy="3.5" r="2.2" fill="#E76F51" />
      </g>
    );
  }
  if (item === 'soup') {
    return (
      <g stroke={INK} strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="15" cy="18" r="9.5" fill="#E76F51" />
        <circle cx="12" cy="15" r="2.5" fill="#F4A261" stroke="none" />
        <circle cx="18" cy="20" r="2" fill="#E9C46A" stroke="none" />
      </g>
    );
  }
  return (
    <g stroke={INK} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <ellipse cx="8.5" cy="13" rx="4.5" ry="2.6" fill="#FDF6E9" />
      <ellipse cx="21.5" cy="13" rx="4.5" ry="2.6" fill="#FDF6E9" />
      <circle cx="15" cy="18" r="7" fill="#E9C46A" />
      <circle cx="13" cy="16" r="2" fill="#FDF6E9" stroke="none" />
    </g>
  );
}

/**
 * Dynamic Living Weather Scene inside the Round Nautical Porthole Window:
 * Visually mirrors each customer's outdoor sea weather + victory rainbow!
 */
function PortholeWeatherScene({
  phase,
  customer,
}: {
  phase: GamePhase;
  customer: CustomerConfig;
}) {
  if (phase === 'victory') {
    return (
      <g>
        <rect x="22" y="22" width="184" height="184" fill="#6EC5B8" />
        <path d="M22 140 Q114 124 206 140 V206 H22 Z" fill="#2A9D8F" />
        <path d="M40 144 A74 74 0 0 1 188 144" fill="none" stroke="#E76F51" strokeWidth="11" />
        <path d="M51 144 A63 63 0 0 1 177 144" fill="none" stroke="#F4A261" strokeWidth="11" />
        <path d="M62 144 A52 52 0 0 1 166 144" fill="none" stroke="#E9C46A" strokeWidth="11" />
        <path d="M73 144 A41 41 0 0 1 155 144" fill="none" stroke="#FDF6E9" strokeWidth="9" />
        <circle cx="64" cy="64" r="5" fill="#E9C46A" />
        <circle cx="164" cy="68" r="4.5" fill="#FDF6E9" />
        <circle cx="114" cy="48" r="4" fill="#E9C46A" />
      </g>
    );
  }

  const isPlayingCustomer =
    phase === 'classify' || phase === 'regress' || phase === 'round_summary';

  if (!isPlayingCustomer) {
    return (
      <g>
        <rect x="22" y="22" width="184" height="184" fill="#2A9D8F" />
        <path d="M22 22 H206 V108 Q159 96 114 108 T22 108 Z" fill="#6EC5B8" />
        <g className="animate-caustic">
          <path d="M49 22 L79 156 L99 156 L74 22 Z" fill="#FDF6E9" opacity="0.28" />
          <path d="M109 22 L146 166 L169 166 L132 22 Z" fill="#FDF6E9" opacity="0.22" />
        </g>
        <path d="M60 206 Q50 171 64 142 Q72 171 68 206 Z" fill="#1B3B4B" opacity="0.24" />
        <path d="M166 206 Q176 166 160 134 Q152 166 158 206 Z" fill="#1B3B4B" opacity="0.22" />
      </g>
    );
  }

  if (customer.species === 'turtle') {
    return (
      <g>
        <rect x="22" y="22" width="184" height="184" fill="#2A9D8F" />
        <path d="M22 22 H206 V112 Q158 98 114 112 T22 112 Z" fill="#6EC5B8" />
        <g className="animate-caustic">
          <path d="M56 26 L88 186 L112 186 L84 26 Z" fill="#E9C46A" opacity="0.34" />
          <path d="M108 26 L152 186 L176 186 L134 26 Z" fill="#FDF6E9" opacity="0.28" />
        </g>
        <circle cx="144" cy="58" r="24" fill="#E9C46A" stroke={INK} strokeWidth="2.8" />
        <circle cx="144" cy="58" r="32" fill="#E9C46A" opacity="0.26" />
        <circle cx="76" cy="148" r="5" fill="#FDF6E9" opacity="0.68" />
        <circle cx="122" cy="116" r="6" fill="#FDF6E9" opacity="0.55" />
        <circle cx="96" cy="86" r="3.5" fill="#FDF6E9" opacity="0.7" />
      </g>
    );
  }

  if (customer.species === 'penguin') {
    return (
      <g>
        <rect x="22" y="22" width="184" height="106" fill="#6EC5B8" opacity="0.72" />
        <rect x="22" y="122" width="184" height="84" fill="#2A9D8F" />
        <path
          d="M52 134 L78 86 L108 100 L128 76 L160 134 Z"
          fill="#FDF6E9"
          stroke={INK}
          strokeWidth="3"
          strokeLinejoin="round"
        />
        <path d="M128 76 L140 134 H160 Z" fill="#6EC5B8" opacity="0.45" />
        <path d="M22 134 Q68 124 114 134 T206 134 V206 H22 Z" fill="#2A9D8F" />
        <path d="M22 134 Q68 124 114 134 T206 134" fill="none" stroke={INK} strokeWidth="2.5" />
        <g className="animate-clue-float">
          <circle cx="58" cy="54" r="4" fill="#FDF6E9" opacity="0.92" />
          <circle cx="92" cy="72" r="3.5" fill="#FDF6E9" opacity="0.88" />
          <circle cx="148" cy="56" r="4.5" fill="#FDF6E9" opacity="0.92" />
          <circle cx="172" cy="96" r="3.5" fill="#FDF6E9" opacity="0.88" />
          <circle cx="72" cy="162" r="3.5" fill="#FDF6E9" opacity="0.75" />
          <circle cx="142" cy="158" r="4" fill="#FDF6E9" opacity="0.75" />
        </g>
        <path d="M22 22 H96 Q60 56 22 94 Z" fill="#FDF6E9" opacity="0.34" />
      </g>
    );
  }

  if (customer.species === 'crab') {
    return (
      <g>
        <rect x="22" y="22" width="184" height="184" fill="#1B3B4B" />
        <path d="M22 132 Q114 120 206 132 V206 H22 Z" fill="#2A9D8F" opacity="0.28" />
        <path
          d="M144 48 C126 48 115 61 115 76 C115 92 128 103 144 103 C149 103 154 101 158 98 C145 97 136 88 136 76 C136 63 145 54 156 52 C152 49 148 48 144 48 Z"
          fill="#E9C46A"
          stroke={INK}
          strokeWidth="2.4"
        />
        <circle cx="64" cy="64" r="3.5" fill="#E9C46A" />
        <circle cx="88" cy="48" r="2.6" fill="#FDF6E9" />
        <circle cx="78" cy="92" r="2.8" fill="#E9C46A" opacity="0.85" />
        <circle cx="174" cy="78" r="2.5" fill="#FDF6E9" />
        <path d="M22 206 L46 146 L84 166 L114 148 L150 170 L182 144 L206 206 Z" fill="#1B3B4B" stroke="#2A9D8F" strokeWidth="2" />
        <circle cx="68" cy="156" r="4" fill="#E9C46A" opacity="0.92" />
        <circle cx="136" cy="144" r="3.8" fill="#E9C46A" opacity="0.88" />
        <circle cx="106" cy="176" r="3.2" fill="#F4A261" opacity="0.88" />
      </g>
    );
  }

  if (customer.species === 'seahorse') {
    return (
      <g>
        <rect x="22" y="22" width="184" height="184" fill="#2A9D8F" />
        <path d="M22 22 H206 V118 Q154 106 114 122 T22 118 Z" fill="#6EC5B8" opacity="0.82" />
        <path d="M22 146 Q74 134 114 148 T206 144 V206 H22 Z" fill="#1B3B4B" opacity="0.28" />
        <path
          d="M42 26 L54 74 L66 28 L80 62 L92 24 L108 82 L122 24 L138 66 L152 26 L168 72 L182 28 Z"
          fill="#FDF6E9"
          stroke={INK}
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <g className="animate-clue-float">
          <circle cx="52" cy="96" r="4.2" fill="#FDF6E9" opacity="0.94" />
          <circle cx="82" cy="128" r="3.8" fill="#FDF6E9" opacity="0.92" />
          <circle cx="114" cy="108" r="4.5" fill="#FDF6E9" opacity="0.94" />
          <circle cx="144" cy="94" r="4" fill="#FDF6E9" opacity="0.92" />
          <circle cx="170" cy="126" r="3.8" fill="#FDF6E9" opacity="0.92" />
          <circle cx="68" cy="164" r="3.5" fill="#FDF6E9" opacity="0.86" />
          <circle cx="136" cy="162" r="4" fill="#FDF6E9" opacity="0.86" />
        </g>
      </g>
    );
  }

  // Round 5 (Little Whale): Peak Summer Heat 40°
  return (
    <g>
      <rect x="22" y="22" width="184" height="184" fill="#2A9D8F" />
      <path d="M22 22 H206 V126 Q158 112 114 126 T22 126 Z" fill="#6EC5B8" />
      <g className="animate-caustic">
        <path d="M40 24 L82 192 L114 192 L74 24 Z" fill="#E9C46A" opacity="0.42" />
        <path d="M98 24 L148 192 L180 192 L132 24 Z" fill="#F4A261" opacity="0.32" />
      </g>
      <circle cx="114" cy="64" r="34" fill="#E9C46A" opacity="0.32" />
      <circle cx="114" cy="64" r="24" fill="#F4A261" stroke={INK} strokeWidth="2.8" />
      <circle cx="114" cy="64" r="16" fill="#E9C46A" />
      <path
        d="M44 206 C42 178 52 162 60 176 C64 160 76 164 74 184 C82 174 90 184 86 206 Z"
        fill="#E76F51"
        stroke={INK}
        strokeWidth="2.5"
      />
      <path
        d="M142 206 C138 182 148 168 156 178 C162 158 176 164 174 186 C182 176 190 188 186 206 Z"
        fill="#F4A261"
        stroke={INK}
        strokeWidth="2.5"
      />
    </g>
  );
}

/**
 * Full-bleed Storybook Gouache Shop Stall Interior:
 * - Scalloped Coral & Cream Coastal Stall Awning along the top!
 * - Dynamic Weather Porthole + Wall-Mounted Thermometer / Night Clock on right wall
 * - Wooden Wall Signboard (Stage 1: Category Rules | Stage 2: 4 Clipped "اگه ..." Pattern Polaroids)
 * - Cozy Back-Left Recovery Corner: Uncle Octopus + Healing Soup Pot
 */
export function ShopBackgroundSvg({
  phase,
  customer,
  recoveryStage,
  octopusEye,
  portholeHintPulse = false,
}: ShopBackgroundSvgProps) {
  const showPatternBoard = phase === 'regress' || phase === 'round_summary';
  const showWallGauge =
    phase === 'classify' || phase === 'regress' || phase === 'round_summary';
  const soupFillRatio = recoveryStage / 5;
  const patternRevealed = phase === 'round_summary';

  return (
    <div className="relative w-full h-full overflow-hidden" aria-hidden="true">
      {/* 1. Painted Cream Shop Wall + Wainscoting + Scalloped Coastal Stall Awning */}
      <svg
        viewBox="0 0 1200 440"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full block"
      >
        <rect x="0" y="0" width="1200" height="440" fill="#FDF6E9" />

        {/* Subtle vertical timber wall planks */}
        <g opacity="0.14" stroke="#B57642" strokeWidth="2">
          <line x1="120" y1="0" x2="120" y2="440" />
          <line x1="260" y1="0" x2="260" y2="440" />
          <line x1="400" y1="0" x2="400" y2="440" />
          <line x1="540" y1="0" x2="540" y2="440" />
          <line x1="680" y1="0" x2="680" y2="440" />
          <line x1="820" y1="0" x2="820" y2="440" />
          <line x1="960" y1="0" x2="960" y2="440" />
          <line x1="1100" y1="0" x2="1100" y2="440" />
        </g>

        {/* Warm wooden wainscoting behind the stall */}
        <rect x="0" y="328" width="1200" height="112" fill="#D99B66" opacity="0.26" />
        <line x1="0" y1="328" x2="1200" y2="328" stroke="#B57642" strokeWidth="4" opacity="0.55" />

        {/* Scalloped Coral & Cream Shop Stall Awning across the top! */}
        <g stroke={INK} strokeWidth="2.8" strokeLinejoin="round">
          {Array.from({ length: 12 }, (_, idx) => {
            const x = idx * 100;
            const isCoral = idx % 2 === 0;
            return (
              <path
                key={idx}
                d={`M ${x} 0 H ${x + 100} V 16 C ${x + 100} 30 ${x + 76} 34 ${x + 50} 34 C ${x + 24} 34 ${x} 30 ${x} 16 Z`}
                fill={isCoral ? '#E76F51' : '#FDF6E9'}
              />
            );
          })}
        </g>
      </svg>

      {/* 2. Top Wall Elements: Right Wall Weather Station (Porthole + Mounted Gauge) & Center Wooden Signboard */}
      <div className="absolute inset-x-0 top-1 sm:top-2 flex items-start justify-between px-2.5 sm:px-8 pt-2 sm:pt-3 pointer-events-none">
        {/* Right-side in RTL: Living Weather Porthole Window + Wall-Mounted Thermometer / Night Clock */}
        <div className="shrink-0 flex flex-col items-center gap-0.5 sm:gap-1.5 w-20 sm:w-40 md:w-44 mt-1.5 sm:mt-2 z-[6]">
          <div
            className={`rounded-full transition-all duration-200 ${
              portholeHintPulse ? 'ring-4 ring-[#E9C46A] scale-105' : ''
            }`}
          >
            <svg
              viewBox="0 0 228 228"
              className="w-20 sm:w-40 md:w-44 h-auto block"
              data-testid="weather-porthole"
            >
              <defs>
                <clipPath id="porthole-ocean-clip">
                  <circle cx="114" cy="114" r="88" />
                </clipPath>
              </defs>

              <g>
                <circle cx="114" cy="114" r="104" fill="#D99B66" stroke={INK} strokeWidth="3.5" />
                <circle cx="114" cy="114" r="94" fill="#B57642" stroke={INK} strokeWidth="2.5" />

                <g clipPath="url(#porthole-ocean-clip)">
                  <PortholeWeatherScene phase={phase} customer={customer} />
                </g>

                <circle cx="114" cy="114" r="88" fill="none" stroke={INK} strokeWidth="3.5" />
                <path
                  d="M58 74 A66 66 0 0 1 108 48"
                  fill="none"
                  stroke="#FDF6E9"
                  strokeWidth="5"
                  strokeLinecap="round"
                  opacity="0.52"
                />
                {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => {
                  const rad = (deg * Math.PI) / 180;
                  return (
                    <circle
                      key={deg}
                      cx={114 + Math.cos(rad) * 98}
                      cy={114 + Math.sin(rad) * 98}
                      r="4.5"
                      fill="#E9C46A"
                      stroke={INK}
                      strokeWidth="2.2"
                    />
                  );
                })}
              </g>
            </svg>
          </div>

          {/* Wall-Mounted Outdoor Thermometer / Night Clock naturally anchored beneath the Porthole */}
          {showWallGauge && (
            <div className="relative flex flex-col items-center" data-testid="wall-weather-gauge">
              {phase === 'regress' && (
                <div className="absolute -top-3 left-1 sm:left-3 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#FDF6E9] border-2 border-[#1B3B4B] flex items-center justify-center animate-clue-float z-10">
                  <MagnifierIconSvg className="w-4 h-4 sm:w-5 sm:h-5" />
                </div>
              )}
              <FeatureGaugeSvg
                featureKind={customer.featureKind}
                level={customer.featureLevel}
                badgeFa={customer.featureBadgeFa}
                highlighted={phase === 'regress'}
                className="w-[74px] h-[138px] sm:w-[110px] sm:h-[200px]"
              />
            </div>
          )}
        </div>

        {/* Center Wall: Wooden Signboard (Stage 1: Category Rules | Stage 2: Polaroid "اگه ..." Pattern Rope!) */}
        <div className="w-[254px] sm:w-[395px] md:w-[448px] shrink-0 mx-auto mt-1 sm:mt-2">
          <svg viewBox="0 0 384 202" className="w-full h-auto block">
            <g
              transform="translate(4, 6)"
              stroke={INK}
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Hanging ropes */}
              <line x1="60" y1="-6" x2="60" y2="14" stroke="#B57642" strokeWidth="4" />
              <line x1="316" y1="-6" x2="316" y2="14" stroke="#B57642" strokeWidth="4" />
              {/* Wooden outer frame */}
              <rect x="0" y="12" width="376" height="176" rx="18" fill="#D99B66" />
              <rect x="0" y="174" width="376" height="14" rx="8" fill="#B57642" stroke="none" />
              <rect x="0" y="12" width="376" height="176" rx="18" fill="none" />
              {/* Inner cream board */}
              <rect x="14" y="26" width="348" height="148" rx="11" fill="#FDF6E9" />
              <circle cx="24" cy="36" r="3.5" fill="#B57642" />
              <circle cx="352" cy="36" r="3.5" fill="#B57642" />
              <circle cx="24" cy="164" r="3.5" fill="#B57642" />
              <circle cx="352" cy="164" r="3.5" fill="#B57642" />

              {!showPatternBoard ? (
                /* STAGE 1: 3 CLEAR CATEGORY RULES (CLASSIFICATION) */
                <g>
                  {/* Snow -> Hot Soup */}
                  <g transform="translate(34, 44)">
                    <circle cx="22" cy="22" r="16" fill="#6EC5B8" opacity="0.28" stroke="none" />
                    <g stroke={INK} strokeWidth="2.6">
                      <line x1="22" y1="8" x2="22" y2="36" />
                      <line x1="8" y1="22" x2="36" y2="22" />
                      <line x1="12" y1="12" x2="32" y2="32" />
                      <line x1="32" y1="12" x2="12" y2="32" />
                      <circle cx="22" cy="22" r="4.5" fill="#6EC5B8" />
                    </g>
                    <path d="M52 22H76M70 16L76 22L70 28" fill="none" stroke="#B57642" strokeWidth="3" />
                    <path d="M90 22H124C124 33 117 38 107 38C97 38 90 33 90 22Z" fill="#E76F51" />
                    <ellipse cx="107" cy="22" rx="17" ry="4.5" fill="#F4A261" />
                    <path d="M101 13C100 10 103 8 101 5" fill="none" stroke="#E76F51" strokeWidth="2.2" />
                    <path d="M111 13C110 10 113 8 111 5" fill="none" stroke="#E76F51" strokeWidth="2.2" />
                  </g>

                  {/* Sun -> Sea Ice Cream Cone */}
                  <g transform="translate(34, 106)">
                    <circle cx="22" cy="22" r="10" fill="#E9C46A" />
                    <line x1="22" y1="5" x2="22" y2="9" />
                    <line x1="22" y1="35" x2="22" y2="39" />
                    <line x1="5" y1="22" x2="9" y2="22" />
                    <line x1="35" y1="22" x2="39" y2="22" />
                    <path d="M52 22H76M70 16L76 22L70 28" fill="none" stroke="#B57642" strokeWidth="3" />
                    <path d="M97 22 L107 40 L117 22 Z" fill="#D99B66" />
                    <circle cx="103" cy="18" r="7" fill="#6EC5B8" />
                    <circle cx="111" cy="18" r="7" fill="#2A9D8F" />
                    <circle cx="107" cy="12" r="7" fill="#FDF6E9" />
                    <circle cx="107" cy="5" r="2.8" fill="#E76F51" />
                  </g>

                  <line x1="194" y1="40" x2="194" y2="160" stroke="#D99B66" strokeWidth="2.5" strokeDasharray="6 6" />

                  {/* Moon -> Firefly Lantern */}
                  <g transform="translate(212, 74)">
                    <path
                      d="M27 8C17 8 11 15 11 23C11 32 18 38 27 38C30 38 33 37 35 35C28 35 23 30 23 23C23 16 28 11 34 10C32 8.7 29.6 8 27 8Z"
                      fill="#E9C46A"
                    />
                    <path d="M48 23H72M66 17L72 23L66 29" fill="none" stroke="#B57642" strokeWidth="3" />
                    <rect x="89" y="8" width="18" height="5" rx="2" fill="#D99B66" />
                    <path d="M87 13H109L111 34H85Z" fill="#E9C46A" />
                    <circle cx="98" cy="24" r="5" fill="#FDF6E9" stroke="none" />
                    <rect x="88" y="34" width="20" height="4.5" rx="2" fill="#B57642" />
                  </g>
                </g>
              ) : (
                /* STAGE 2: 4 PATTERN DISCOVERY POLAROID CARDS (RTL SEQUENCE: "اگه ..." -> NEW '?' SAMPLE!) */
                <g data-testid="pattern-cards-board">
                  <path
                    d="M 22 46 Q 188 58 354 46"
                    fill="none"
                    stroke="#B57642"
                    strokeWidth="3.5"
                  />

                  {[111, 193, 275].map((ax) => (
                    <path
                      key={ax}
                      d={`M ${ax + 4} 102 L ${ax - 3} 108 L ${ax + 4} 114`}
                      fill="none"
                      stroke="#B57642"
                      strokeWidth="3"
                      opacity="0.7"
                    />
                  ))}

                  {customer.patternCards.map((card, idx) => {
                    const cardXPositions = [284, 202, 120, 38];
                    const x = cardXPositions[idx] ?? 38;
                    const isUnknown = card.outputCount === null;
                    const displayValue =
                      card.outputCount !== null
                        ? toPersianDigits(card.outputCount)
                        : patternRevealed
                          ? toPersianDigits(customer.targetCount)
                          : '؟';
                    const tilt = isUnknown ? 0 : idx % 2 === 0 ? -2.2 : 2.2;
                    const isTempCard = card.inputLabelFa.includes('°');
                    const tempDigits = card.inputLabelFa.replace('°', '');

                    return (
                      <g
                        key={`${customer.id}-card-${idx}`}
                        transform={`translate(${x}, 54) rotate(${tilt} 34 0)`}
                      >
                        <rect
                          x="29"
                          y="-10"
                          width="10"
                          height="16"
                          rx="3"
                          fill={isUnknown ? '#E76F51' : '#D99B66'}
                          strokeWidth="2.4"
                        />

                        {isUnknown && (
                          <rect
                            x="-4"
                            y="0"
                            width="76"
                            height="104"
                            rx="12"
                            fill="#E9C46A"
                            opacity="0.55"
                            stroke="none"
                          />
                        )}

                        <rect
                          x="0"
                          y="4"
                          width="68"
                          height="96"
                          rx="9"
                          fill={isUnknown ? '#FDF6E9' : '#FFFFFF'}
                          stroke={isUnknown ? '#E76F51' : INK}
                          strokeWidth={isUnknown ? '3.2' : '2.6'}
                        />

                        {/* Top Input Feature Chip with clean "اگه" prefix and properly positioned degree mark */}
                        <rect
                          x="3"
                          y="10"
                          width="62"
                          height="28"
                          rx="7"
                          fill={isUnknown ? '#E76F51' : '#E9C46A'}
                          fillOpacity={isUnknown ? 1 : 0.45}
                          stroke={INK}
                          strokeWidth="2.1"
                        />
                        {isTempCard ? (
                          <g>
                            {/* Clean Persian RTL layout: "اگه" on right, digits+° cleanly anchored on left */}
                            <text
                              x="49"
                              y="29"
                              textAnchor="middle"
                              fill={isUnknown ? '#FDF6E9' : INK}
                              stroke="none"
                              fontSize="12"
                              fontWeight="900"
                              fontFamily="Vazirmatn, sans-serif"
                            >
                              اگه
                            </text>
                            <text
                              x="22"
                              y="29"
                              textAnchor="middle"
                              direction="ltr"
                              fill={isUnknown ? '#FDF6E9' : INK}
                              stroke="none"
                              fontSize="13.5"
                              fontWeight="900"
                              fontFamily="Vazirmatn, sans-serif"
                            >
                              {`${tempDigits}°`}
                            </text>
                          </g>
                        ) : (
                          <text
                            x="34"
                            y="28.5"
                            textAnchor="middle"
                            fill={isUnknown ? '#FDF6E9' : INK}
                            stroke="none"
                            fontSize="10.5"
                            fontWeight="900"
                            fontFamily="Vazirmatn, sans-serif"
                          >
                            {`اگه ${card.inputLabelFa}`}
                          </text>
                        )}

                        <path
                          d="M 34 42 V 49 M 30 46 L 34 50 L 38 46"
                          fill="none"
                          stroke="#B57642"
                          strokeWidth="2.4"
                        />

                        {isUnknown && !patternRevealed ? (
                          <g>
                            <circle
                              cx="34"
                              cy="74"
                              r="18"
                              fill="#E9C46A"
                              stroke={INK}
                              strokeWidth="2.6"
                            />
                            <text
                              x="34"
                              y="82"
                              textAnchor="middle"
                              fill={INK}
                              stroke="none"
                              fontSize="24"
                              fontWeight="900"
                              fontFamily="Vazirmatn, sans-serif"
                            >
                              ؟
                            </text>
                          </g>
                        ) : (
                          <g transform="translate(6, 56)">
                            <MiniPatternItemIcon item={customer.correctItem} />
                            <text
                              x="44"
                              y="26"
                              textAnchor="middle"
                              fill={isUnknown ? '#2A9D8F' : INK}
                              stroke="none"
                              fontSize="22"
                              fontWeight="900"
                              fontFamily="Vazirmatn, sans-serif"
                            >
                              {displayValue}
                            </text>
                          </g>
                        )}
                      </g>
                    );
                  })}
                </g>
              )}
            </g>
          </svg>
        </div>

        {/* Balancing left spacer on desktop so signboard stays centered */}
        <div className="hidden sm:block shrink-0 sm:w-40 md:w-44" />
      </div>

      {/* 3. Cozy Back-Room Recovery Corner: Uncle Octopus + Healing Soup Pot (tucked softly in background depth) */}
      <div className="absolute left-1.5 sm:left-4 bottom-[148px] sm:bottom-6 w-[170px] sm:w-[310px] md:w-[345px] pointer-events-none z-[4] opacity-95">
        <svg viewBox="0 0 420 245" className="w-full h-auto block">
          <defs>
            <clipPath id="pot-broth-clip-corner">
              <path d="M276 112 H376 C378 154 360 172 326 172 C292 172 274 154 276 112 Z" />
            </clipPath>
          </defs>

          <g transform="translate(-14, 14)">
            <UncleOctopusSvg recoveryStage={recoveryStage} eye={octopusEye} />
          </g>

          <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <rect x="262" y="170" width="128" height="72" rx="10" fill="#1B3B4B" />
            <path d="M294 220C294 194 358 194 358 220Z" fill="#E76F51" />
            <path d="M308 220C308 202 344 202 344 220Z" fill="#E9C46A" stroke="none" />
            <rect x="274" y="164" width="104" height="8" rx="4" fill="#B57642" />

            {recoveryStage >= 1 && (
              <g className="animate-steam" fill="none" strokeWidth="4">
                <path d="M302 96C295 82 309 70 302 54" stroke="#6EC5B8" />
                {recoveryStage >= 2 && (
                  <path d="M326 90C319 72 333 58 326 38" stroke="#F4A261" />
                )}
                {recoveryStage >= 3 && (
                  <path d="M350 96C343 80 357 68 350 52" stroke="#E76F51" />
                )}
                {recoveryStage >= 4 && (
                  <circle cx="326" cy="28" r="5.5" fill="#E9C46A" stroke={INK} strokeWidth="2.2" />
                )}
              </g>
            )}

            <path d="M276 126C260 126 260 148 276 148" fill="none" strokeWidth="4" />
            <path d="M376 126C392 126 392 148 376 148" fill="none" strokeWidth="4" />

            <path
              d="M274 112 H378 C380 156 362 174 326 174 C290 174 272 156 274 112 Z"
              fill="#FDF6E9"
            />

            <g clipPath="url(#pot-broth-clip-corner)">
              <rect
                x="270"
                y={172 - Math.round(soupFillRatio * 56)}
                width="112"
                height={Math.round(soupFillRatio * 56) + 6}
                fill={recoveryStage >= 4 ? '#E76F51' : '#F4A261'}
                stroke="none"
                style={{ transition: 'y 450ms ease, height 450ms ease' }}
              />
              {recoveryStage >= 1 && (
                <circle cx="302" cy="158" r="6" fill="#E9C46A" strokeWidth="2" />
              )}
              {recoveryStage >= 2 && (
                <circle cx="334" cy="152" r="6.5" fill="#2A9D8F" strokeWidth="2" />
              )}
              {recoveryStage >= 3 && (
                <circle cx="354" cy="142" r="5.5" fill="#E9C46A" strokeWidth="2" />
              )}
              {recoveryStage >= 4 && (
                <circle cx="316" cy="134" r="6" fill="#6EC5B8" strokeWidth="2" />
              )}
              {recoveryStage >= 5 && (
                <path
                  d="M326 117L329 123L335 124L330 128L332 134L326 131L320 134L322 128L317 124L323 123Z"
                  fill="#E9C46A"
                  strokeWidth="2"
                />
              )}
            </g>

            <path
              d="M274 112 H378 C380 156 362 174 326 174 C290 174 272 156 274 112 Z"
              fill="none"
            />
            <rect x="268" y="105" width="116" height="10" rx="5" fill="#D99B66" />

            {[0, 1, 2, 3, 4].map((idx) => (
              <circle
                key={idx}
                cx={286 + idx * 20}
                cy={232}
                r="5"
                fill={idx < recoveryStage ? '#E9C46A' : '#FDF6E9'}
                opacity={idx < recoveryStage ? 1 : 0.35}
                stroke={INK}
                strokeWidth="2"
              />
            ))}
          </g>
        </svg>
      </div>
    </div>
  );
}
