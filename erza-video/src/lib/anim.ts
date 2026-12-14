import {Easing, spring} from 'remotion';
import {VIDEO} from '../config';

export type EaseFn = (t: number) => number;

/** Entrances: expo-out. */
export const EXPO_OUT: EaseFn = Easing.bezier(0.16, 1, 0.3, 1);
/** Exits. */
export const EASE_IN: EaseFn = Easing.bezier(0.55, 0, 0.85, 0.3);
/** Moves between two resting positions. */
export const EASE_IN_OUT: EaseFn = Easing.bezier(0.65, 0, 0.35, 1);
/** Softer in-out for camera drift. */
export const SINE_IN_OUT: EaseFn = Easing.bezier(0.37, 0, 0.63, 1);
export const CUBIC_OUT: EaseFn = Easing.bezier(0.33, 1, 0.68, 1);

export const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
export const mix = (a: number, b: number, t: number) => a + (b - a) * t;

/** Eased 0..1 progress of an animation starting at `start` (frames) lasting `dur` frames. */
export const prog = (frame: number, start: number, dur: number, ease: EaseFn = EXPO_OUT) => {
  if (dur <= 0) return frame >= start ? 1 : 0;
  return ease(clamp((frame - start) / dur));
};

/** Fade in at `inAt`, fade out at `outAt` (frames). */
export const inOut = (frame: number, inAt: number, inDur: number, outAt: number, outDur: number) =>
  prog(frame, inAt, inDur) * (1 - prog(frame, outAt, outDur, EASE_IN));

/* ------------------------------------------------------------------ */
/* Springs: slight overshoot, settles in under 400 ms                   */
/* ------------------------------------------------------------------ */
const CARD_SPRING = {mass: 0.7, damping: 21, stiffness: 300};
const SPRING_TABLE = Array.from({length: 61}, (_, i) =>
  spring({frame: i, fps: VIDEO.fps, config: CARD_SPRING}),
);
export const springAt = (f: number) => {
  if (f <= 0) return 0;
  if (f >= 60) return 1;
  const i = Math.floor(f);
  const r = f - i;
  return SPRING_TABLE[i] * (1 - r) + SPRING_TABLE[Math.min(60, i + 1)] * r;
};

const POP_SPRING = {mass: 0.6, damping: 12, stiffness: 260};
const POP_TABLE = Array.from({length: 61}, (_, i) => spring({frame: i, fps: VIDEO.fps, config: POP_SPRING}));
/** Bouncier spring for small UI pops (chips, pills, stars). */
export const popAt = (f: number) => {
  if (f <= 0) return 0;
  if (f >= 60) return 1;
  const i = Math.floor(f);
  const r = f - i;
  return POP_TABLE[i] * (1 - r) + POP_TABLE[Math.min(60, i + 1)] * r;
};

/* ------------------------------------------------------------------ */
/* Keyframes                                                           */
/* ------------------------------------------------------------------ */
export type Key = [frame: number, value: number, ease?: EaseFn];

/** Piecewise keyframe interpolation. Each key's easing applies to the segment arriving at it. */
export const keys = (frame: number, ks: Key[]): number => {
  if (frame <= ks[0][0]) return ks[0][1];
  for (let i = 1; i < ks.length; i++) {
    const [f1, v1, e] = ks[i];
    const [f0, v0] = ks[i - 1];
    if (frame <= f1) {
      if (f1 === f0) return v1;
      const t = (frame - f0) / (f1 - f0);
      return v0 + (v1 - v0) * (e ?? EASE_IN_OUT)(t);
    }
  }
  return ks[ks.length - 1][1];
};

/* ------------------------------------------------------------------ */
/* Geometry                                                            */
/* ------------------------------------------------------------------ */
/** Rounded-rect path that starts at the top centre. `dir` 1 = clockwise, -1 = counter-clockwise. */
export const roundRectPath = (cx: number, cy: number, w: number, h: number, r: number, dir: 1 | -1 = 1) => {
  const x0 = cx - w / 2;
  const y0 = cy - h / 2;
  const x1 = cx + w / 2;
  const y1 = cy + h / 2;
  r = Math.min(r, w / 2, h / 2);
  if (dir === 1) {
    return [
      `M ${cx} ${y0}`,
      `L ${x1 - r} ${y0}`,
      `A ${r} ${r} 0 0 1 ${x1} ${y0 + r}`,
      `L ${x1} ${y1 - r}`,
      `A ${r} ${r} 0 0 1 ${x1 - r} ${y1}`,
      `L ${x0 + r} ${y1}`,
      `A ${r} ${r} 0 0 1 ${x0} ${y1 - r}`,
      `L ${x0} ${y0 + r}`,
      `A ${r} ${r} 0 0 1 ${x0 + r} ${y0}`,
      `L ${cx} ${y0}`,
    ].join(' ');
  }
  return [
    `M ${cx} ${y0}`,
    `L ${x0 + r} ${y0}`,
    `A ${r} ${r} 0 0 0 ${x0} ${y0 + r}`,
    `L ${x0} ${y1 - r}`,
    `A ${r} ${r} 0 0 0 ${x0 + r} ${y1}`,
    `L ${x1 - r} ${y1}`,
    `A ${r} ${r} 0 0 0 ${x1} ${y1 - r}`,
    `L ${x1} ${y0 + r}`,
    `A ${r} ${r} 0 0 0 ${x1 - r} ${y0}`,
    `L ${cx} ${y0}`,
  ].join(' ');
};

export const roundRectPerimeter = (w: number, h: number, r: number) => {
  r = Math.min(r, w / 2, h / 2);
  return 2 * (w + h) - 8 * r + 2 * Math.PI * r;
};

/** Bounce a coordinate between lo and hi (triangle wave). */
export const bounce = (x: number, lo: number, hi: number) => {
  const L = hi - lo;
  const u = (((x - lo) % (2 * L)) + 2 * L) % (2 * L);
  return lo + (u < L ? u : 2 * L - u);
};
