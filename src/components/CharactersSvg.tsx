import React from 'react';
import type { CustomerSpecies } from '../game/customers';
import type { CharacterMood } from '../game/rules';

const INK = '#1B3B4B';

export interface EyeAnimState {
  gazeX: number; // -3..3
  gazeY: number; // -2.5..2.5
  blink: boolean;
}

interface RiggedEyeProps {
  cx: number;
  cy: number;
  r?: number;
  gazeX: number;
  gazeY: number;
  blink: boolean;
  happyArc?: boolean;
  sleepy?: boolean;
}

function RiggedEye({
  cx,
  cy,
  r = 7.5,
  gazeX,
  gazeY,
  blink,
  happyArc = false,
  sleepy = false,
}: RiggedEyeProps) {
  if (happyArc) {
    return (
      <path
        d={`M ${cx - r * 0.85} ${cy + 1} Q ${cx} ${cy - r * 1.1} ${cx + r * 0.85} ${cy + 1}`}
        fill="none"
        stroke={INK}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    );
  }

  return (
    <g
      style={{
        transformOrigin: `${cx}px ${cy}px`,
        transform: blink ? 'scaleY(0.1)' : 'scaleY(1)',
        transition: 'transform 75ms ease-in-out',
      }}
    >
      <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke={INK} strokeWidth="2.8" />
      <g style={{ transform: `translate(${gazeX}px, ${gazeY}px)`, transition: 'transform 110ms ease-out' }}>
        <circle cx={cx} cy={cy} r={r * 0.54} fill={INK} />
        {/* Semi-transparent white Catchlight */}
        <circle cx={cx - r * 0.22} cy={cy - r * 0.24} r={r * 0.24} fill="#FFFFFF" fillOpacity="0.9" />
      </g>
      {sleepy && (
        <path
          d={`M ${cx - r - 0.5} ${cy - 1} Q ${cx} ${cy + 2} ${cx + r + 0.5} ${cy - 1} L ${cx + r} ${cy - r - 1} L ${cx - r} ${cy - r - 1} Z`}
          fill="#E76F51"
          stroke={INK}
          strokeWidth="2.4"
        />
      )}
    </g>
  );
}

/**
 * Delfi the friendly shopkeeper dolphin behind the wooden counter
 */
export function DelfiSvg({
  mood,
  eye,
  className = 'w-44 h-44',
}: {
  mood: CharacterMood;
  eye: EyeAnimState;
  className?: string;
}) {
  const animClass =
    mood === 'success'
      ? 'animate-happy-bounce'
      : mood === 'fail'
        ? 'animate-damped-shake'
        : 'animate-idle-breath';

  return (
    <svg
      viewBox="0 0 210 210"
      className={`${className} ${animClass}`}
      aria-label="دلفی فروشنده"
    >
      <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {/* Back tail curl (Storybook Plum Purple) */}
        <g className="delfi-tail">
          <path d="M164 155C184 148 195 130 190 116C181 124 172 126 164 123C173 114 176 102 167 96C158 106 152 122 152 140Z" fill="#7652AA" />
        </g>

        {/* Dorsal fin */}
        <path d="M126 48C142 28 162 32 158 55C153 60 144 65 138 68Z" fill="#7652AA" />

        {/* Purple Dolphin body */}
        <path
          d="M52 182C45 140 50 96 68 68C84 44 120 42 142 64C164 86 168 135 162 182Z"
          fill="#8E6BBF"
        />

        {/* Cute purple dolphin snout facing customer (left/RTL) */}
        <path
          d="M58 96C40 97 26 104 28 113C30 121 46 123 62 120"
          fill="#8E6BBF"
        />

        {/* Soft lilac belly */}
        <path
          d="M66 118C72 104 92 98 112 102C128 106 135 136 134 182H62C60 158 62 132 66 118Z"
          fill="#DFD3F2"
          stroke="none"
        />

        {/* Shopkeeper apron */}
        <g className="delfi-apron">
          {/* Neck strap */}
          <path d="M77 124C86 113 114 113 123 124" fill="none" stroke="#E76F51" strokeWidth="4" />
          {/* Apron body */}
          <path
            d="M72 126H128L135 182H65Z"
            fill="#FDF6E9"
          />
          {/* Coral apron pocket with little shell mark */}
          <path d="M84 146H116V166C116 171 112 174 107 174H93C88 174 84 171 84 166Z" fill="#E76F51" />
          <path d="M95 161C97 156 103 156 105 161" fill="none" stroke="#FDF6E9" strokeWidth="2.4" />
        </g>

        {/* Flippers / Arms */}
        <g
          className="delfi-flippers"
          style={{
            transformOrigin: '134px 136px',
            transform:
              mood === 'success'
                ? 'rotate(-36deg) translateY(-10px)'
                : mood === 'thinking'
                  ? 'rotate(-16deg)'
                  : 'rotate(0deg)',
            transition: 'transform 200ms cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        >
          <path d="M132 130C152 126 168 138 164 150C158 158 140 155 129 144Z" fill="#7652AA" />
        </g>
        <g
          style={{
            transformOrigin: '66px 136px',
            transform:
              mood === 'success'
                ? 'rotate(34deg) translateY(-10px)'
                : mood === 'thinking'
                  ? 'rotate(20deg) translateY(-6px)'
                  : 'rotate(0deg)',
            transition: 'transform 200ms cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        >
          <path d="M68 130C48 128 36 140 42 151C48 158 63 153 71 144Z" fill="#7652AA" />
        </g>

        {/* Cheek blush */}
        <ellipse cx="64" cy="107" rx="6" ry="3.5" fill="#E76F51" opacity="0.45" stroke="none" />
        <ellipse cx="114" cy="107" rx="6" ry="3.5" fill="#E76F51" opacity="0.45" stroke="none" />

        {/* Eyes & Pupils */}
        <g className="delfi-eyes">
          <RiggedEye
            cx={74}
            cy={89}
            r={8}
            gazeX={eye.gazeX}
            gazeY={eye.gazeY}
            blink={eye.blink}
            happyArc={mood === 'success'}
          />
          <RiggedEye
            cx={104}
            cy={89}
            r={8}
            gazeX={eye.gazeX}
            gazeY={eye.gazeY}
            blink={eye.blink}
            happyArc={mood === 'success'}
          />
        </g>

        {/* Mouth */}
        <g className="delfi-mouth">
          {mood === 'success' ? (
            <path d="M77 109Q89 124 101 109Z" fill="#E76F51" />
          ) : mood === 'fail' ? (
            <circle cx="88" cy="112" r="5" fill="#E76F51" />
          ) : mood === 'thinking' ? (
            <path d="M81 112Q89 109 96 113" fill="none" />
          ) : (
            <path d="M76 108Q88 119 100 108" fill="none" />
          )}
        </g>

        {/* Shopkeeper bow cap on head */}
        <path d="M82 47C88 34 114 34 118 48Z" fill="#FDF6E9" />
        <rect x="78" y="45" width="44" height="7" rx="3.5" fill="#E9C46A" />
      </g>
    </svg>
  );
}

/**
 * Uncle Octopus resting under a colorful patchwork blanket in the corner,
 * progressively recovering from stage 0 (cold + ice pack) to stage 5 (healthy & joyful!).
 */
export function UncleOctopusSvg({
  recoveryStage,
  eye,
}: {
  recoveryStage: number;
  eye: EyeAnimState;
}) {
  const isRecovered = recoveryStage >= 5;
  const isSick = recoveryStage <= 1;
  const isGettingBetter = recoveryStage >= 2 && recoveryStage <= 4;
  const headY = isRecovered ? -12 : isGettingBetter ? -5 : 0;

  return (
    <g
      className={isRecovered ? 'animate-happy-bounce' : 'animate-idle-breath'}
      style={{ transformOrigin: '140px 215px' }}
    >
      <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {/* Cozy wooden bed / pillows */}
        <rect x="34" y="168" width="212" height="58" rx="14" fill="#B57642" />
        <rect x="42" y="152" width="66" height="34" rx="14" fill="#FDF6E9" />

        {/* Uncle Octopus full body & tentacles */}
        <g style={{ transform: `translateY(${headY}px)`, transition: 'transform 450ms cubic-bezier(0.34, 1.56, 0.64, 1)' }}>
          {/* Lower octopus skirt & playful tentacles seamlessly anchored inside bed */}
          <path
            d="M84 150 V198 H184 V150 Z"
            fill="#E76F51"
          />
          {isRecovered ? (
            <>
              {/* Four joyful waving tentacles */}
              <path d="M88 158 C56 144 42 118 56 102 C68 90 82 104 74 118" fill="none" stroke={INK} strokeWidth="18" />
              <path d="M88 158 C56 144 42 118 56 102 C68 90 82 104 74 118" fill="none" stroke="#E76F51" strokeWidth="12" />
              <path d="M180 158 C212 144 226 118 212 102 C200 90 186 104 194 118" fill="none" stroke={INK} strokeWidth="18" />
              <path d="M180 158 C212 144 226 118 212 102 C200 90 186 104 194 118" fill="none" stroke="#E76F51" strokeWidth="12" />
              {/* Cute suction spots on lower arms */}
              <circle cx="96" cy="176" r="5" fill="#F4A261" stroke="none" />
              <circle cx="172" cy="176" r="5" fill="#F4A261" stroke="none" />
            </>
          ) : (
            <>
              <path d="M180 162 C200 156 208 143 199 135" fill="none" stroke={INK} strokeWidth="16" />
              <path d="M180 162 C200 156 208 143 199 135" fill="none" stroke="#E76F51" strokeWidth="10" />
            </>
          )}

          {/* Round Octopus Head */}
          <path
            d="M84 162 C82 112 96 82 134 82 C172 82 186 112 184 162"
            fill="#E76F51"
          />
          {/* Gouache spots on head */}
          <circle cx="104" cy="104" r="6" fill="#F4A261" stroke="none" />
          <circle cx="164" cy="108" r="5" fill="#F4A261" stroke="none" />
          <circle cx="152" cy="94" r="3.5" fill="#F4A261" stroke="none" />

          {/* Ice Pack on head (shrinks and disappears when recovered!) */}
          {!isRecovered && (
            <g
              style={{
                transformOrigin: '134px 82px',
                transform: recoveryStage >= 4 ? 'scale(0.65) translateY(-4px) rotate(12deg)' : 'scale(1)',
                opacity: recoveryStage >= 4 ? 0.55 : 1,
                transition: 'all 350ms ease',
              }}
            >
              <path d="M110 84C110 66 158 66 158 84C158 92 110 92 110 84Z" fill="#6EC5B8" />
              <rect x="128" y="61" width="12" height="8" rx="3" fill="#E9C46A" />
              <path d="M119 79C124 75 130 75 135 78" fill="none" stroke="#FDF6E9" strokeWidth="2.5" />
            </g>
          )}

          {/* Eyes */}
          <RiggedEye
            cx={116}
            cy={124}
            r={8}
            gazeX={eye.gazeX}
            gazeY={eye.gazeY}
            blink={eye.blink}
            happyArc={isRecovered || recoveryStage === 4}
            sleepy={isSick}
          />
          <RiggedEye
            cx={152}
            cy={124}
            r={8}
            gazeX={eye.gazeX}
            gazeY={eye.gazeY}
            blink={eye.blink}
            happyArc={isRecovered || recoveryStage === 4}
            sleepy={isSick}
          />

          {/* Cozy Uncle Mustache */}
          <path
            d="M134 139C126 135 114 136 111 144C118 148 128 145 134 141C140 145 150 148 157 144C154 136 142 135 134 139Z"
            fill="#F4A261"
          />

          {/* Mouth */}
          {isRecovered ? (
            <path d="M123 146Q134 159 145 146Z" fill="#FDF6E9" />
          ) : isSick ? (
            <path d="M127 151Q134 146 141 151" fill="none" />
          ) : (
            <path d="M125 147Q134 154 143 147" fill="none" />
          )}

          {/* Rosy cheeks when healthy */}
          {recoveryStage >= 3 && (
            <>
              <ellipse cx="101" cy="136" rx="6" ry="3.5" fill="#E9C46A" opacity="0.65" stroke="none" />
              <ellipse cx="167" cy="136" rx="6" ry="3.5" fill="#E9C46A" opacity="0.65" stroke="none" />
            </>
          )}
        </g>

        {/* Patchwork Blanket (slides slightly down when recovered while staying connected to torso!) */}
        <g
          style={{
            transform: isRecovered ? 'translateY(14px)' : 'translateY(0px)',
            transition: 'transform 450ms cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        >
          <path
            d="M44 166C76 154 196 154 236 168L236 216C236 222 230 226 224 226H56C49 226 44 222 44 216Z"
            fill="#2A9D8F"
          />
          <rect x="64" y="172" width="38" height="24" rx="4" fill="#E9C46A" />
          <rect x="114" y="170" width="44" height="26" rx="4" fill="#6EC5B8" />
          <rect x="170" y="174" width="44" height="22" rx="4" fill="#F4A261" />
          <rect x="82" y="201" width="46" height="18" rx="4" fill="#E76F51" />
          <rect x="144" y="201" width="48" height="18" rx="4" fill="#FDF6E9" />
          <path d="M44 166C76 154 196 154 236 168" fill="none" stroke="#FDF6E9" strokeWidth="6" />
          <path d="M44 166C76 154 196 154 236 168" fill="none" stroke={INK} strokeWidth="3" />
        </g>
      </g>
    </g>
  );
}

/**
 * 5 Hand-crafted Sea Customers with separated <g> groups, eye life, mood state machine,
 * sizeScale proportioning (for Regression visual cue!), and organic shiver when failing.
 */
export function CustomerSvg({
  species,
  mood,
  eye,
  sizeScale,
  shiverOffset,
  failReaction,
  className = 'w-44 h-44',
}: {
  species: CustomerSpecies;
  mood: CharacterMood;
  eye: EyeAnimState;
  sizeScale: number;
  shiverOffset: { x: number; y: number; rot: number };
  failReaction: 'freeze' | 'sweat' | 'dark';
  className?: string;
}) {
  // Visual scale clearly conveys relative size (small crab ~0.62 to big whale ~1.12)
  const visualScale = 0.56 + sizeScale * 0.58;
  const moodAnimClass =
    mood === 'success' ? 'animate-happy-bounce' : mood === 'fail' ? '' : 'animate-idle-breath';

  const failTransform =
    mood === 'fail'
      ? `translate(${shiverOffset.x.toFixed(1)}px, ${shiverOffset.y.toFixed(1)}px) rotate(${shiverOffset.rot.toFixed(1)}deg)`
      : 'none';

  return (
    <div
      className="flex items-end justify-center origin-bottom transition-transform duration-300"
      style={{
        transform: `scale(${visualScale.toFixed(2)})`,
      }}
    >
      <div style={{ transform: failTransform }}>
        <svg
          viewBox="0 0 210 210"
          className={`${className} ${moodAnimClass}`}
          aria-label={`مشتری ${species}`}
        >
          <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            {species === 'penguin' && (
              <g className="customer-penguin">
                {/* Little feet */}
                <ellipse cx="82" cy="184" rx="16" ry="8" fill="#F4A261" />
                <ellipse cx="128" cy="184" rx="16" ry="8" fill="#F4A261" />
                {/* Flippers with cozy coral mittens */}
                <path
                  d="M52 114C34 128 32 152 46 158C56 160 64 146 64 130Z"
                  fill="#1B3B4B"
                />
                <circle cx="44" cy="152" r="9" fill="#E76F51" />
                <path
                  d="M158 114C176 128 178 152 164 158C154 160 146 146 146 130Z"
                  fill="#1B3B4B"
                />
                <circle cx="166" cy="152" r="9" fill="#E76F51" />
                {/* Round penguin body */}
                <path
                  d="M56 178C52 126 60 56 105 56C150 56 158 126 154 178Z"
                  fill="#1B3B4B"
                />
                {/* Cream face & tummy */}
                <path
                  d="M72 176C68 134 74 96 105 96C136 96 142 134 138 176Z"
                  fill="#FDF6E9"
                  stroke="none"
                />
                <circle cx="88" cy="96" r="17" fill="#FDF6E9" stroke="none" />
                <circle cx="122" cy="96" r="17" fill="#FDF6E9" stroke="none" />
                {/* Cozy Knitted Winter Sweater */}
                <path
                  d="M64 134 H146 L151 177 H59 Z"
                  fill="#2A9D8F"
                />
                {/* Knitted zig-zag golden winter stripe */}
                <polyline
                  points="64,155 76,147 88,155 100,147 112,155 124,147 136,155 146,149"
                  fill="none"
                  stroke="#E9C46A"
                  strokeWidth="3.5"
                />
                {/* Thick Knitted Winter Scarf */}
                <rect x="64" y="120" width="82" height="16" rx="7" fill="#E76F51" />
                <line x1="84" y1="121" x2="84" y2="135" stroke="#FDF6E9" strokeWidth="2.5" />
                <line x1="106" y1="121" x2="106" y2="135" stroke="#FDF6E9" strokeWidth="2.5" />
                <path d="M126 134L135 162L121 164L116 135Z" fill="#E76F51" />
                {/* Winter Pom-Pom Knitted Beanie */}
                <path d="M72 72 C74 44 136 44 138 72 Z" fill="#E76F51" />
                <path d="M84 52 L88 70 M105 48 V70 M126 52 L122 70" stroke="#F4A261" strokeWidth="2.5" />
                <rect x="68" y="67" width="74" height="12" rx="6" fill="#FDF6E9" />
                <circle cx="105" cy="40" r="10" fill="#E9C46A" />
                {/* Eyes */}
                <RiggedEye cx={88} cy={95} r={7.5} gazeX={eye.gazeX} gazeY={eye.gazeY} blink={eye.blink} happyArc={mood === 'success'} />
                <RiggedEye cx={122} cy={95} r={7.5} gazeX={eye.gazeX} gazeY={eye.gazeY} blink={eye.blink} happyArc={mood === 'success'} />
                {/* Beak */}
                <path
                  d={mood === 'success' ? 'M96 107L105 122L114 107Z' : 'M96 107L105 117L114 107Z'}
                  fill="#F4A261"
                />
              </g>
            )}

            {species === 'turtle' && (
              <g className="customer-turtle">
                {/* Back shell dome */}
                <path d="M36 164C34 104 68 74 114 78C152 82 174 114 172 164Z" fill="#D99B66" />
                {/* Tropical Summer Hawaiian Beach Shirt draped over shell! */}
                <path
                  d="M42 156 C44 116 74 96 112 98 C142 100 162 122 164 156 Z"
                  fill="#E76F51"
                />
                {/* Cute golden sun/flower beach shirt dots */}
                <circle cx="76" cy="126" r="6" fill="#E9C46A" stroke="none" />
                <circle cx="106" cy="116" r="5" fill="#FDF6E9" stroke="none" />
                <circle cx="128" cy="134" r="6.5" fill="#E9C46A" stroke="none" />
                <circle cx="94" cy="142" r="5" fill="#6EC5B8" stroke="none" />
                {/* Shell rim */}
                <rect x="30" y="156" width="146" height="14" rx="7" fill="#E9C46A" />
                {/* Flippers */}
                <ellipse cx="64" cy="178" rx="22" ry="11" fill="#2A9D8F" />
                <ellipse cx="144" cy="178" rx="22" ry="11" fill="#2A9D8F" />
                {/* Friendly turtle head */}
                <path d="M126 154C128 118 146 92 172 96C194 100 198 134 176 154Z" fill="#6EC5B8" />
                {/* Summer shirt collar around neck */}
                <path d="M132 138 L146 150 L160 138 L170 152 L134 154 Z" fill="#FDF6E9" />
                <circle cx="158" cy="108" r="28" fill="#6EC5B8" />
                {/* Eyes */}
                <RiggedEye cx={147} cy={104} r={7.2} gazeX={eye.gazeX} gazeY={eye.gazeY} blink={eye.blink} happyArc={mood === 'success'} />
                <RiggedEye cx={171} cy={104} r={7.2} gazeX={eye.gazeX} gazeY={eye.gazeY} blink={eye.blink} happyArc={mood === 'success'} />
                {/* Cool Summer Sunglasses (translucent tint so blinking eyes shine through!) */}
                <g>
                  <rect x="136" y="96" width="21" height="15" rx="6" fill="#2A9D8F" fillOpacity="0.28" stroke="#E76F51" strokeWidth="3" />
                  <rect x="161" y="96" width="21" height="15" rx="6" fill="#2A9D8F" fillOpacity="0.28" stroke="#E76F51" strokeWidth="3" />
                  <line x1="157" y1="103" x2="161" y2="103" stroke="#E76F51" strokeWidth="3" />
                </g>
                {/* Wide Woven Straw Sunhat perched on head! */}
                <g transform="rotate(6 158 84)">
                  <ellipse cx="158" cy="84" rx="34" ry="8" fill="#E9C46A" />
                  <path d="M136 82 C138 62 178 62 180 82 Z" fill="#E9C46A" />
                  <path d="M137 78 H179" stroke="#E76F51" strokeWidth="5.5" />
                </g>
                {/* Mouth */}
                {mood === 'success' ? (
                  <path d="M148 120Q159 132 170 120Z" fill="#E76F51" />
                ) : mood === 'fail' ? (
                  <path d="M150 126Q159 119 168 126" fill="none" />
                ) : (
                  <path d="M149 120Q159 127 169 120" fill="none" />
                )}
              </g>
            )}

            {species === 'crab' && (
              <g className="customer-crab">
                {/* Crab legs */}
                <path d="M58 158L34 176" strokeWidth="5" />
                <path d="M64 166L46 186" strokeWidth="5" />
                <path d="M152 158L176 176" strokeWidth="5" />
                <path d="M146 166L164 186" strokeWidth="5" />
                {/* Big cute claws */}
                <path d="M64 128C42 118 32 94 42 78C50 68 64 76 58 90C68 80 78 90 72 104C68 114 66 122 68 128Z" fill="#E76F51" />
                <path d="M146 128C168 118 178 94 168 78C160 68 146 76 152 90C142 80 132 90 138 104C142 114 144 122 142 128Z" fill="#E76F51" />
                {/* Eye stalks */}
                <line x1="84" y1="112" x2="80" y2="86" strokeWidth="5" />
                <line x1="126" y1="112" x2="130" y2="86" strokeWidth="5" />
                {/* Round coral crab shell */}
                <ellipse cx="105" cy="144" rx="56" ry="38" fill="#E76F51" />
                {/* Cozy Starry Night Pajama Vest on crab belly! */}
                <path d="M64 134 C82 124 128 124 146 134 C150 158 134 178 105 178 C76 178 60 158 64 134 Z" fill="#2A9D8F" />
                <line x1="105" y1="128" x2="105" y2="176" stroke="#FDF6E9" strokeWidth="2.5" strokeDasharray="4 4" />
                <circle cx="96" cy="144" r="3.2" fill="#E9C46A" stroke="none" />
                <circle cx="96" cy="158" r="3.2" fill="#E9C46A" stroke="none" />
                <circle cx="122" cy="148" r="4" fill="#E9C46A" stroke="none" />
                {/* Cute Striped Sleeping Nightcap perched between eye stalks! */}
                <path d="M88 110 C92 78 114 74 124 92 C132 82 144 88 140 100 C134 102 126 106 122 110 Z" fill="#2A9D8F" />
                <path d="M92 98 Q106 90 118 98" fill="none" stroke="#E9C46A" strokeWidth="3.5" />
                <rect x="85" y="106" width="40" height="9" rx="4.5" fill="#FDF6E9" />
                <circle cx="143" cy="96" r="6.5" fill="#E9C46A" />
                {/* Eyes on stalks */}
                <RiggedEye cx={80} cy={82} r={9} gazeX={eye.gazeX} gazeY={eye.gazeY} blink={eye.blink} happyArc={mood === 'success'} />
                <RiggedEye cx={130} cy={82} r={9} gazeX={eye.gazeX} gazeY={eye.gazeY} blink={eye.blink} happyArc={mood === 'success'} />
                {/* Mouth */}
                {mood === 'success' ? (
                  <path d="M90 140Q105 156 120 140Z" fill="#FDF6E9" />
                ) : mood === 'fail' ? (
                  <path d="M93 148Q105 139 117 148" fill="none" />
                ) : (
                  <path d="M92 142Q105 151 118 142" fill="none" />
                )}
              </g>
            )}

            {species === 'seahorse' && (
              <g className="customer-seahorse">
                {/* Dorsal fin */}
                <path d="M74 104C52 98 48 128 66 136Z" fill="#6EC5B8" />
                {/* Curled Seahorse body */}
                <path
                  d="M114 52C140 52 148 76 136 92C126 106 132 126 128 146C124 166 112 184 92 184C76 184 68 172 74 160C80 150 94 154 94 164C94 170 86 172 82 168"
                  fill="#F4A261"
                />
                <path
                  d="M114 52C86 52 74 74 80 100C86 126 76 150 74 162C70 176 80 186 96 184C116 182 128 164 130 142C132 122 128 106 136 92C148 76 140 52 114 52Z"
                  fill="#F4A261"
                />
                {/* Cozy Knitted Winter Vest on Seahorse torso! */}
                <path
                  d="M80 112 H130 L128 150 H78 Z"
                  fill="#2A9D8F"
                />
                <polyline
                  points="80,132 90,125 100,132 110,125 120,132 129,126"
                  fill="none"
                  stroke="#E9C46A"
                  strokeWidth="3.2"
                />
                {/* Warm Wrapped Winter Scarf */}
                <rect x="78" y="98" width="56" height="15" rx="7" fill="#E76F51" />
                <path d="M84 111 L72 138 L85 142 L95 113 Z" fill="#E76F51" />
                <line x1="98" y1="100" x2="98" y2="112" stroke="#FDF6E9" strokeWidth="2.5" />
                <line x1="116" y1="100" x2="116" y2="112" stroke="#FDF6E9" strokeWidth="2.5" />
                {/* Knitted Winter Beanie with Pom-Pom */}
                <g transform="rotate(-12 112 54)">
                  <path d="M84 58 C88 30 136 30 140 58 Z" fill="#E76F51" />
                  <rect x="81" y="54" width="62" height="11" rx="5.5" fill="#FDF6E9" />
                  <circle cx="112" cy="27" r="9" fill="#E9C46A" />
                </g>
                {/* Cute trumpet snout */}
                <path d="M134 78L162 82C166 83 166 93 160 94L132 94Z" fill="#F4A261" />
                {/* Eye */}
                <RiggedEye cx={116} cy={78} r={8.5} gazeX={eye.gazeX} gazeY={eye.gazeY} blink={eye.blink} happyArc={mood === 'success'} />
                {/* Cheek */}
                <circle cx="105" cy="92" r="5" fill="#E76F51" opacity="0.45" stroke="none" />
              </g>
            )}

            {species === 'whale' && (
              <g className="customer-whale">
                {/* Playful water spout */}
                <path d="M102 68C100 46 84 38 78 44" fill="none" stroke="#6EC5B8" strokeWidth="4" />
                <path d="M106 68C108 46 124 38 130 44" fill="none" stroke="#6EC5B8" strokeWidth="4" />
                {/* Tail fluke */}
                <path d="M44 152C20 144 14 118 28 108C36 118 42 126 48 130C46 116 54 104 64 110C66 124 62 140 54 152Z" fill="#2A9D8F" />
                {/* Big round baby whale body */}
                <path
                  d="M44 152C44 96 76 66 122 66C166 66 186 98 186 142C186 170 162 184 122 184C84 184 56 174 44 152Z"
                  fill="#2A9D8F"
                />
                {/* Striped Summer Beach Swim-Tank across Whale torso! */}
                <path
                  d="M54 122 C76 110 106 112 118 144 C112 162 110 174 114 182 C82 182 58 172 48 152 C48 140 50 130 54 122 Z"
                  fill="#E76F51"
                />
                <path d="M52 140 Q84 134 114 146" fill="none" stroke="#FDF6E9" strokeWidth="5.5" />
                <path d="M54 158 Q84 154 112 164" fill="none" stroke="#E9C46A" strokeWidth="5.5" />
                {/* Cream striped whale belly */}
                <path
                  d="M114 183C156 183 182 170 184 146C162 152 134 150 116 144C108 160 108 174 114 183Z"
                  fill="#FDF6E9"
                  stroke="none"
                />
                <path d="M114 183C156 183 182 170 184 146C162 152 134 150 116 144" fill="none" />
                {/* Side flipper */}
                <path d="M102 148C86 162 88 180 102 182C112 182 118 168 116 154Z" fill="#6EC5B8" />
                {/* Jaunty Golden Summer Straw Sunhat tilted beside spout! */}
                <g transform="rotate(14 144 74)">
                  <ellipse cx="144" cy="76" rx="34" ry="8" fill="#E9C46A" />
                  <path d="M122 74 C124 54 164 54 166 74 Z" fill="#E9C46A" />
                  <path d="M123 70 H165" stroke="#E76F51" strokeWidth="5.5" />
                </g>
                {/* Eyes */}
                <RiggedEye cx={136} cy={118} r={8.5} gazeX={eye.gazeX} gazeY={eye.gazeY} blink={eye.blink} happyArc={mood === 'success'} />
                <RiggedEye cx={166} cy={118} r={8.5} gazeX={eye.gazeX} gazeY={eye.gazeY} blink={eye.blink} happyArc={mood === 'success'} />
                {/* Cool Summer Beach Shades (sheer lenses so blinking eyes remain visible!) */}
                <g>
                  <rect x="123" y="109" width="24" height="17" rx="7" fill="#E9C46A" fillOpacity="0.3" stroke="#E76F51" strokeWidth="3.2" />
                  <rect x="154" y="109" width="24" height="17" rx="7" fill="#E9C46A" fillOpacity="0.3" stroke="#E76F51" strokeWidth="3.2" />
                  <line x1="147" y1="117" x2="154" y2="117" stroke="#E76F51" strokeWidth="3.2" />
                </g>
                {/* Mouth */}
                {mood === 'success' ? (
                  <path d="M138 140Q154 156 170 138Z" fill="#E76F51" />
                ) : mood === 'fail' ? (
                  <path d="M140 148Q152 138 164 148" fill="none" />
                ) : (
                  <path d="M136 140Q154 151 174 138" fill="none" />
                )}
              </g>
            )}

            {/* Funny fail reaction overlays */}
            {mood === 'fail' && failReaction === 'freeze' && (
              <g className="fail-icicles">
                <polygon points="74,64 80,84 86,64" fill="#6EC5B8" />
                <polygon points="104,54 110,76 116,54" fill="#6EC5B8" />
                <polygon points="128,66 134,82 140,66" fill="#6EC5B8" />
              </g>
            )}
            {mood === 'fail' && failReaction === 'sweat' && (
              <g className="fail-sweat">
                <path d="M182 72C182 72 190 84 190 89C190 94 186 98 182 98C178 98 174 94 174 89C174 84 182 72 182 72Z" fill="#6EC5B8" />
                <path d="M116 62C116 62 122 72 122 76C122 80 119 82 116 82C113 82 110 80 110 76C110 72 116 62 116 62Z" fill="#6EC5B8" />
              </g>
            )}
            {mood === 'fail' && failReaction === 'dark' && (
              <g className="fail-dark">
                <path
                  d="M72 48C66 48 62 42 66 36C68 28 80 24 88 28C96 20 114 22 118 32C128 32 134 42 128 48Z"
                  fill="#1B3B4B"
                  opacity="0.82"
                />
                <path d="M96 48L90 60L100 58L94 70" fill="none" stroke="#E9C46A" strokeWidth="3" />
              </g>
            )}
          </g>
        </svg>
      </div>
    </div>
  );
}
