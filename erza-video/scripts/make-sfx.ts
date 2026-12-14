/**
 * Synthesizes every sound effect in code and mixes them into public/sfx/sfx.wav,
 * timed from src/config.ts (via src/timeline.ts). No downloaded audio.
 *
 *   npx tsx scripts/make-sfx.ts
 */
import {writeFileSync, mkdirSync} from 'node:fs';
import {dirname, join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {VIDEO} from '../src/config';
import {Sfx, sfxEvents} from '../src/timeline';

const SR = 48000;
const N = Math.ceil(VIDEO.durationSec * SR);
const L = new Float32Array(N);
const R = new Float32Array(N);
const SEND = new Float32Array(N); // reverb send (mono)
const TAU = Math.PI * 2;

/* deterministic noise */
let seed = 1234567;
const noise = () => {
  seed |= 0;
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return (((t ^ (t >>> 14)) >>> 0) / 4294967296) * 2 - 1;
};

const put = (i: number, v: number, pan = 0, send = 0) => {
  if (i < 0 || i >= N) return;
  const a = ((pan + 1) * Math.PI) / 4;
  L[i] += v * Math.cos(a) * Math.SQRT2;
  R[i] += v * Math.sin(a) * Math.SQRT2;
  SEND[i] += v * send;
};

/** One sine partial with an exponential decay. */
const partial = (t0: number, f0: number, f1: number, glide: number, amp: number, attack: number, decay: number, len: number, pan = 0, send = 0) => {
  const start = Math.round(t0 * SR);
  const n = Math.round(len * SR);
  let ph = 0;
  for (let k = 0; k < n; k++) {
    const t = k / SR;
    const f = glide > 0 ? f1 + (f0 - f1) * Math.exp(-t / glide) : f0;
    ph += (TAU * f) / SR;
    const env = Math.min(1, t / attack) * Math.exp(-t / decay) * (k > n - 200 ? (n - k) / 200 : 1);
    put(start + k, Math.sin(ph) * amp * env, pan, send);
  }
};

/** State-variable band-pass over noise with a time-varying centre frequency. */
const filteredNoise = (
  t0: number,
  len: number,
  amp: number,
  freqAt: (u: number) => number,
  envAt: (u: number) => number,
  q = 0.9,
  panAt: (u: number) => number = () => 0,
  send = 0,
) => {
  const start = Math.round(t0 * SR);
  const n = Math.round(len * SR);
  let low = 0;
  let band = 0;
  for (let k = 0; k < n; k++) {
    const u = k / n;
    const f = Math.min(7000, freqAt(u));
    const F1 = 2 * Math.sin((Math.PI * f) / SR);
    const x = noise();
    low += F1 * band;
    const high = x - low - q * band;
    band += F1 * high;
    put(start + k, band * amp * envAt(u), panAt(u), send);
  }
};

const click = (t0: number, amp: number, len = 0.002, pan = 0) => {
  const start = Math.round(t0 * SR);
  const n = Math.round(len * SR);
  for (let k = 0; k < n; k++) put(start + k, noise() * amp * (1 - k / n), pan, 0.02);
};

/* ------------------------------------------------------------------ */
/* Instruments                                                         */
/* ------------------------------------------------------------------ */
const synth: Record<string, (e: Sfx) => void> = {
  buzz: ({t, gain = 1}) => {
    // two pulses of a small vibration motor
    for (const [s, d] of [
      [0, 0.38],
      [0.56, 0.38],
    ]) {
      const start = Math.round((t + s) * SR);
      const n = Math.round(d * SR);
      let ph = 0;
      for (let k = 0; k < n; k++) {
        const tt = k / SR;
        const f = 168 + 6 * Math.sin(TAU * 7 * tt);
        ph += (TAU * f) / SR;
        let v = 0;
        for (let h = 1; h <= 5; h++) v += Math.sin(ph * h) / (h * h * 0.7);
        const env = Math.min(1, tt / 0.02) * Math.min(1, (d - tt) / 0.05);
        const rattle = 0.75 + 0.25 * Math.sin(TAU * 34 * tt);
        put(start + k, v * 0.32 * gain * env * rattle, 0, 0.05);
      }
    }
  },
  pop: ({t, pitch = 1, gain = 1, pan = 0}) => {
    const f = 880 * pitch;
    partial(t, f * 1.45, f, 0.012, 0.42 * gain, 0.0015, 0.05, 0.22, pan, 0.16);
    partial(t, f * 2.9, f * 2, 0.01, 0.1 * gain, 0.001, 0.025, 0.1, pan, 0.1);
    click(t, 0.05 * gain, 0.0015, pan);
  },
  popMsg: ({t, gain = 1}) => {
    partial(t, 700, 660, 0.01, 0.34 * gain, 0.002, 0.07, 0.3, -0.05, 0.25);
    partial(t + 0.085, 1050, 990, 0.01, 0.3 * gain, 0.002, 0.09, 0.35, 0.05, 0.3);
  },
  popLow: ({t, gain = 1}) => {
    partial(t, 470, 330, 0.06, 0.45 * gain, 0.004, 0.16, 0.7, 0, 0.35);
    partial(t, 940, 660, 0.06, 0.08 * gain, 0.004, 0.08, 0.4, 0, 0.3);
  },
  thunk: ({t, gain = 1}) => {
    partial(t, 135, 52, 0.035, 0.75 * gain, 0.002, 0.075, 0.35, 0, 0.08);
    filteredNoise(t, 0.08, 0.5 * gain, () => 380, (u) => Math.pow(1 - u, 3), 1.2, () => 0, 0.05);
  },
  dust: ({t, gain = 1, dur = 0.6}) => {
    for (let g = 0; g < 70; g++) {
      const u = Math.pow((g + noise() * 0.5 + 0.5) / 70, 1.6);
      const tt = t + u * dur;
      const f = 2600 + (noise() + 1) * 2600;
      partial(tt, f, f, 0, 0.05 * gain * (1 - u * 0.7), 0.0008, 0.006, 0.03, noise() * 0.8, 0.3);
    }
    filteredNoise(t, dur, 0.12 * gain, (u) => 5000 - 2500 * u, (u) => Math.sin(Math.PI * Math.min(1, u * 1.4)) * (1 - u), 0.6, (u) => u * 0.6 - 0.3, 0.2);
  },
  whoosh: ({t, gain = 1, dur = 0.5, pitch = 1}) => {
    filteredNoise(
      t,
      dur,
      0.55 * gain,
      (u) => (300 + 2400 * Math.sin(Math.PI * Math.min(1, u * 1.15))) * pitch,
      (u) => Math.pow(Math.sin(Math.PI * u), 1.6),
      0.7,
      (u) => (u - 0.5) * 0.8,
      0.2,
    );
  },
  rewind: ({t, gain = 1, dur = 1.3}) => {
    filteredNoise(t, dur, 0.5 * gain, (u) => 250 + 4200 * Math.pow(u, 1.8), (u) => Math.min(1, u * 3) * (u > 0.92 ? (1 - u) / 0.08 : 1), 0.5, (u) => Math.sin(u * 18) * 0.4, 0.25);
    // accelerating tape chatter
    let tt = 0;
    let gap = 0.09;
    let k = 0;
    while (tt < dur * 0.95) {
      const u = tt / dur;
      partial(t + tt, 900 + 2200 * u, 900 + 2200 * u, 0, 0.09 * gain, 0.0005, 0.006, 0.025, k % 2 ? 0.3 : -0.3, 0.1);
      tt += gap;
      gap = Math.max(0.014, gap * 0.9);
      k++;
    }
  },
  chime: ({t, gain = 1}) => {
    const note = (t0: number, f: number, a: number) => {
      for (const [mult, amp, dec] of [
        [1, 1, 0.7],
        [2.0, 0.3, 0.35],
        [3.0, 0.1, 0.2],
        [4.17, 0.05, 0.08],
      ]) {
        partial(t0, f * mult * 1.0015, f * mult * 1.0015, 0, a * amp * gain * 0.28, 0.004, dec, 2.2, -0.18, 0.55);
        partial(t0, f * mult * 0.9985, f * mult * 0.9985, 0, a * amp * gain * 0.28, 0.004, dec, 2.2, 0.18, 0.55);
      }
    };
    note(t, 659.25, 1);
    note(t + 0.13, 987.77, 0.9);
  },
  swell: ({t, gain = 1, dur = 3}) => {
    const start = Math.round(t * SR);
    const n = Math.round(dur * SR);
    const freqs = [55, 110, 164.81, 220, 329.63, 440];
    const amps = [0.5, 0.45, 0.3, 0.22, 0.12, 0.05];
    const phs = freqs.map(() => 0);
    for (let k = 0; k < n; k++) {
      const u = k / n;
      const env = Math.pow(Math.sin(Math.PI * Math.min(1, u / 0.55) * 0.5), 2) * (u > 0.6 ? Math.pow(1 - (u - 0.6) / 0.4, 2) : 1);
      let vl = 0;
      let vr = 0;
      for (let i = 0; i < freqs.length; i++) {
        phs[i] += (TAU * freqs[i]) / SR;
        const vib = Math.sin(TAU * (0.3 + i * 0.07) * (k / SR));
        vl += Math.sin(phs[i] * 1.0008 + vib * 0.2) * amps[i];
        vr += Math.sin(phs[i] * 0.9992 - vib * 0.2) * amps[i];
      }
      const i = start + k;
      if (i >= N) break;
      L[i] += vl * 0.22 * gain * env;
      R[i] += vr * 0.22 * gain * env;
      SEND[i] += (vl + vr) * 0.05 * gain * env;
    }
    filteredNoise(t, dur, 0.06 * gain, (u) => 900 + 2200 * u, (u) => Math.sin(Math.PI * u), 0.4, (u) => Math.sin(u * 6) * 0.5, 0.3);
  },
  sparkle: ({t, gain = 1}) => {
    const notes = [1318.5, 1760, 1975.5, 2637, 3136, 3520, 2637, 3951];
    notes.forEach((f, i) => partial(t + i * 0.045, f, f, 0, 0.08 * gain * (1 - i * 0.07), 0.002, 0.12, 0.6, (i % 2 ? 1 : -1) * 0.45, 0.6));
  },
  tap: ({t, gain = 1}) => {
    partial(t, 1900, 1500, 0.004, 0.16 * gain, 0.0005, 0.008, 0.04, 0, 0.05);
    click(t, 0.12 * gain, 0.0012);
  },
  toggle: ({t, gain = 1, pitch = 1}) => {
    partial(t, 1250 * pitch, 1250 * pitch, 0, 0.14 * gain, 0.0005, 0.01, 0.05, 0.1, 0.05);
    partial(t + 0.035, 1650 * pitch, 1650 * pitch, 0, 0.14 * gain, 0.0005, 0.012, 0.06, 0.1, 0.08);
    partial(t, 320, 220, 0.01, 0.2 * gain, 0.001, 0.02, 0.08, 0, 0.02);
  },
  star: ({t, gain = 1}) => {
    partial(t, 880, 1320, 0.03, 0.22 * gain, 0.002, 0.18, 0.6, 0, 0.35);
    partial(t + 0.06, 1760, 2640, 0.03, 0.08 * gain, 0.002, 0.15, 0.5, 0.2, 0.45);
  },
  blip: ({t, gain = 1, pitch = 1}) => {
    partial(t, 620 * pitch, 620 * pitch, 0, 0.22 * gain, 0.003, 0.07, 0.3, 0, 0.25);
    partial(t, 1240 * pitch, 1240 * pitch, 0, 0.05 * gain, 0.003, 0.04, 0.2, 0, 0.2);
  },
  tick: ({t, gain = 1, pitch = 1}) => {
    partial(t, 2200 * pitch, 2200 * pitch, 0, 0.14 * gain, 0.0004, 0.006, 0.03, 0, 0.08);
    click(t, 0.05 * gain, 0.001);
  },
  send: ({t, gain = 1}) => {
    const start = Math.round(t * SR);
    const n = Math.round(0.16 * SR);
    let ph = 0;
    for (let k = 0; k < n; k++) {
      const u = k / n;
      const f = 420 + 900 * Math.pow(u, 0.7);
      ph += (TAU * f) / SR;
      put(start + k, Math.sin(ph) * 0.25 * gain * Math.sin(Math.PI * u), 0.1, 0.2);
    }
    filteredNoise(t, 0.18, 0.25 * gain, (u) => 1500 + 4000 * u, (u) => Math.sin(Math.PI * u), 0.6, () => 0.1, 0.1);
  },
  receive: ({t, gain = 1}) => {
    partial(t, 800, 784, 0.01, 0.3 * gain, 0.002, 0.11, 0.5, -0.05, 0.4);
    partial(t + 0.075, 1190, 1175, 0.01, 0.26 * gain, 0.002, 0.16, 0.7, 0.05, 0.45);
  },
  key: ({t, gain = 1, pitch = 1}) => {
    filteredNoise(t, 0.012, 0.35 * gain, () => 4200 * pitch, (u) => Math.pow(1 - u, 2), 0.8, () => 0.1, 0.03);
    partial(t, 3800 * pitch, 3800 * pitch, 0, 0.04 * gain, 0.0003, 0.003, 0.015, 0.1, 0);
  },
  sub: ({t, gain = 1}) => {
    partial(t, 72, 38, 0.12, 0.85 * gain, 0.004, 0.45, 1.4, 0, 0.1);
    filteredNoise(t, 0.12, 0.35 * gain, () => 180, (u) => Math.pow(1 - u, 3), 1.2, () => 0, 0.05);
  },
  sweep: ({t, gain = 1, pan = 1}) => {
    // airy riser into the cut
    filteredNoise(t - 0.42, 0.42, 0.22 * gain, (u) => 600 + 3800 * u * u, (u) => u * u, 0.5, (u) => pan * (u - 1) * 0.6, 0.2);
    // the band passing: a wide whoosh that travels with the light
    filteredNoise(
      t - 0.12,
      0.62,
      0.5 * gain,
      (u) => 2600 - 1900 * u,
      (u) => Math.pow(Math.sin(Math.PI * Math.min(1, u * 1.3)), 1.4) * (1 - u * 0.5),
      0.65,
      (u) => pan * (u * 1.6 - 0.8),
      0.35,
    );
    // soft low hit on the cut
    partial(t, 92, 46, 0.07, 0.55 * gain, 0.003, 0.22, 0.9, 0, 0.15);
    filteredNoise(t, 0.06, 0.18 * gain, () => 260, (u) => Math.pow(1 - u, 3), 1.2, () => 0, 0.1);
    // a faint bright tail
    partial(t + 0.04, 1568, 1568, 0, 0.025 * gain, 0.004, 0.35, 1.2, pan * 0.4, 0.7);
    partial(t + 0.08, 2349, 2349, 0, 0.018 * gain, 0.004, 0.3, 1.0, -pan * 0.4, 0.7);
  },
  bed: ({t, gain = 1, dur = 60}) => {
    // warm A-minor-ish pad, very low, slow breathing
    const start = Math.round(t * SR);
    const n = Math.round(dur * SR);
    const freqs = [55, 82.41, 110, 130.81, 164.81];
    const amps = [0.5, 0.32, 0.3, 0.16, 0.12];
    const phs = freqs.map(() => 0);
    for (let k = 0; k < n; k++) {
      const tt = k / SR;
      const env = Math.min(1, tt / 3) * Math.min(1, (dur - tt) / 2.5);
      const breath = 0.75 + 0.25 * Math.sin(TAU * 0.11 * tt);
      let vl = 0;
      let vr = 0;
      for (let i = 0; i < freqs.length; i++) {
        phs[i] += (TAU * freqs[i]) / SR;
        const drift = Math.sin(TAU * (0.07 + i * 0.03) * tt) * 0.3;
        vl += Math.sin(phs[i] * 1.0006 + drift) * amps[i];
        vr += Math.sin(phs[i] * 0.9994 - drift) * amps[i];
      }
      const i = start + k;
      if (i >= N) break;
      L[i] += vl * 0.035 * gain * env * breath;
      R[i] += vr * 0.035 * gain * env * breath;
      SEND[i] += (vl + vr) * 0.006 * gain * env;
    }
  },
  shimmer: ({t, gain = 1, dur = 1}) => {
    for (let i = 0; i < 5; i++) {
      const start = Math.round((t + i * 0.04) * SR);
      const n = Math.round(dur * SR);
      let ph = 0;
      const base = 900 + i * 380;
      for (let k = 0; k < n; k++) {
        const u = k / n;
        const f = base * (1 + 0.9 * u);
        ph += (TAU * f) / SR;
        const env = Math.sin(Math.PI * u) * (0.6 + 0.4 * Math.sin(TAU * 9 * (k / SR) + i));
        put(start + k, Math.sin(ph) * 0.035 * gain * env, (i - 2) * 0.25, 0.5);
      }
    }
    filteredNoise(t, dur, 0.1 * gain, (u) => 2500 + 5000 * u, (u) => Math.sin(Math.PI * u), 0.5, (u) => u - 0.5, 0.4);
  },
};

/* ------------------------------------------------------------------ */
/* Render                                                              */
/* ------------------------------------------------------------------ */
for (const e of sfxEvents()) {
  const fn = synth[e.type];
  if (!fn) throw new Error(`No instrument for ${e.type}`);
  fn(e);
}

/* Reverb (Freeverb-style: 4 combs + 2 allpasses per side) */
const reverb = (input: Float32Array, spread: number) => {
  const out = new Float32Array(N);
  const scale = SR / 44100;
  const combs = [1557, 1617, 1491, 1422].map((d) => Math.round((d + spread) * scale));
  const fb = 0.82;
  const damp = 0.32;
  for (const d of combs) {
    const buf = new Float32Array(d);
    let idx = 0;
    let store = 0;
    for (let i = 0; i < N; i++) {
      const y = buf[idx];
      store = y * (1 - damp) + store * damp;
      buf[idx] = input[i] + store * fb;
      out[i] += y * 0.25;
      idx = (idx + 1) % d;
    }
  }
  for (const d0 of [556, 441]) {
    const d = Math.round((d0 + spread) * scale);
    const buf = new Float32Array(d);
    let idx = 0;
    for (let i = 0; i < N; i++) {
      const b = buf[idx];
      const y = -out[i] + b;
      buf[idx] = out[i] + b * 0.5;
      out[i] = y;
      idx = (idx + 1) % d;
    }
  }
  return out;
};
const wetL = reverb(SEND, 0);
const wetR = reverb(SEND, 23);

let peak = 0;
for (let i = 0; i < N; i++) {
  L[i] = Math.tanh((L[i] + wetL[i] * 0.55) * 1.1);
  R[i] = Math.tanh((R[i] + wetR[i] * 0.55) * 1.1);
  peak = Math.max(peak, Math.abs(L[i]), Math.abs(R[i]));
}
const norm = peak > 0 ? 0.89 / peak : 1;

/* 16-bit stereo WAV */
const data = Buffer.alloc(N * 4);
for (let i = 0; i < N; i++) {
  data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, L[i] * norm)) * 32767), i * 4);
  data.writeInt16LE(Math.round(Math.max(-1, Math.min(1, R[i] * norm)) * 32767), i * 4 + 2);
}
const header = Buffer.alloc(44);
header.write('RIFF', 0);
header.writeUInt32LE(36 + data.length, 4);
header.write('WAVE', 8);
header.write('fmt ', 12);
header.writeUInt32LE(16, 16);
header.writeUInt16LE(1, 20);
header.writeUInt16LE(2, 22);
header.writeUInt32LE(SR, 24);
header.writeUInt32LE(SR * 4, 28);
header.writeUInt16LE(4, 32);
header.writeUInt16LE(16, 34);
header.write('data', 36);
header.writeUInt32LE(data.length, 40);

const here = dirname(fileURLToPath(import.meta.url));
const outPath = join(here, '..', 'public', 'sfx', 'sfx.wav');
mkdirSync(dirname(outPath), {recursive: true});
writeFileSync(outPath, Buffer.concat([header, data]));
console.log(`Wrote ${outPath} (${(N / SR).toFixed(1)} s, ${sfxEvents().length} events, peak gain ${norm.toFixed(2)})`);
