import {T} from './config';
import {EASE_IN, EASE_IN_OUT, EXPO_OUT, Key, SINE_IN_OUT, keys} from './lib/anim';
import {F} from './timeline';

/** Phone position / scale / opacity across the whole film (object continuity between scenes). */
const X: Key[] = [
  [0, 960],
  [F(T.phoneRight1), 960],
  [F(T.phoneRight1 + 0.9), 1190],
  [F(T.phoneCenter2), 1190],
  [F(T.phoneCenter2 + 0.9), 960],
  [F(T.phoneRight2), 960],
  [F(T.phoneRight2 + 0.8), 1260],
  [F(T.rewindStart + 0.25), 1260],
  [F(T.rewindEnd), 960],
  [F(T.s4PhoneIn), 960],
  [F(T.s4PhoneIn), 1260],
  [F(T.s5PhoneMove), 1260],
  [F(T.s5PhoneMove + 0.8), 330],
  [F(T.s6PhoneMove), 330],
  [F(T.s6PhoneMove + 0.9), 1260],
  [F(T.pullBack), 1260],
  [F(T.pullBack + 1.0), 1180],
  [F(T.morph), 1180],
  [F(T.morph + 0.7), 960],
];

const Y: Key[] = [
  [0, 570],
  [F(T.phoneIn), 570],
  [F(T.phoneIn + 1.0), 540, EXPO_OUT],
  [F(T.s4PhoneIn), 540],
  [F(T.s4PhoneIn), 590],
  [F(T.s4PhoneIn + 0.9), 540, EXPO_OUT],
  [F(T.morph), 540],
  [F(T.morph + 0.7), 380],
];

const S: Key[] = [
  [0, 0.96],
  [F(T.phoneIn), 0.96],
  [F(T.phoneIn + 1.0), 1, EXPO_OUT],
  [F(T.rewindEnd), 1],
  [F(T.rewindEnd + 0.6), 0.5, EASE_IN],
  [F(T.s4PhoneIn), 0.5],
  [F(T.s4PhoneIn), 0.92],
  [F(T.s4PhoneIn + 0.9), 1, EXPO_OUT],
  [F(T.s5PhoneMove), 1],
  [F(T.s5PhoneMove + 0.8), 0.72],
  [F(T.s6PhoneMove), 0.72],
  [F(T.s6PhoneMove + 0.9), 1],
  [F(T.pullBack), 1],
  [F(T.pullBack + 1.0), 0.84],
  [F(T.morph), 0.84],
  [F(T.morph + 0.7), 0.196],
];

const O: Key[] = [
  [0, 0],
  [F(T.phoneIn), 0],
  [F(T.phoneIn + 0.8), 1, EXPO_OUT],
  [F(T.rewindEnd), 1],
  [F(T.rewindEnd + 0.55), 0, EASE_IN],
  [F(T.s4PhoneIn), 0],
  [F(T.s4PhoneIn + 0.6), 1, EXPO_OUT],
  [F(T.morph), 1],
  [F(T.morph + 0.6), 0, EASE_IN],
];

export const phoneAt = (frame: number) => ({
  x: keys(frame, X),
  y: keys(frame, Y),
  s: keys(frame, S),
  o: keys(frame, O),
});

/** Global camera: slow push-ins per scene, released during transitions. */
const CAM: Key[] = [
  [0, 1.0],
  [F(T.phoneCenter2), 1.03, SINE_IN_OUT],
  [F(T.breakup), 1.055, SINE_IN_OUT],
  [F(T.rewindStart), 1.08, SINE_IN_OUT],
  [F(T.rewindEnd), 1.0, EASE_IN_OUT],
  [F(T.s3Out), 1.025, SINE_IN_OUT],
  [F(T.s4PhoneIn + 0.5), 1.0],
  [F(T.s4Out), 1.03, SINE_IN_OUT],
  [F(T.s5PhoneMove + 0.8), 1.0],
  [F(T.s5Out), 1.03, SINE_IN_OUT],
  [F(T.s6PhoneMove + 0.9), 1.0],
  [F(T.s6Out), 1.03, SINE_IN_OUT],
  [F(T.pullBack + 1.0), 0.985],
  [F(T.s7Out), 1.0, SINE_IN_OUT],
  [F(T.morph + 0.6), 1.0],
  [F(63), 1.03, SINE_IN_OUT],
];

export const cameraAt = (frame: number) => keys(frame, CAM);
