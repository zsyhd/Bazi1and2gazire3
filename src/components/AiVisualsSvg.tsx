import React from 'react';
import type { FeatureKind, RealWorldQuizItem } from '../game/customers';

const INK = '#1B3B4B';

/**
 * Wall-Mounted Nautical Weather Thermometer or Night Clock hung right beneath the Porthole Window:
 * - temp_hot / temp_cold: Wooden Wall Thermometer ("دمای بیرون") with red-high / icy-low mercury
 * - night_clock: Wooden Nautical Night Clock ("ساعتِ شب") pointing to 10:00 matching Crab's bedtime!
 * Badge extends cleanly to the LEFT (inward toward the signboard) so it never clips the right edge.
 */
export function FeatureGaugeSvg({
  featureKind,
  level,
  badgeFa,
  highlighted,
  className = 'w-20 h-38 sm:w-28 sm:h-52',
}: {
  featureKind: FeatureKind;
  level: number; // 1..10
  badgeFa: string;
  highlighted: boolean;
  className?: string;
}) {
  const clamped = Math.max(1, Math.min(10, level));
  const markY = 166 - ((clamped - 1) / 9) * 114;
  const isThermometer = featureKind === 'temp_hot' || featureKind === 'temp_cold';
  const mercuryColor = featureKind === 'temp_hot' ? '#E76F51' : '#6EC5B8';
  const captionFa = isThermometer ? 'دمای بیرون' : 'ساعتِ شب';

  if (!isThermometer) {
    // Wall-Mounted Nautical Night Clock (ساعت ۱۰)
    return (
      <svg
        viewBox="0 0 124 206"
        className={className}
        aria-label={`${captionFa}: ${badgeFa}`}
      >
        {highlighted && (
          <circle cx="76" cy="96" r="46" fill="#E9C46A" opacity="0.52" />
        )}
        <g stroke={INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Brass wall nail & hanging cord */}
          <path d="M62 56 L76 34 L90 56" fill="none" stroke="#B57642" strokeWidth="2.8" />
          <circle cx="76" cy="34" r="4.5" fill="#E9C46A" />

          {/* Wooden outer clock case */}
          <circle cx="76" cy="96" r="39" fill="#D99B66" />
          {/* Night navy rim + cream dial */}
          <circle cx="76" cy="96" r="31" fill="#1B3B4B" />
          <circle cx="76" cy="96" r="26" fill="#FDF6E9" />

          {/* 12, 3, 6, 9 clock ticks */}
          <line x1="76" y1="73" x2="76" y2="78" strokeWidth="2.6" />
          <line x1="99" y1="96" x2="94" y2="96" strokeWidth="2.6" />
          <line x1="76" y1="119" x2="76" y2="114" strokeWidth="2.6" />
          <line x1="53" y1="96" x2="58" y2="96" strokeWidth="2.6" />

          {/* Tiny golden crescent moon at bottom of dial */}
          <path
            d="M78 106 C75 106 73 108 73 110 C73 112 75 114 78 114 C79 114 80 113.5 80.5 113 C78 113 76.8 111.7 76.8 110 C76.8 108.3 78 107 80.2 106.7 C79.5 106.2 78.8 106 78 106 Z"
            fill="#E9C46A"
            stroke="none"
          />

          {/* Clock hands pointing to 10:00 (minute -> 12, hour -> 10) */}
          <line x1="76" y1="96" x2="76" y2="78" stroke={INK} strokeWidth="3.2" />
          <line x1="76" y1="96" x2="62" y2="88" stroke="#E76F51" strokeWidth="3.8" />
          <circle cx="76" cy="96" r="3.6" fill="#E9C46A" />

          {/* Active clock time badge extending left */}
          <rect
            x="4"
            y="142"
            width="92"
            height="30"
            rx="11"
            fill={highlighted ? '#E76F51' : '#FDF6E9'}
          />
          <text
            x="50"
            y="162"
            textAnchor="middle"
            fill={highlighted ? '#FDF6E9' : INK}
            stroke="none"
            fontSize="14"
            fontWeight="900"
            fontFamily="Vazirmatn, sans-serif"
          >
            {badgeFa}
          </text>

          {/* Wooden caption plaque */}
          <rect x="34" y="178" width="80" height="22" rx="8" fill="#FDF6E9" strokeWidth="2.2" />
          <text
            x="74"
            y="193"
            textAnchor="middle"
            fill={INK}
            stroke="none"
            fontSize="11"
            fontWeight="900"
            fontFamily="Vazirmatn, sans-serif"
          >
            {captionFa}
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 116 226"
      className={className}
      aria-label={`${captionFa}: ${badgeFa}`}
    >
      {/* Golden Feature Spotlight Aura in Stage 2 (Regression) */}
      {highlighted && (
        <rect
          x="52"
          y="18"
          width="54"
          height="174"
          rx="18"
          fill="#E9C46A"
          opacity="0.52"
        />
      )}

      <g stroke={INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
        {/* Brass wall hanging nail & cord */}
        <path d="M70 26 L79 11 L88 26" fill="none" stroke="#B57642" strokeWidth="2.8" />
        <circle cx="79" cy="11" r="4.5" fill="#E9C46A" />

        {/* Wooden wall-mounted thermometer plaque */}
        <rect x="59" y="24" width="40" height="162" rx="16" fill="#D99B66" />
        {/* Tiny weather emblem at top of wooden board */}
        {featureKind === 'temp_hot' ? (
          <circle cx="79" cy="34" r="4" fill="#E9C46A" strokeWidth="2" />
        ) : (
          <g stroke="#FDF6E9" strokeWidth="2">
            <line x1="79" y1="30" x2="79" y2="38" />
            <line x1="75" y1="34" x2="83" y2="34" />
          </g>
        )}
        {/* Glass thermometer tube */}
        <rect x="71" y="44" width="16" height="118" rx="8" fill="#FDF6E9" />
        {/* Mercury column */}
        <rect
          x="74"
          y={markY}
          width="10"
          height={Math.max(12, 166 - markY)}
          rx="4"
          fill={mercuryColor}
          stroke="none"
        />
        {/* Thermometer bulb */}
        <circle cx="79" cy="166" r="14" fill={mercuryColor} />
        <circle cx="75" cy="162" r="3.5" fill="#FDF6E9" stroke="none" opacity="0.72" />
        {/* Scale ticks on right edge of board */}
        {[2, 4, 6, 8, 10].map((val) => {
          const y = 166 - ((val - 1) / 9) * 114;
          return <line key={val} x1="89" y1={y} x2="96" y2={y} strokeWidth="2.2" />;
        })}

        {/* Active value badge extending cleanly INWARD (left) toward the signboard */}
        <g>
          <line
            x1="54"
            y1={markY}
            x2="70"
            y2={markY}
            stroke="#E76F51"
            strokeWidth="3"
            strokeDasharray="4 3"
          />
          <rect
            x="4"
            y={markY - 16}
            width="54"
            height="32"
            rx="11"
            fill={highlighted ? '#E76F51' : '#FDF6E9'}
          />
          <text
            x="31"
            y={markY + 6}
            textAnchor="middle"
            direction="ltr"
            fill={highlighted ? '#FDF6E9' : INK}
            stroke="none"
            fontSize="15.5"
            fontWeight="900"
            fontFamily="Vazirmatn, sans-serif"
          >
            {badgeFa}
          </text>
        </g>

        {/* Subtle Wooden Caption Plaque underneath ("دمای بیرون") */}
        <rect x="34" y="194" width="76" height="24" rx="9" fill="#FDF6E9" strokeWidth="2.4" />
        <text
          x="72"
          y="210"
          textAnchor="middle"
          fill={INK}
          stroke="none"
          fontSize="11.5"
          fontWeight="900"
          fontFamily="Vazirmatn, sans-serif"
        >
          {captionFa}
        </text>
      </g>
    </svg>
  );
}

/**
 * Game 2 Machine 1: Colorful Label Sorting Bin ("صندوقِ برچسب‌ها — دسته‌بندی")
 */
export function ClassificationBinSvg({
  active = false,
  celebrate = false,
  className = 'w-20 h-20 sm:w-28 sm:h-28',
}: {
  active?: boolean;
  celebrate?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 112" className={className} aria-hidden="true">
      <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {/* Colored Category Folder Tabs peeking out of the top */}
        <g
          style={{
            transform: active || celebrate ? 'translateY(-7px)' : 'translateY(0px)',
            transition: 'transform 180ms cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        >
          <rect x="20" y="20" width="24" height="24" rx="6" fill="#E76F51" />
          <rect x="48" y="16" width="24" height="28" rx="6" fill="#E9C46A" />
          <rect x="76" y="20" width="24" height="24" rx="6" fill="#6EC5B8" />
        </g>

        {/* Wooden Sorting Crate Body */}
        <path
          d="M12 40 H108 L102 98 C101 103 97 106 92 106 H28 C23 106 19 103 18 98 Z"
          fill="#E9C46A"
        />
        <rect x="8" y="34" width="104" height="12" rx="6" fill="#D99B66" />

        {/* Front Tag Icon (3 distinct shapes = categories!) */}
        <rect x="28" y="56" width="64" height="36" rx="10" fill="#FDF6E9" />
        <circle cx="44" cy="74" r="7" fill="#E76F51" strokeWidth="2.2" />
        <rect x="54" y="67" width="13" height="13" rx="3" fill="#2A9D8F" strokeWidth="2.2" />
        <polygon points="79,66 86,80 72,80" fill="#8E6BBF" strokeWidth="2.2" />

        {/* Stamp Checkmark burst when a card lands right */}
        {celebrate && (
          <g>
            <circle cx="96" cy="24" r="14" fill="#2A9D8F" />
            <path d="M89 24 L94 29 L103 19" fill="none" stroke="#FDF6E9" strokeWidth="3.4" />
          </g>
        )}
      </g>
    </svg>
  );
}

/**
 * Game 2 Machine 2: Wooden Dial Number Scale ("ترازوی عددها — رگرسیون")
 */
export function RegressionScaleSvg({
  active = false,
  celebrate = false,
  className = 'w-20 h-20 sm:w-28 sm:h-28',
}: {
  active?: boolean;
  celebrate?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 120 112" className={className} aria-hidden="true">
      <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {/* Top Weighing Pan (presses down slightly when hovered!) */}
        <g
          style={{
            transform: active || celebrate ? 'translateY(4px)' : 'translateY(0px)',
            transition: 'transform 160ms ease-out',
          }}
        >
          <path d="M22 28 H98 C96 38 86 42 60 42 C34 42 24 38 22 28 Z" fill="#E9C46A" />
          <rect x="54" y="42" width="12" height="14" fill="#B57642" />
        </g>

        {/* Teal Vintage Scale Housing */}
        <path
          d="M24 54 H96 L104 98 C105 103 101 106 96 106 H24 C19 106 15 103 16 98 Z"
          fill="#6EC5B8"
        />

        {/* Circular Numeric Dial */}
        <circle cx="60" cy="80" r="21" fill="#FDF6E9" />
        <line x1="60" y1="62" x2="60" y2="66" strokeWidth="2.4" />
        <line x1="78" y1="80" x2="74" y2="80" strokeWidth="2.4" />
        <line x1="42" y1="80" x2="46" y2="80" strokeWidth="2.4" />

        {/* Swinging Coral Scale Needle */}
        <g
          style={{
            transformOrigin: '60px 80px',
            transform: celebrate ? 'rotate(48deg)' : active ? 'rotate(24deg)' : 'rotate(-28deg)',
            transition: 'transform 260ms cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        >
          <line x1="60" y1="80" x2="60" y2="65" stroke="#E76F51" strokeWidth="3.6" />
        </g>
        <circle cx="60" cy="80" r="4" fill="#E76F51" />

        {/* Celebratory Number Sparkle */}
        {celebrate && (
          <g>
            <circle cx="96" cy="22" r="14" fill="#E76F51" />
            <text
              x="96"
              y="28"
              textAnchor="middle"
              fill="#FDF6E9"
              stroke="none"
              fontSize="16"
              fontWeight="900"
              fontFamily="Vazirmatn, sans-serif"
            >
              ۱۲۳
            </text>
          </g>
        )}
      </g>
    </svg>
  );
}

/**
 * Hand-crafted Storybook SVG Icons for the 6 Contrast-Pair Real-World Game 2 Cards
 */
export function RealWorldQuizIconSvg({
  kind,
  className = 'w-16 h-14 sm:w-20 sm:h-16',
}: {
  kind: RealWorldQuizItem['icon'];
  className?: string;
}) {
  if (kind === 'fruit_type') {
    return (
      <svg viewBox="0 0 96 76" className={className} aria-hidden="true">
        <g stroke={INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Glossy Red/Coral Apple (Left) */}
          <path d="M27 22 Q29 14 34 14" fill="none" stroke="#B57642" strokeWidth="3" />
          <ellipse cx="34" cy="18" rx="6" ry="3.5" fill="#2A9D8F" transform="rotate(-24 34 18)" />
          <path
            d="M27 24 C16 22 10 34 12 46 C14 58 22 62 27 59 C32 62 40 58 42 46 C44 34 38 22 27 24 Z"
            fill="#E76F51"
          />
          <ellipse cx="20" cy="36" rx="3" ry="6" fill="#FDF6E9" opacity="0.55" stroke="none" />

          <line x1="49" y1="12" x2="49" y2="64" stroke="#B57642" strokeDasharray="5 5" />

          {/* Cheerful Golden Banana (Right) */}
          <path
            d="M60 54 C74 56 86 44 86 24 C84 22 81 20 80 18 C79 22 76 38 58 46 C55 48 56 53 60 54 Z"
            fill="#E9C46A"
          />
          <path d="M80 18 L84 15" stroke="#B57642" strokeWidth="3.2" />
        </g>
      </svg>
    );
  }

  if (kind === 'fruit_weight') {
    return (
      <svg viewBox="0 0 96 76" className={className} aria-hidden="true">
        <g stroke={INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Watermelon sitting on top of a scale */}
          <ellipse cx="48" cy="27" rx="22" ry="15" fill="#2A9D8F" />
          <path d="M35 15 Q38 27 35 39" fill="none" stroke="#1B3B4B" strokeWidth="2.4" opacity="0.5" />
          <path d="M48 12 Q51 27 48 42" fill="none" stroke="#1B3B4B" strokeWidth="2.4" opacity="0.5" />
          <path d="M61 15 Q64 27 61 39" fill="none" stroke="#1B3B4B" strokeWidth="2.4" opacity="0.5" />
          {/* Scale pan & dial base */}
          <path d="M22 43 H74 L68 50 H28 Z" fill="#E9C46A" />
          <rect x="26" y="50" width="44" height="18" rx="6" fill="#F4A261" />
          <circle cx="48" cy="59" r="7" fill="#FDF6E9" />
          <line x1="48" y1="59" x2="52" y2="55" stroke="#E76F51" strokeWidth="2.6" />
        </g>
      </svg>
    );
  }

  if (kind === 'weather_choice') {
    return (
      <svg viewBox="0 0 96 76" className={className} aria-hidden="true">
        <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="26" cy="36" r="13" fill="#E9C46A" />
          <line x1="26" y1="13" x2="26" y2="18" />
          <line x1="26" y1="54" x2="26" y2="59" />
          <line x1="6" y1="36" x2="11" y2="36" />
          <line x1="47" y1="12" x2="47" y2="64" stroke="#B57642" strokeDasharray="5 5" />
          <path
            d="M58 44 H83 C87 44 90 40 89 36 C88 32 85 30 81 30 C80 23 74 19 68 21 C63 22 60 26 60 31 C55 32 53 37 55 41 C56 43 57 44 58 44 Z"
            fill="#6EC5B8"
          />
          <line x1="63" y1="51" x2="60" y2="60" stroke="#2A9D8F" strokeWidth="3.5" />
          <line x1="73" y1="51" x2="70" y2="60" stroke="#2A9D8F" strokeWidth="3.5" />
          <line x1="83" y1="51" x2="80" y2="60" stroke="#2A9D8F" strokeWidth="3.5" />
        </g>
      </svg>
    );
  }

  if (kind === 'weather_temp') {
    return (
      <svg viewBox="0 0 96 76" className={className} aria-hidden="true">
        <g stroke={INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Sun + Cloud behind a bold Thermometer */}
          <circle cx="66" cy="28" r="13" fill="#E9C46A" />
          <path
            d="M50 52 H80 C84 52 86 48 85 44 C84 41 81 39 77 40 C76 34 70 31 64 33 C60 34 57 38 57 42 C52 43 48 48 50 52 Z"
            fill="#FDF6E9"
          />
          <rect x="20" y="10" width="16" height="44" rx="8" fill="#FDF6E9" />
          <rect x="24" y="22" width="8" height="32" fill="#E76F51" stroke="none" />
          <circle cx="28" cy="56" r="11" fill="#E76F51" />
          <line x1="39" y1="20" x2="45" y2="20" strokeWidth="2.4" />
          <line x1="39" y1="30" x2="44" y2="30" strokeWidth="2.4" />
          <line x1="39" y1="40" x2="45" y2="40" strokeWidth="2.4" />
        </g>
      </svg>
    );
  }

  if (kind === 'cat_or_dog') {
    return (
      <svg viewBox="0 0 96 76" className={className} aria-hidden="true">
        <g stroke={INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Cute Cat Face (Left) */}
          <path d="M12 24 L17 12 L25 22 H33 L41 12 L46 24 C47 38 40 48 29 48 C18 48 11 38 12 24 Z" fill="#F4A261" />
          <circle cx="23" cy="32" r="2.2" fill={INK} />
          <circle cx="35" cy="32" r="2.2" fill={INK} />
          <path d="M27 37 Q29 40 31 37" fill="none" />
          <line x1="51" y1="12" x2="51" y2="62" stroke="#B57642" strokeDasharray="5 5" />
          {/* Cute Floppy-Ear Dog Face (Right) */}
          <ellipse cx="60" cy="33" rx="6" ry="13" fill="#B57642" />
          <ellipse cx="86" cy="33" rx="6" ry="13" fill="#B57642" />
          <circle cx="73" cy="34" r="14" fill="#E9C46A" />
          <circle cx="68" cy="31" r="2.2" fill={INK} />
          <circle cx="78" cy="31" r="2.2" fill={INK} />
          <ellipse cx="73" cy="37" rx="4" ry="2.6" fill={INK} />
        </g>
      </svg>
    );
  }

  // school_minutes: Cozy Schoolhouse + Round Clock
  return (
    <svg viewBox="0 0 96 76" className={className} aria-hidden="true">
      <g stroke={INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="10,36 28,16 46,36" fill="#E76F51" />
        <rect x="14" y="36" width="28" height="26" rx="3" fill="#FDF6E9" />
        <rect x="23" y="46" width="10" height="16" rx="2" fill="#D99B66" />
        <circle cx="71" cy="38" r="19" fill="#E9C46A" />
        <circle cx="71" cy="38" r="14" fill="#FDF6E9" />
        <line x1="71" y1="38" x2="71" y2="28" strokeWidth="3.2" />
        <line x1="71" y1="38" x2="79" y2="41" stroke="#E76F51" strokeWidth="3.2" />
        <circle cx="71" cy="38" r="2.5" fill={INK} />
      </g>
    </svg>
  );
}

/**
 * Hand-crafted Coral Cross Mark for wrong-group feedback
 */
export function CrossMarkSvg({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="13" fill="#E76F51" stroke={INK} strokeWidth="2.8" />
      <path
        d="M11 11 L21 21 M21 11 L11 21"
        stroke="#FDF6E9"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Mini Feature-Scan Magnifying Glass Icon for highlighting active input feature
 */
export function MagnifierIconSvg({ className = 'w-6 h-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <g stroke={INK} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round">
        <line x1="23" y1="23" x2="32" y2="32" stroke="#B57642" strokeWidth="4.5" />
        <line x1="23" y1="23" x2="32" y2="32" stroke={INK} strokeWidth="2.6" />
        <circle cx="15" cy="15" r="10" fill="#E9C46A" fillOpacity="0.45" />
        <path d="M10 12 A6 6 0 0 1 15 9" fill="none" stroke="#FDF6E9" strokeWidth="2.4" />
      </g>
    </svg>
  );
}
