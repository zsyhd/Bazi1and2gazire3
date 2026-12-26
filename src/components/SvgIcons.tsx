import React from 'react';
import type { ClueType, ItemId } from '../game/customers';

const INK = '#1B3B4B';

export function ClueIconSvg({
  type,
  className = 'w-10 h-10',
}: {
  type: ClueType;
  className?: string;
}) {
  if (type === 'snow') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <g stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" fill="none">
          <circle cx="32" cy="32" r="10" fill="#6EC5B8" />
          <line x1="32" y1="8" x2="32" y2="56" />
          <line x1="8" y1="32" x2="56" y2="32" />
          <line x1="15" y1="15" x2="49" y2="49" />
          <line x1="49" y1="15" x2="15" y2="49" />
          <polyline points="26,13 32,19 38,13" />
          <polyline points="26,51 32,45 38,51" />
          <polyline points="13,26 19,32 13,38" />
          <polyline points="51,26 45,32 51,38" />
          <circle cx="32" cy="32" r="4" fill="#FDF6E9" />
        </g>
      </svg>
    );
  }

  if (type === 'sun') {
    return (
      <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
        <g stroke={INK} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="32" y1="6" x2="32" y2="14" />
          <line x1="32" y1="50" x2="32" y2="58" />
          <line x1="6" y1="32" x2="14" y2="32" />
          <line x1="50" y1="32" x2="58" y2="32" />
          <line x1="13" y1="13" x2="19" y2="19" />
          <line x1="45" y1="45" x2="51" y2="51" />
          <line x1="51" y1="13" x2="45" y2="19" />
          <line x1="19" y1="45" x2="13" y2="51" />
          <circle cx="32" cy="32" r="14" fill="#E9C46A" />
          <circle cx="32" cy="32" r="9" fill="#F4A261" stroke="none" />
          <circle cx="27" cy="27" r="2.5" fill="#FDF6E9" stroke="none" />
        </g>
      </svg>
    );
  }

  // Moon clue (darkness / night)
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <g stroke={INK} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="32" cy="32" r="24" fill="#1B3B4B" stroke="none" opacity="0.12" />
        <path
          d="M39 13C27 13 18 22 18 34C18 45 27 53 39 53C44 53 48 51 51 48C42 49 34 42 34 32C34 23 41 16 49 15C46 13.7 42.6 13 39 13Z"
          fill="#E9C46A"
        />
        <path
          d="M46 18L47.8 22.2L52 24L47.8 25.8L46 30L44.2 25.8L40 24L44.2 22.2Z"
          fill="#F4A261"
          strokeWidth="2.2"
        />
        <circle cx="51" cy="36" r="2.4" fill="#FDF6E9" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function ItemIconSvg({
  item,
  className = 'w-12 h-12',
}: {
  item: ItemId;
  className?: string;
}) {
  if (item === 'soup') {
    return (
      <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
        <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Warm rising steam */}
          <path d="M25 22C23 17 27 14 25 10" fill="none" stroke="#E76F51" strokeWidth="3" />
          <path d="M36 20C34 15 38 12 36 7" fill="none" stroke="#E76F51" strokeWidth="3" />
          <path d="M47 22C45 17 49 14 47 10" fill="none" stroke="#E76F51" strokeWidth="3" />
          {/* Wooden spoon peeking out */}
          <path d="M48 31L58 17" stroke="#B57642" strokeWidth="4.5" />
          <path d="M48 31L58 17" stroke={INK} strokeWidth="2" />
          {/* Bowl body */}
          <path d="M12 32H60C60 49 50 58 36 58C22 58 12 49 12 32Z" fill="#E76F51" />
          {/* Soup surface */}
          <ellipse cx="36" cy="32" rx="24" ry="7" fill="#F4A261" />
          {/* Soup toppings */}
          <circle cx="28" cy="32" r="3" fill="#E9C46A" strokeWidth="2" />
          <circle cx="42" cy="33" r="3.2" fill="#2A9D8F" strokeWidth="2" />
          {/* Bowl decorative stripe & foot */}
          <path d="M18 44C24 47 48 47 54 44" fill="none" stroke="#FDF6E9" strokeWidth="3" />
          <rect x="26" y="57" width="20" height="6" rx="3" fill="#D99B66" />
        </g>
      </svg>
    );
  }

  if (item === 'icecream') {
    return (
      <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
        <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          {/* Waffle Cone */}
          <path d="M23 37 L36 65 L49 37 Z" fill="#D99B66" />
          <line x1="28" y1="45" x2="43" y2="45" stroke="#B57642" strokeWidth="2.2" />
          <line x1="31" y1="53" x2="40" y2="53" stroke="#B57642" strokeWidth="2.2" />
          <path d="M23 37 L36 65 L49 37 Z" fill="none" />
          {/* Bottom Mint/Aqua Sea Scoop */}
          <circle cx="29" cy="33" r="11" fill="#6EC5B8" />
          <circle cx="43" cy="33" r="11" fill="#2A9D8F" />
          {/* Top Creamy Sea-Berry Scoop */}
          <circle cx="36" cy="23" r="12" fill="#FDF6E9" />
          {/* Cute Coral Cherry Pearl on Top */}
          <circle cx="36" cy="10" r="4.5" fill="#E76F51" />
          <circle cx="34.5" cy="8.5" r="1.4" fill="#FDF6E9" stroke="none" />
          {/* Tiny Sea-Gold Sprinkles */}
          <line x1="30" y1="20" x2="33" y2="23" stroke="#E9C46A" strokeWidth="2.8" />
          <line x1="40" y1="21" x2="43" y2="19" stroke="#E76F51" strokeWidth="2.8" />
          <line x1="35" y1="27" x2="38" y2="29" stroke="#2A9D8F" strokeWidth="2.8" />
        </g>
      </svg>
    );
  }

  // Glowing night lantern
  return (
    <svg viewBox="0 0 72 72" className={className} aria-hidden="true">
      <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {/* Top handle */}
        <path d="M28 17C28 10 44 10 44 17" fill="none" />
        {/* Wooden lantern cap */}
        <rect x="24" y="16" width="24" height="7" rx="3" fill="#D99B66" />
        {/* Glass dome */}
        <path d="M22 23H50L53 50C53 55 48 59 43 59H29C24 59 19 55 19 50L22 23Z" fill="#E9C46A" />
        {/* Inner glow core */}
        <ellipse cx="36" cy="41" rx="11" ry="12" fill="#FDF6E9" stroke="none" />
        {/* Tiny firefly star inside */}
        <path
          d="M36 33L38.2 38.5L44 40.5L38.2 42.5L36 48L33.8 42.5L28 40.5L33.8 38.5Z"
          fill="#F4A261"
          strokeWidth="2.2"
        />
        {/* Re-outline glass dome */}
        <path d="M22 23H50L53 50C53 55 48 59 43 59H29C24 59 19 55 19 50L22 23Z" fill="none" />
        {/* Base */}
        <rect x="23" y="57" width="26" height="6" rx="3" fill="#B57642" />
      </g>
    </svg>
  );
}

export function StarSvg({
  filled = true,
  className = 'w-8 h-8',
}: {
  filled?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true">
      <path
        d="M24 5L29.6 16.4L42.2 18.2L33.1 27L35.3 39.5L24 33.5L12.7 39.5L14.9 27L5.8 18.2L18.4 16.4Z"
        fill={filled ? '#E9C46A' : '#FDF6E9'}
        stroke={INK}
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {filled && (
        <path
          d="M24 10L26.5 16.5L21.5 18.5Z"
          fill="#FDF6E9"
          opacity="0.7"
        />
      )}
    </svg>
  );
}

export function SeashellThumbSvg({ className = 'w-12 h-12' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <g stroke={INK} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
        {/* Outer scalloped shell */}
        <path
          d="M32 10C18 10 9 21 10 34C11 43 18 49 24 52L22 56H42L40 52C46 49 53 43 54 34C55 21 46 10 32 10Z"
          fill="#E76F51"
        />
        {/* Inner golden highlight fan */}
        <path
          d="M32 16C23 16 17 24 18 34C19 41 24 46 32 48C40 46 45 41 46 34C47 24 41 16 32 16Z"
          fill="#F4A261"
          stroke="none"
        />
        {/* Shell ridges */}
        <line x1="32" y1="12" x2="32" y2="50" strokeWidth="2.6" />
        <path d="M21 16C24 27 27 38 29 50" fill="none" strokeWidth="2.4" />
        <path d="M43 16C40 27 37 38 35 50" fill="none" strokeWidth="2.4" />
        <path d="M13 26C19 33 23 41 26 50" fill="none" strokeWidth="2.4" />
        <path d="M51 26C45 33 41 41 38 50" fill="none" strokeWidth="2.4" />
        {/* Hinge base */}
        <rect x="22" y="49" width="20" height="7" rx="3.5" fill="#E9C46A" />
      </g>
    </svg>
  );
}

export function SoundIconSvg({
  muted,
  className = 'w-6 h-6',
}: {
  muted: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <g stroke={INK} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 15H14L23 8V32L14 25H7Z" fill="#E9C46A" />
        {muted ? (
          <>
            <line x1="28" y1="15" x2="36" y2="25" stroke="#E76F51" strokeWidth="3.5" />
            <line x1="36" y1="15" x2="28" y2="25" stroke="#E76F51" strokeWidth="3.5" />
          </>
        ) : (
          <>
            <path d="M28 14C31 17 31 23 28 26" fill="none" />
            <path d="M32 10C37 15 37 25 32 30" fill="none" />
          </>
        )}
      </g>
    </svg>
  );
}

export function CheckIconSvg({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="13" fill="#2A9D8F" stroke={INK} strokeWidth="2.8" />
      <path
        d="M10 16.5L14.2 20.8L22.5 11.5"
        fill="none"
        stroke="#FDF6E9"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
