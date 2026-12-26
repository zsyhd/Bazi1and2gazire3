import React, { useEffect, useRef } from 'react';

const INK = '#1B3B4B';
const POOL_SIZE = 24;

interface Particle {
  active: boolean;
  kind: 'starfish' | 'shell' | 'bubble';
  x: number;
  y: number;
  vx: number;
  vy: number;
  rot: number;
  vrot: number;
  scale: number;
  life: number;
  maxLife: number;
  color: string;
}

const COLORS = ['#E9C46A', '#F4A261', '#E76F51', '#6EC5B8', '#2A9D8F'];

/**
 * Pooled Underwater Celebration SVG Particles (starfish, tiny shells, bubbles)
 * Uses fixed ring buffer & direct DOM transforms inside rAF so React never re-renders at 60Hz.
 */
export function CelebrationParticles({
  burstKey,
  clearKey = 0,
}: {
  burstKey: number;
  clearKey?: number;
}) {
  const poolRef = useRef<Particle[]>(
    Array.from({ length: POOL_SIZE }, (_, idx) => ({
      active: false,
      kind: idx % 3 === 0 ? 'starfish' : idx % 3 === 1 ? 'shell' : 'bubble',
      x: 500,
      y: 350,
      vx: 0,
      vy: 0,
      rot: 0,
      vrot: 0,
      scale: 1,
      life: 0,
      maxLife: 1.8,
      color: COLORS[idx % COLORS.length],
    })),
  );
  const nodeRefs = useRef<(SVGGElement | null)[]>([]);

  useEffect(() => {
    if (clearKey <= 0) return;
    const pool = poolRef.current;
    for (let i = 0; i < POOL_SIZE; i++) {
      pool[i].active = false;
      const el = nodeRefs.current[i];
      if (el) el.setAttribute('opacity', '0');
    }
  }, [clearKey]);

  useEffect(() => {
    if (burstKey <= 0) return;
    const pool = poolRef.current;
    for (let i = 0; i < POOL_SIZE; i++) {
      const p = pool[i];
      p.active = true;
      p.x = 240 + Math.random() * 520;
      p.y = 330 + Math.random() * 90;
      p.vx = (Math.random() - 0.5) * 190;
      p.vy = -(160 + Math.random() * 210);
      p.rot = Math.random() * 360;
      p.vrot = (Math.random() - 0.5) * 200;
      p.scale = 0.75 + Math.random() * 0.6;
      p.life = 0;
      p.maxLife = 1.45 + Math.random() * 0.75;
    }
  }, [burstKey]);

  useEffect(() => {
    let rafId = 0;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      const pool = poolRef.current;

      for (let i = 0; i < POOL_SIZE; i++) {
        const p = pool[i];
        const el = nodeRefs.current[i];
        if (!el) continue;

        if (!p.active) {
          el.setAttribute('opacity', '0');
          continue;
        }

        p.life += dt;
        if (p.life >= p.maxLife) {
          p.active = false;
          el.setAttribute('opacity', '0');
          continue;
        }

        // Underwater drag + gentle buoyancy/gravity
        p.vx *= 0.985;
        if (p.kind === 'bubble') {
          p.vy -= 42 * dt; // bubbles float up
          p.x += Math.sin(p.life * 7 + i) * 0.7;
        } else {
          p.vy += 210 * dt; // gentle underwater gravity
        }
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.rot += p.vrot * dt;

        const fade = Math.max(0, 1 - Math.pow(p.life / p.maxLife, 2));
        el.setAttribute(
          'transform',
          `translate(${p.x.toFixed(1)}, ${p.y.toFixed(1)}) rotate(${p.rot.toFixed(0)}) scale(${p.scale.toFixed(2)})`,
        );
        el.setAttribute('opacity', fade.toFixed(2));
      }

      rafId = requestAnimationFrame(step);
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <svg
      viewBox="0 0 1000 500"
      preserveAspectRatio="xMidYMid slice"
      className="pointer-events-none fixed inset-0 w-full h-full z-40"
      aria-hidden="true"
    >
      {poolRef.current.map((p, idx) => (
        <g
          key={idx}
          ref={(el) => {
            nodeRefs.current[idx] = el;
          }}
          opacity="0"
          stroke={INK}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {p.kind === 'starfish' && (
            <path
              d="M0 -13 L3.6 -4 L13 -3 L5.8 3.2 L8 12.5 L0 7.4 L-8 12.5 L-5.8 3.2 L-13 -3 L-3.6 -4 Z"
              fill={p.color}
            />
          )}
          {p.kind === 'shell' && (
            <path
              d="M0 -10 C-8 -10 -12 -3 -10 5 C-8 9 -4 11 0 11 C4 11 8 9 10 5 C12 -3 8 -10 0 -10 Z"
              fill={p.color}
            />
          )}
          {p.kind === 'bubble' && (
            <>
              <circle cx="0" cy="0" r="8" fill="#6EC5B8" fillOpacity="0.45" />
              <circle cx="-2.5" cy="-2.5" r="2.2" fill="#FFFFFF" stroke="none" />
            </>
          )}
        </g>
      ))}
    </svg>
  );
}
