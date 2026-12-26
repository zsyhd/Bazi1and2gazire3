import { useEffect, useState } from 'react';
import type { EyeAnimState } from '../components/CharactersSvg';

/**
 * Asynchronous Eye Life hook:
 * - Slightly off-center resting gaze (not staring dead-straight)
 * - Subtle asynchronous micro-saccades
 * - Independent blinking schedules with vertical blinkSqueeze
 * - Optional interactive gaze override (e.g. Delfi tracking slider or hovered button)
 */
export function useEyeLife(
  seedOffsetMs: number,
  restingX: number,
  restingY: number,
  overrideGaze?: { x: number; y: number } | null,
): EyeAnimState {
  const [blink, setBlink] = useState(false);
  const [saccade, setSaccade] = useState({ x: restingX, y: restingY });

  useEffect(() => {
    let blinkTimer = 0;
    let reopenTimer = 0;
    let cancelled = false;

    const scheduleBlink = (initialDelay?: number) => {
      const delay = initialDelay ?? 2400 + Math.random() * 2900;
      blinkTimer = window.setTimeout(() => {
        if (cancelled) return;
        setBlink(true);
        reopenTimer = window.setTimeout(() => {
          if (cancelled) return;
          setBlink(false);
          scheduleBlink();
        }, 125);
      }, delay);
    };

    scheduleBlink(1200 + seedOffsetMs);
    return () => {
      cancelled = true;
      window.clearTimeout(blinkTimer);
      window.clearTimeout(reopenTimer);
    };
  }, [seedOffsetMs]);

  useEffect(() => {
    let saccadeTimer = 0;
    let cancelled = false;

    const scheduleSaccade = () => {
      const delay = 1400 + Math.random() * 2100;
      saccadeTimer = window.setTimeout(() => {
        if (cancelled) return;
        setSaccade({
          x: restingX + (Math.random() - 0.5) * 1.6,
          y: restingY + (Math.random() - 0.5) * 1.1,
        });
        scheduleSaccade();
      }, delay);
    };

    scheduleSaccade();
    return () => {
      cancelled = true;
      window.clearTimeout(saccadeTimer);
    };
  }, [restingX, restingY]);

  if (overrideGaze) {
    return {
      gazeX: overrideGaze.x,
      gazeY: overrideGaze.y,
      blink,
    };
  }

  return {
    gazeX: saccade.x,
    gazeY: saccade.y,
    blink,
  };
}
