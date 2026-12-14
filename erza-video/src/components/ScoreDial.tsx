import React from 'react';
import {COLORS, DecisionKind} from '../config';
import {MONO, SANS, SERIF} from '../fonts';
import {withAlpha} from './NotificationCard';

const START = 135;
const SWEEP = 270;

const polar = (cx: number, cy: number, r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
};

const arc = (cx: number, cy: number, r: number, a0: number, a1: number) => {
  const [x0, y0] = polar(cx, cy, r, a0);
  const [x1, y1] = polar(cx, cy, r, a1);
  const large = a1 - a0 > 180 ? 1 : 0;
  return `M ${x0} ${y0} A ${r} ${r} 0 ${large} 1 ${x1} ${y1}`;
};

/** Visual bands only: they are drawn in even thirds and carry no numbers. */
const BANDS: {kind: DecisionKind; color: string; text: string}[] = [
  {kind: 'muted', color: COLORS.muted, text: '#BFB0A9'},
  {kind: 'silent', color: COLORS.silent, text: '#FFD9C2'},
  {kind: 'priority', color: COLORS.priority, text: '#FF8A70'},
];

export const bandFor = (v: number) => BANDS[Math.max(0, Math.min(2, Math.floor((v / 10) * 3)))];

export const ScoreDial: React.FC<{value: number; radius?: number; active: number; label: string}> = ({
  value,
  radius = 122,
  active,
  label,
}) => {
  const stroke = 14;
  const size = radius * 2 + 80;
  const c = size / 2;
  const v = Math.max(0, Math.min(10, value));
  const band = bandFor(v);
  const end = START + (SWEEP * v) / 10;
  const [tx, ty] = polar(c, c, radius, end);
  return (
    <div style={{position: 'relative', width: size, height: size}}>
      <svg width={size} height={size} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
        <defs>
          <filter id="dialGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>
        {/* inner disc */}
        <circle cx={c} cy={c} r={radius - 22} fill="rgba(255,255,255,0.025)" stroke="rgba(255,255,255,0.06)" />
        {/* bands */}
        {BANDS.map((b, i) => (
          <path
            key={b.kind}
            d={arc(c, c, radius, START + i * 90 + 2.5, START + (i + 1) * 90 - 2.5)}
            stroke={withAlpha(b.color, 0.26)}
            strokeWidth={stroke}
            strokeLinecap="round"
            fill="none"
          />
        ))}
        {/* progress, coloured by the band it passes through */}
        {v > 0.02 &&
          BANDS.map((b, i) => {
            const a0 = START + i * 90 + 2.5;
            const a1 = Math.min(end, START + (i + 1) * 90 - 2.5);
            if (a1 <= a0) return null;
            return (
              <g key={b.kind}>
                <path d={arc(c, c, radius, a0, a1)} stroke={b.color} strokeWidth={stroke} strokeLinecap="round" fill="none" filter="url(#dialGlow)" opacity={0.6} />
                <path d={arc(c, c, radius, a0, a1)} stroke={b.color} strokeWidth={stroke} strokeLinecap="round" fill="none" />
              </g>
            );
          })}
        {v > 0.02 && (
          <>
            <circle cx={tx} cy={ty} r={14} fill={band.color} opacity={0.35} filter="url(#dialGlow)" />
            <circle cx={tx} cy={ty} r={9} fill="#fff" />
          </>
        )}
      </svg>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          fontFamily: SANS,
        }}
      >
        <div
          style={{
            fontFamily: SERIF,
            fontSize: 84,
            fontWeight: 400,
            letterSpacing: '-0.02em',
            fontVariantNumeric: 'tabular-nums',
            color: v > 0.02 ? band.text : 'rgba(251,238,230,0.28)',
            lineHeight: 1,
            opacity: 0.35 + 0.65 * active,
          }}
        >
          {v.toFixed(1)}
        </div>
        <div style={{fontFamily: MONO, fontSize: 15, letterSpacing: '0.12em', color: COLORS.textFaint, marginTop: 10}}>{label}</div>
      </div>
    </div>
  );
};

export const DIAL_SIZE = (radius = 122) => radius * 2 + 80;
