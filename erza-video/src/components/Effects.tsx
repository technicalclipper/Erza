import React from 'react';
import {COLORS} from '../config';
import {EASE_IN, EXPO_OUT, clamp, prog} from '../lib/anim';
import {rand} from '../timeline';
import {withAlpha} from './NotificationCard';

/** Directional motion blur (SVG gaussian with separate x / y deviation). */
export const MotionBlur: React.FC<{x?: number; y?: number; style?: React.CSSProperties; children: React.ReactNode}> = ({
  x = 0,
  y = 0,
  style,
  children,
}) => {
  const id = 'mb' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  const on = x > 0.35 || y > 0.35;
  return (
    <>
      {on && (
        <svg width={0} height={0} style={{position: 'absolute'}}>
          <defs>
            <filter id={id} x="-40%" y="-60%" width="180%" height="220%" colorInterpolationFilters="sRGB">
              <feGaussianBlur stdDeviation={`${x.toFixed(2)} ${y.toFixed(2)}`} />
            </filter>
          </defs>
        </svg>
      )}
      <div style={{filter: on ? `url(#${id})` : undefined, ...style}}>{children}</div>
    </>
  );
};

/** Fingertip + ripple for a tap at (x, y). `at` is the frame of contact. */
export const Tap: React.FC<{frame: number; at: number; x: number; y: number; color?: string}> = ({
  frame,
  at,
  x,
  y,
  color = '#ffffff',
}) => {
  const d = frame - at;
  if (d < -22 || d > 40) return null;
  const appear = prog(frame, at - 20, 18, EXPO_OUT);
  const leave = prog(frame, at + 10, 22, EASE_IN);
  const press = d >= 0 && d < 8 ? 0.84 + 0.16 * (d / 8) : d < 0 ? 1 : 1;
  const tipScale = (1.35 - 0.35 * appear) * press;
  const ring = clamp(d / 26);
  return (
    <>
      {d >= 0 && (
        <div
          style={{
            position: 'absolute',
            left: x,
            top: y,
            width: 12,
            height: 12,
            marginLeft: -6,
            marginTop: -6,
            borderRadius: '50%',
            border: `2px solid ${withAlpha(color, 0.75 * (1 - ring))}`,
            background: withAlpha(color, 0.18 * (1 - ring)),
            transform: `scale(${1 + EXPO_OUT(ring) * 7})`,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          left: x,
          top: y,
          width: 44,
          height: 44,
          marginLeft: -22,
          marginTop: -22,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.22) 60%, rgba(255,255,255,0.10) 100%)',
          boxShadow: '0 4px 14px rgba(0,0,0,0.35), inset 0 0 0 1.5px rgba(255,255,255,0.65)',
          opacity: appear * (1 - leave) * 0.95,
          transform: `scale(${tipScale})`,
        }}
      />
    </>
  );
};

/** Grey dust: a card breaks into particles that drift away and fade. */
export const Dust: React.FC<{
  frame: number;
  at: number;
  x: number;
  y: number;
  w: number;
  h: number;
  seed: number;
  color?: string;
  count?: number;
  drift?: number;
}> = ({frame, at, x, y, w, h, seed, color = '#9AA0AE', count = 90, drift = 1}) => {
  const d = frame - at;
  if (d < 0 || d > 70) return null;
  return (
    <>
      {Array.from({length: count}).map((_, i) => {
        const r1 = rand(seed + i * 1.37);
        const r2 = rand(seed + i * 2.71);
        const r3 = rand(seed + i * 3.97);
        const r4 = rand(seed + i * 5.11);
        // particles release from left to right
        const delay = r1 * 14;
        const t = clamp((d - delay) / (40 + r3 * 20));
        if (d < delay) return null;
        const e = EXPO_OUT(t);
        const px = x + r1 * w + e * (30 + r2 * 90) * drift;
        const py = y + r4 * h - e * (20 + r3 * 70) * drift + t * t * 10;
        const s = 1.6 + r2 * 3.2;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: px,
              top: py,
              width: s,
              height: s,
              borderRadius: r3 > 0.6 ? '50%' : 1,
              background: color,
              opacity: (1 - t) * (0.55 + r4 * 0.45),
            }}
          />
        );
      })}
    </>
  );
};

/** Full-frame background: base colour, radial glows, and a scene-tinted wash. */
export const Background: React.FC<{glowX: number; glowY: number; indigo: number; coral: number}> = ({
  glowX,
  glowY,
  indigo,
  coral,
}) => (
  <div style={{position: 'absolute', inset: 0, background: COLORS.bg, overflow: 'hidden'}}>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(75% 85% at 50% 42%, rgba(38,36,62,0.85) 0%, rgba(11,11,16,0) 70%)',
      }}
    />
    <div
      style={{
        position: 'absolute',
        left: glowX - 700,
        top: glowY - 600,
        width: 1400,
        height: 1200,
        background: `radial-gradient(closest-side, rgba(124,108,255,${0.24 * indigo}) 0%, rgba(124,108,255,0) 100%)`,
      }}
    />
    {coral > 0 && (
      <div
        style={{
          position: 'absolute',
          left: glowX - 650,
          top: glowY - 520,
          width: 1300,
          height: 1040,
          background: `radial-gradient(closest-side, rgba(255,90,95,${0.2 * coral}) 0%, rgba(255,90,95,0) 100%)`,
        }}
      />
    )}
  </div>
);

/** Animated film grain + vignette, drawn over everything. */
export const FilmFinish: React.FC<{frame: number}> = ({frame}) => (
  <>
    <div
      style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(ellipse 75% 70% at 50% 48%, rgba(0,0,0,0) 55%, rgba(0,0,0,0.5) 100%)',
        pointerEvents: 'none',
      }}
    />
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, opacity: 0.03, mixBlendMode: 'screen'}}>
      <filter id="grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves={2} seed={frame % 97} stitchTiles="stitch" />
        <feColorMatrix type="saturate" values="0" />
      </filter>
      <rect width="100%" height="100%" filter="url(#grain)" />
    </svg>
  </>
);
