import React from 'react';
import {COLORS, T, TEXT} from '../config';
import {INTER} from '../fonts';
import {EASE_IN, EASE_IN_OUT, EXPO_OUT, bounce, inOut, mix, popAt, prog, roundRectPath, roundRectPerimeter} from '../lib/anim';
import {LEFT_COL, PHONE, SCREEN} from '../layout';
import {F, rand} from '../timeline';
import {phoneAt} from '../rig';
import {ErzaMark} from '../components/ErzaMark';
import {Headline} from '../components/Headline';
import {withAlpha} from '../components/NotificationCard';

/** Particles that live inside the phone screen and bounce off its edges. */
export const ScreenParticles: React.FC<{frame: number}> = ({frame}) => {
  const p0 = F(T.particles);
  const vis = prog(frame, p0, 36, EXPO_OUT) * (1 - prog(frame, F(T.morph), 20, EASE_IN));
  const dim = prog(frame, F(T.pullBack), 50, EASE_IN_OUT);
  const flash = inOut(frame, F(T.miniPipeline + 0.8) - 2, 6, F(T.miniPipeline + 0.8) + 6, 30);
  return (
    <>
      <div style={{position: 'absolute', inset: 0, background: `rgba(6,6,12,${0.62 * dim})`}} />
      {flash > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `radial-gradient(circle at 50% 50%, rgba(150,136,255,${0.55 * flash}) 0%, rgba(124,108,255,0) 70%)`,
          }}
        />
      )}
      {vis > 0 &&
        Array.from({length: 44}).map((_, i) => {
          const t = frame - p0;
          const speed = 1.6 + rand(i * 2.3) * 3.2;
          const ang = rand(i * 4.7) * Math.PI * 2;
          const s = 5 + rand(i * 6.1) * 6;
          const m = 14 + s / 2;
          const x = bounce(m + rand(i * 1.9) * (SCREEN.w - 2 * m) + Math.cos(ang) * speed * t, m, SCREEN.w - m);
          const y = bounce(m + rand(i * 8.3) * (SCREEN.h - 2 * m) + Math.sin(ang) * speed * t, m, SCREEN.h - m);
          const kind = rand(i * 9.9);
          const color = kind < 0.16 ? COLORS.priority : kind < 0.34 ? COLORS.silent : '#B4AAFF';
          const g = s * 4;
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: x - g / 2,
                top: y - g / 2,
                width: g,
                height: g,
                borderRadius: '50%',
                background: `radial-gradient(circle, ${color} 0%, ${color} 11%, ${withAlpha(color, 0.45)} 15%, ${withAlpha(color, 0.12)} 32%, ${withAlpha(color, 0)} 50%)`,
                opacity: vis * (0.65 + 0.35 * rand(i * 3.3)),
              }}
            />
          );
        })}
    </>
  );
};

/** The compact pipeline that shrinks back into the phone. */
export const MiniPipeline: React.FC<{frame: number}> = ({frame}) => {
  const a = F(T.miniPipeline);
  const shrinkAt = a + F(0.45);
  const shrinkEnd = a + F(0.8);
  if (frame < a || frame > shrinkEnd + 2) return null;
  const inP = prog(frame, a, 22, EXPO_OUT);
  const sp = prog(frame, shrinkAt, shrinkEnd - shrinkAt, EASE_IN);
  const ph = phoneAt(frame);
  const cx = mix(800, ph.x, sp);
  const cy = mix(372, ph.y, sp);
  const scale = mix(1, 0.08, sp) * (0.85 + 0.15 * inP);
  return (
    <div
      style={{
        position: 'absolute',
        left: cx - 220,
        top: cy - 40,
        width: 440,
        height: 80,
        transform: `scale(${scale})`,
        opacity: inP * (1 - prog(frame, shrinkEnd - 6, 6)),
        filter: sp > 0.05 ? `blur(${sp * 4}px)` : undefined,
      }}
    >
      <svg width={440} height={80}>
        <line x1={30} y1={40} x2={360} y2={40} stroke="rgba(167,157,255,0.5)" strokeWidth={2.5} />
        {[30, 140, 250].map((x) => (
          <circle key={x} cx={x} cy={40} r={14} fill={withAlpha(COLORS.accent, 0.5)} stroke={COLORS.accentLight} strokeWidth={2} />
        ))}
        <circle cx={385} cy={40} r={26} fill="none" stroke={withAlpha(COLORS.priority, 0.85)} strokeWidth={5} strokeDasharray="120 200" transform="rotate(135 385 40)" />
      </svg>
    </div>
  );
};

/**
 * The indigo boundary: traced around the phone in scene 7, then morphs into the logo squircle in scene 8.
 */
export const Boundary: React.FC<{frame: number}> = ({frame}) => {
  const b0 = F(T.boundary);
  if (frame < b0) return null;
  const draw = prog(frame, b0, 54, EASE_IN_OUT);
  const ph = phoneAt(frame);
  const m = prog(frame, F(T.morph), F(0.7), EASE_IN_OUT);
  // The phone itself travels to the logo position and shrinks to logo height (rig.ts),
  // so the outline follows it and only morphs its aspect ratio into the squircle.
  const cx = ph.x;
  const cy = ph.y;
  const h = (PHONE.h + 18) * ph.s;
  const w = mix((PHONE.w + 18) * ph.s, h, m * m);
  const r = mix((PHONE.rOut + 9) * ph.s, h * 0.28, m * m);
  const per = roundRectPerimeter(w, h, r);
  const fadeOut = prog(frame, F(T.logoFill), 30, EASE_IN);
  if (fadeOut >= 1) return null;
  const pulse = 0.75 + 0.25 * Math.sin((frame - b0) * 0.09);
  const strokeA = (draw < 1 ? 1 : pulse) * (1 - fadeOut);
  const dash = `${(draw * per) / 2} ${per}`;
  return (
    <svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
      <defs>
        <filter id="bGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      {[1, -1].map((dir) => (
        <g key={dir} opacity={strokeA}>
          <path d={roundRectPath(cx, cy, w, h, r, dir as 1 | -1)} fill="none" stroke={COLORS.accent} strokeWidth={9} strokeDasharray={dash} filter="url(#bGlow)" opacity={0.9} />
          <path d={roundRectPath(cx, cy, w, h, r, dir as 1 | -1)} fill="none" stroke={COLORS.accentLight} strokeWidth={3} strokeDasharray={dash} strokeLinecap="round" />
        </g>
      ))}
    </svg>
  );
};

const Cloud: React.FC<{frame: number}> = ({frame}) => {
  const inP = prog(frame, F(T.cloudIn), 36, EXPO_OUT);
  const out = prog(frame, F(T.s7Out), 20, EASE_IN);
  if (inP <= 0 || out >= 1) return null;
  const strike = prog(frame, F(T.cloudStrike), 18, EXPO_OUT);
  const x = 1626;
  const y = 330;
  return (
    <div
      style={{
        position: 'absolute',
        left: x - 110,
        top: y - 90,
        width: 220,
        height: 180,
        opacity: inP * (1 - out),
        transform: `translateY(${(1 - inP) * 24 - out * 20}px) scale(${0.92 + 0.08 * inP})`,
      }}
    >
      <svg width={220} height={180} viewBox="0 0 220 180" style={{overflow: 'visible'}}>
        <g opacity={1 - 0.45 * strike}>
          <path
            d="M62 140h100a36 36 0 0 0 6-71.5A52 52 0 0 0 68 58a41 41 0 0 0-6 82z"
            fill="rgba(255,255,255,0.04)"
            stroke="rgba(245,245,247,0.8)"
            strokeWidth={4}
            strokeLinejoin="round"
          />
          <path d="M110 122V84M94 99l16-16 16 16" fill="none" stroke="rgba(245,245,247,0.8)" strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <line
          x1={34}
          y1={30}
          x2={34 + 152 * strike}
          y2={30 + 130 * strike}
          stroke={COLORS.priority}
          strokeWidth={7}
          strokeLinecap="round"
          style={{filter: `drop-shadow(0 0 10px ${withAlpha(COLORS.priority, 0.7)})`}}
          opacity={strike > 0 ? 1 : 0}
        />
      </svg>
    </div>
  );
};

export const OnDeviceOverlay: React.FC<{frame: number}> = ({frame}) => (
  <>
    <MiniPipeline frame={frame} />
    <Cloud frame={frame} />
    <Headline frame={frame} x={LEFT_COL} y={486} size={92} outAt={F(T.s7Out)} lines={[{text: TEXT.s7Headline, at: F(T.s7HeadIn)}]} />
    <Headline
      frame={frame}
      x={LEFT_COL}
      y={584}
      size={34}
      outAt={F(T.s7Out)}
      lines={[{text: TEXT.s7Sub, at: F(T.s7SubIn), weight: 500, color: COLORS.textDim}]}
    />
  </>
);

/** Scene 8: logo, wordmark, tagline, footer. */
export const EndCard: React.FC<{frame: number}> = ({frame}) => {
  const lf = F(T.logoFill);
  if (frame < lf - 2) return null;
  const fill = prog(frame, lf, 30, EXPO_OUT);
  const bars: [number, number, number] = [0, 1, 2].map((i) => prog(frame, lf + 8 + i * 4, 26, EXPO_OUT)) as [number, number, number];
  const badge = popAt(frame - (lf + 24));
  const footer = prog(frame, F(T.footerIn), 40, EXPO_OUT);
  return (
    <>
      <div style={{position: 'absolute', left: 960 - 88, top: 380 - 88}}>
        <ErzaMark size={176} fill={fill} bars={bars} badge={badge} glow={fill} />
      </div>
      <Headline frame={frame} x={960} y={552} align="center" size={108} lines={[{text: TEXT.wordmark, at: F(T.wordmarkIn), weight: 800}]} />
      <Headline
        frame={frame}
        x={960}
        y={648}
        align="center"
        size={38}
        lines={[{text: TEXT.tagline, at: F(T.taglineIn), weight: 500, color: COLORS.textDim}]}
      />
      <div
        style={{
          position: 'absolute',
          left: 960,
          top: 972,
          transform: `translate(-50%, ${(1 - footer) * 10}px)`,
          opacity: footer * 0.6,
          fontFamily: INTER,
          fontSize: 20,
          fontWeight: 500,
          letterSpacing: '0.04em',
          color: COLORS.text,
          whiteSpace: 'nowrap',
        }}
      >
        {TEXT.footer}
      </div>
    </>
  );
};

export const fadeToBlack = (frame: number) => prog(frame, F(T.fadeOut), F(0.6), EASE_IN);
