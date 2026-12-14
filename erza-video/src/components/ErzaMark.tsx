import React from 'react';

/** Rows of the "E": dots and pills joined by liquid necks (600×600 artboard). */
const ROWS: React.ReactNode[] = [
  <>
    <circle cx="155" cy="155" r="66" />
    <rect x="238" y="89" width="272" height="132" rx="66" />
  </>,
  <>
    <circle cx="155" cy="300" r="66" />
    <circle cx="300" cy="300" r="66" />
    <path d="M238 155.3Q228.1 226.1 157 234L221 299.7Q230.9 228.9 302 221Z" />
  </>,
  <>
    <circle cx="155" cy="445" r="66" />
    <rect x="234" y="379" width="276" height="132" rx="66" />
    <path d="M234 301.2Q226.1 371.1 156.2 379L221 443.8Q228.9 373.9 298.8 366Z" />
  </>,
];

/**
 * Erza logo mark: a coral squircle holding an "E" built from three rows.
 * Every part has its own 0..1 progress so it can be built up on screen.
 */
export const ErzaMark: React.FC<{
  size: number;
  fill?: number;
  bars?: [number, number, number];
  glow?: number;
  outline?: number;
}> = ({size, fill = 1, bars = [1, 1, 1], glow = 0, outline = 0}) => {
  const r = size * 0.28;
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
            background: `radial-gradient(circle, rgba(255,106,85,${0.45 * glow}) 0%, rgba(255,106,85,0) 65%)`,
          }}
        />
      )}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: r,
          background: 'linear-gradient(140deg, #FF9A85 0%, #FF6A55 45%, #E8503A 100%)',
          opacity: fill,
          boxShadow: `0 ${size * 0.12}px ${size * 0.35}px rgba(120,30,15,${0.5 * fill}), inset 0 ${size * 0.012}px 0 rgba(255,255,255,0.35)`,
        }}
      />
      {outline > 0 && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            borderRadius: r,
            border: `${Math.max(1.5, size * 0.018)}px solid rgba(255,154,133,${outline})`,
          }}
        />
      )}
      <svg width={size} height={size} viewBox="0 0 600 600" style={{position: 'absolute', inset: 0}}>
        <g transform="translate(60 60) scale(0.8)" fill="#1A0B07">
          {ROWS.map((row, i) => (
            <g
              key={i}
              opacity={Math.min(1, bars[i] * 2)}
              transform={`translate(${(1 - bars[i]) * -60} 0)`}
            >
              {row}
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
};
