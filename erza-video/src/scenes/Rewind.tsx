import React from 'react';
import {COLORS, T, TEXT} from '../config';
import {EASE_IN, EASE_IN_OUT, EXPO_OUT, clamp, inOut, popAt, prog} from '../lib/anim';
import {F, rand} from '../timeline';
import {ErzaMark} from '../components/ErzaMark';
import {Headline} from '../components/Headline';

/** A ring of clock ticks behind the phone that spins backwards during the rewind. */
export const RewindClock: React.FC<{frame: number; cx: number; cy: number}> = ({frame, cx, cy}) => {
  const r0 = F(T.rewindStart);
  const r1 = F(T.rewindEnd);
  const vis = inOut(frame, r0 - 4, 16, r1 - 14, 22);
  if (vis <= 0) return null;
  const u = clamp((frame - r0) / (r1 - r0));
  const rot = -760 * EASE_IN_OUT(u);
  const uPrev = clamp((frame - 1 - r0) / (r1 - r0));
  const speed = Math.abs(rot - -760 * EASE_IN_OUT(uPrev));
  const R = 520;
  return (
    <div
      style={{
        position: 'absolute',
        left: cx - R - 20,
        top: cy - R - 20,
        width: 2 * R + 40,
        height: 2 * R + 40,
        opacity: vis * 0.9,
        transform: `rotate(${rot}deg) scale(${0.94 + 0.06 * vis})`,
        filter: `blur(${Math.min(3.5, speed * 0.12)}px)`,
      }}
    >
      <svg width={2 * R + 40} height={2 * R + 40}>
        <circle cx={R + 20} cy={R + 20} r={R - 46} fill="none" stroke="rgba(167,157,255,0.10)" strokeWidth={1.5} />
        {Array.from({length: 60}).map((_, i) => {
          const a = (i / 60) * Math.PI * 2;
          const major = i % 5 === 0;
          const len = major ? 34 : 16;
          const x0 = R + 20 + Math.cos(a) * R;
          const y0 = R + 20 + Math.sin(a) * R;
          const x1 = R + 20 + Math.cos(a) * (R - len);
          const y1 = R + 20 + Math.sin(a) * (R - len);
          return (
            <line
              key={i}
              x1={x0}
              y1={y0}
              x2={x1}
              y2={y1}
              stroke={major ? 'rgba(200,192,255,0.75)' : 'rgba(200,192,255,0.32)'}
              strokeWidth={major ? 4 : 2}
              strokeLinecap="round"
            />
          );
        })}
        {/* hands */}
        <line x1={R + 20} y1={R + 20} x2={R + 20} y2={110} stroke="rgba(167,157,255,0.55)" strokeWidth={4} strokeLinecap="round" />
        <line x1={R + 20} y1={R + 20} x2={R + 20 + 300} y2={R + 20} stroke="rgba(167,157,255,0.35)" strokeWidth={6} strokeLinecap="round" />
      </svg>
    </div>
  );
};

/** Indigo light, converging particles and the Erza mark forming. */
export const LogoReveal: React.FC<{frame: number}> = ({frame}) => {
  const start = F(T.rewindEnd) - 6;
  const form = F(T.logoForm);
  const out = F(T.s3Out);
  if (frame < start || frame > out + 30) return null;

  const cx = 960;
  const cy = 412;
  const light = prog(frame, start, 40, EXPO_OUT) * (1 - 0.45 * prog(frame, form + 20, 50)) * (1 - prog(frame, out, 24, EASE_IN));
  const exit = prog(frame, out, 24, EASE_IN);

  const fill = prog(frame, form, 34, EXPO_OUT);
  const bars: [number, number, number] = [0, 1, 2].map((i) => prog(frame, form + 16 + i * 4, 26, EXPO_OUT)) as [number, number, number];
  const badge = popAt(frame - (form + 34));
  const size = 176;

  return (
    <>
      {/* light bloom */}
      <div
        style={{
          position: 'absolute',
          left: cx - 520,
          top: cy - 520,
          width: 1040,
          height: 1040,
          borderRadius: '50%',
          background: `radial-gradient(closest-side, rgba(150,136,255,${0.55 * light}) 0%, rgba(124,108,255,${0.22 * light}) 35%, rgba(124,108,255,0) 100%)`,
        }}
      />
      {/* converging particles */}
      {Array.from({length: 46}).map((_, i) => {
        const a = rand(i * 3.3) * Math.PI * 2;
        const r = 260 + rand(i * 5.9) * 420;
        const delay = rand(i * 7.1) * 18;
        const u = clamp((frame - start - delay) / (form + 10 - start - delay));
        if (u <= 0 || u >= 1) return null;
        const e = EASE_IN(u);
        const rr = r * (1 - e);
        const s = (2 + rand(i * 9.4) * 3.5) * 5;
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: cx + Math.cos(a) * rr - s / 2,
              top: cy + Math.sin(a) * rr - s / 2,
              width: s,
              height: s,
              borderRadius: '50%',
              background:
                'radial-gradient(circle, #E4DFFF 0%, #C9C1FF 9%, rgba(150,136,255,0.5) 13%, rgba(150,136,255,0.12) 30%, rgba(150,136,255,0) 50%)',
              opacity: Math.sin(u * Math.PI) * 0.95,
            }}
          />
        );
      })}
      {/* the mark */}
      <div
        style={{
          position: 'absolute',
          left: cx - size / 2,
          top: cy - size / 2,
          opacity: fill * (1 - exit),
          transform: `scale(${(0.72 + 0.28 * fill) * (1 - 0.15 * exit)}) translateY(${-exit * 30}px)`,
          filter: fill < 0.98 || exit > 0.01 ? `blur(${(1 - fill) * 18 + exit * 10}px)` : undefined,
        }}
      >
        <ErzaMark size={size} fill={fill} bars={bars} badge={badge} glow={1} />
      </div>
      <Headline
        frame={frame}
        x={960}
        y={640}
        align="center"
        size={88}
        outAt={out}
        lines={[{text: TEXT.s3Headline, at: F(T.s3HeadIn)}]}
      />
      <Headline
        frame={frame}
        x={960}
        y={728}
        align="center"
        size={34}
        outAt={out}
        lines={[{text: TEXT.s3Sub, at: F(T.s3SubIn), weight: 500, color: COLORS.textDim}]}
      />
    </>
  );
};
