/**
 * Pure timeline logic shared by the video and the sound-effects generator.
 * No React / Remotion imports here, so `tsx scripts/make-sfx.ts` can load it.
 */
import {AppId, FLOOD_POOL, PIPELINE_CARDS, T, TEXT, VIDEO} from './config';

export const F = (sec: number) => Math.round(sec * VIDEO.fps);
export const TOTAL_FRAMES = F(VIDEO.durationSec);

/* ------------------------------------------------------------------ */
/* Deterministic pseudo-random                                         */
/* ------------------------------------------------------------------ */
export const rand = (seed: number) => {
  const x = Math.sin(seed * 12.9898 + 78.233) * 43758.5453;
  return x - Math.floor(x);
};

/* ------------------------------------------------------------------ */
/* The flood (scenes 1-2)                                              */
/* ------------------------------------------------------------------ */
export type Arrival = {
  f: number; // frame on the flood timeline
  app: AppId;
  title: string;
  body: string;
  kind: 'normal' | 'ananya' | 'burier';
};

const buildArrivals = (): Arrival[] => {
  const out: Arrival[] = [];
  let pool = 0;
  const next = () => FLOOD_POOL[pool++ % FLOOD_POOL.length];

  // Ramp: slow at first, then faster until it is a waterfall.
  let t = T.firstNotif;
  while (t < T.rampEnd) {
    out.push({f: F(t), ...next(), kind: 'normal'});
    const u = (t - T.firstNotif) / (T.rampEnd - T.firstNotif);
    const gap = T.rampStartGap * Math.pow(T.rampEndGap / T.rampStartGap, Math.pow(u, 0.7));
    t += gap;
  }

  // Ananya's first message, then three notifications bury it.
  out.push({f: F(T.ananya1), app: 'chatly', title: TEXT.girlfriend, body: TEXT.ananya1, kind: 'ananya'});
  T.buriers.forEach((b, i) => out.push({f: F(b), ...TEXT.buriers[i], kind: 'burier'}));

  for (t = T.floodResume; t < T.ananya2 - 0.2; t += T.floodResumeGap) {
    out.push({f: F(t), ...next(), kind: 'normal'});
  }

  // Ananya's second message, buried by the final waterfall.
  out.push({f: F(T.ananya2), app: 'chatly', title: TEXT.girlfriend, body: TEXT.ananya2, kind: 'ananya'});
  for (t = T.waterfall2; t < T.floodEnd; t += T.waterfall2Gap) {
    out.push({f: F(t), ...next(), kind: 'normal'});
  }

  return out.sort((a, b) => a.f - b.f);
};

export const ARRIVALS = buildArrivals();

/** Notification counter shown during the flood. */
export const counterAt = (floodFrame: number) => {
  const arrived = ARRIVALS.filter((a) => a.f <= floodFrame).length;
  return Math.round((TEXT.counterTarget * arrived) / ARRIVALS.length);
};

/** Lock-screen clock: the day passes during the flood (9:00 -> 10:47 PM at the break-up). */
export const floodClockMinutes = (floodFrame: number) => {
  const u = Math.min(1, Math.max(0, floodFrame / F(T.breakup)));
  return 9 * 60 + Math.round(u * (22 * 60 + 47 - 9 * 60));
};

export const formatClock = (minutes: number) => {
  const m = ((Math.round(minutes) % 1440) + 1440) % 1440;
  const h = Math.floor(m / 60) % 12 || 12;
  return `${h}:${String(m % 60).padStart(2, '0')}`;
};

/* ------------------------------------------------------------------ */
/* Sound effects timeline                                              */
/* ------------------------------------------------------------------ */
export type SfxType =
  | 'buzz'
  | 'pop'
  | 'popMsg'
  | 'popLow'
  | 'thunk'
  | 'dust'
  | 'whoosh'
  | 'rewind'
  | 'chime'
  | 'swell'
  | 'sparkle'
  | 'tap'
  | 'toggle'
  | 'star'
  | 'blip'
  | 'tick'
  | 'send'
  | 'receive'
  | 'key'
  | 'sub'
  | 'shimmer'
  | 'sweep'
  | 'bed';

export type Sfx = {t: number; type: SfxType; pitch?: number; gain?: number; pan?: number; dur?: number};

export const sfxEvents = (): Sfx[] => {
  const ev: Sfx[] = [];
  const fps = VIDEO.fps;

  // A quiet warm bed under the whole film, so the cuts never drop to dead silence.
  ev.push({t: 0.6, type: 'bed', gain: 1, dur: T.fadeOut + 0.6 - 0.6});

  // Scene transitions: one designed sound per light sweep (riser, panned whoosh, soft low hit).
  T.cuts.forEach((c, i) => ev.push({t: c, type: 'sweep', gain: 0.8, pan: i % 2 ? -1 : 1}));

  // Scene 1: a single buzz on black.
  ev.push({t: T.buzz, type: 'buzz', gain: 0.9});

  // Flood pops (quieter as they get denser so the mix stays clean).
  ARRIVALS.forEach((a, i) => {
    const prev = i > 0 ? ARRIVALS[i - 1].f : a.f - 60;
    const gapSec = (a.f - prev) / fps;
    const density = Math.min(1, Math.max(0.32, gapSec / 0.35));
    const t = a.f / fps;
    if (a.kind === 'ananya') {
      ev.push({t, type: 'popMsg', gain: 0.85});
    } else {
      ev.push({
        t,
        type: 'pop',
        pitch: 0.82 + rand(i * 3.1) * 0.42,
        gain: 0.62 * density,
        pan: (rand(i * 7.7) - 0.5) * 0.7,
      });
    }
  });
  ev.push({t: T.clear, type: 'whoosh', gain: 0.35, dur: 0.6, pitch: 0.7});
  ev.push({t: T.breakup, type: 'popLow', gain: 0.8});
  // ...then 1.5 s of silence.
  ev.push({t: T.s2Head2In, type: 'sub', gain: 0.7});

  // Scene 3: rewind, then the logo forms out of light.
  ev.push({t: T.rewindStart, type: 'rewind', gain: 0.85, dur: T.rewindEnd - T.rewindStart});
  ev.push({t: T.rewindEnd - 0.05, type: 'swell', gain: 0.7, dur: 3.6});
  ev.push({t: T.logoForm + 0.55, type: 'sparkle', gain: 0.55});

  // Scene 4: setup taps.
  ev.push({t: T.beat2, type: 'whoosh', gain: 0.18, dur: 0.35, pitch: 1.4});
  ev.push({t: T.beat3, type: 'whoosh', gain: 0.18, dur: 0.35, pitch: 1.4});
  ev.push({t: T.tapStar, type: 'tap', gain: 0.6});
  ev.push({t: T.tapStar + 0.03, type: 'star', gain: 0.6});
  ev.push({t: T.tapWorking, type: 'tap', gain: 0.6});
  ev.push({t: T.tapWorking + 0.04, type: 'toggle', gain: 0.55});
  T.tapRules.forEach((t, i) => {
    ev.push({t, type: 'tap', gain: 0.5});
    ev.push({t: t + 0.04, type: 'toggle', gain: 0.5, pitch: 1 + i * 0.06});
  });

  // Scene 5: pipeline.
  ev.push({t: T.pipelineIn, type: 'shimmer', gain: 0.35, dur: 0.9});
  PIPELINE_CARDS.forEach((c, ci) => {
    ev.push({t: c.notifAt, type: 'pop', gain: 0.55, pitch: 1.05});
    ev.push({t: c.lift, type: 'whoosh', gain: 0.22, dur: 0.4, pitch: 1.25});
    c.nodes.forEach((n, ni) => ev.push({t: n, type: 'blip', gain: 0.4, pitch: [1, 1.26, 1.5, 2][ni]}));
    c.context.forEach((_, k) => ev.push({t: c.nodes[1] + 0.12 + k * 0.08, type: 'tick', gain: 0.35, pitch: 1.2}));
    if (c.rule) ev.push({t: c.nodes[2] + 0.12, type: 'tick', gain: 0.45, pitch: 1.6});
    // Dial ticks while the score counts up.
    const steps = Math.max(3, Math.round(c.score * 2));
    for (let k = 1; k <= steps; k++) {
      const u = k / steps;
      const tt = c.nodes[3] + 0.08 + (1 - Math.pow(1 - u, 1 / 3)) * c.countDur * 0.98;
      ev.push({t: tt, type: 'tick', gain: 0.16 + 0.1 * u, pitch: 0.9 + u * 0.9});
    }
    if (c.decision === 'priority') ev.push({t: c.decisionAt, type: 'chime', gain: 0.75});
    if (c.decision === 'muted') {
      ev.push({t: c.decisionAt, type: 'thunk', gain: 0.6});
      ev.push({t: c.exitAt, type: 'dust', gain: 0.45, dur: 0.7});
    }
    if (c.decision === 'silent') ev.push({t: c.decisionAt, type: 'tick', gain: 0.3, pitch: 0.8});
    if (c.exit === 'return') ev.push({t: c.exitAt, type: 'whoosh', gain: 0.2, dur: 0.45, pitch: 1.1 + ci * 0.1});
  });

  // Scene 6: same day, different ending.
  T.promos.forEach((t) => {
    ev.push({t: t + 0.17, type: 'thunk', gain: 0.38});
    ev.push({t: t + 0.17, type: 'dust', gain: 0.3, dur: 0.5});
  });
  ev.push({t: T.priorityAlert, type: 'chime', gain: 0.85});
  ev.push({t: T.tapReply, type: 'tap', gain: 0.55});
  const replyLen = TEXT.reply.replace('{heart}', 'x').length;
  for (let k = 0; k < replyLen; k++) {
    const t = T.typeStart + ((T.typeEnd - T.typeStart) * k) / replyLen;
    ev.push({t, type: 'key', gain: 0.3, pitch: 0.9 + rand(k * 5.3) * 0.25});
  }
  ev.push({t: T.tapSend, type: 'tap', gain: 0.5});
  ev.push({t: T.tapSend + 0.03, type: 'send', gain: 0.55});
  ev.push({t: T.heartArrives, type: 'receive', gain: 0.7});

  // Scene 7: on-device.
  ev.push({t: T.miniPipeline + 0.35, type: 'whoosh', gain: 0.25, dur: 0.5, pitch: 1.3});
  ev.push({t: T.boundary, type: 'shimmer', gain: 0.45, dur: 1.0});
  ev.push({t: T.cloudStrike, type: 'thunk', gain: 0.4});

  // Scene 8: end card.
  ev.push({t: T.morph + 0.2, type: 'swell', gain: 0.75, dur: 4.6});
  ev.push({t: T.logoFill + 0.25, type: 'sparkle', gain: 0.5});

  return ev.sort((a, b) => a.t - b.t);
};
