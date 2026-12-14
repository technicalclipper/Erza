import React from 'react';
import {COLORS} from '../config';

/**
 * Erza logo mark: an indigo squircle holding three sorted "notification" bars (an E without a spine)
 * plus a coral badge. Every part has its own 0..1 progress so it can be built up on screen.
 */
export const ErzaMark: React.FC<{
  size: number;
  fill?: number;
  bars?: [number, number, number];
  badge?: number;
  glow?: number;
  outline?: number;
}> = ({size, fill = 1, bars = [1, 1, 1], badge = 1, glow = 0, outline = 0}) => {
  const r = size * 0.28;
  const barH = size * 0.115;
  const barX = size * 0.25;
  const widths = [0.5, 0.33, 0.5];
  const ys = [0.2425, 0.4425, 0.6425];
  return (
    <div style={{position: 'relative', width: size, height: size}}>
      {glow > 0 && (
        <div
          style={{
            position: 'absolute',
            left: -size * 0.6,
            top: -size * 0.6,
            width: size * 2.2,
            height: size * 2.2,
            borderRadius: '50%',
            background: `radial-gradient(circle, rgba(124,108,255,${0.45 * glow}) 0%, rgba(124,108,255,0) 65%)`,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: r,
          background: 'linear-gradient(140deg, #9A8CFF 0%, #7C6CFF 45%, #5A48E6 100%)',
          opacity: fill,
          boxShadow: `0 ${size * 0.12}px ${size * 0.35}px rgba(80,60,220,${0.45 * fill}), inset 0 ${size * 0.012}px 0 rgba(255,255,255,0.35)`,
        }}
      />
      {outline > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: r,
            border: `${Math.max(1.5, size * 0.018)}px solid rgba(167,157,255,${outline})`,
          }}
        />
      )}
      {bars.map((p, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: barX,
            top: size * ys[i],
            height: barH,
            width: size * widths[i],
            borderRadius: barH / 2,
            background: '#fff',
            transformOrigin: 'left center',
            transform: `scaleX(${p})`,
            opacity: Math.min(1, p * 2),
          }}
        />
      ))}
      <div
        style={{
          position: 'absolute',
          left: size * 0.86 - size * 0.105,
          top: size * 0.14 - size * 0.105,
          width: size * 0.21,
          height: size * 0.21,
          borderRadius: '50%',
          background: COLORS.priority,
          boxShadow: `0 0 ${size * 0.15}px rgba(255,90,95,0.6), inset 0 ${size * 0.01}px 0 rgba(255,255,255,0.35)`,
          transform: `scale(${badge})`,
          opacity: Math.min(1, badge * 1.5),
        }}
      />
    </div>
  );
};
