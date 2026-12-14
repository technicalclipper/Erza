import React from 'react';
import {COLORS} from '../config';
import {INTER} from '../fonts';
import {PHONE, SCREEN} from '../layout';

/** Generic modern Android phone: thin bezels, centred punch-hole, rounded corners. */
export const PhoneBody: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <div style={{position: 'relative', width: PHONE.w, height: PHONE.h}}>
    {/* side keys */}
    <div style={{position: 'absolute', right: -3, top: 196, width: 5, height: 64, borderRadius: 3, background: 'linear-gradient(90deg,#1c1c22,#4a4a56)'}} />
    <div style={{position: 'absolute', right: -3, top: 292, width: 5, height: 112, borderRadius: 3, background: 'linear-gradient(90deg,#1c1c22,#4a4a56)'}} />
    {/* body */}
    <div
      style={{
        position: 'absolute',
        inset: 0,
        borderRadius: PHONE.rOut,
        background: 'linear-gradient(150deg,#41414d 0%,#1b1b22 32%,#101015 70%,#26262e 100%)',
        boxShadow: [
          '0 60px 140px rgba(0,0,0,0.70)',
          '0 18px 40px rgba(0,0,0,0.45)',
          '0 0 0 1px rgba(255,255,255,0.09)',
          'inset 0 0 0 1.5px rgba(255,255,255,0.12)',
          'inset 0 0 0 4px rgba(0,0,0,0.55)',
        ].join(', '),
      }}
    />
    {/* screen */}
    <div
      style={{
        position: 'absolute',
        left: PHONE.bezel,
        top: PHONE.bezel,
        width: SCREEN.w,
        height: SCREEN.h,
        borderRadius: PHONE.rIn,
        overflow: 'hidden',
        background: '#05050a',
        isolation: 'isolate',
      }}
    >
      {children}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(118deg, rgba(255,255,255,0.055) 0%, rgba(255,255,255,0) 38%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: SCREEN.w / 2 - 9,
          top: 13,
          width: 18,
          height: 18,
          borderRadius: 9,
          background: 'radial-gradient(circle at 40% 35%, #1d1d2a 0%, #030305 60%)',
          boxShadow: '0 0 0 1.5px rgba(255,255,255,0.05)',
        }}
      />
    </div>
  </div>
);

export const Wallpaper: React.FC = () => (
  <div
    style={{
      position: 'absolute',
      inset: 0,
      background: [
        'radial-gradient(95% 55% at 12% 6%, rgba(104,82,230,0.55) 0%, rgba(104,82,230,0) 70%)',
        'radial-gradient(85% 50% at 100% 100%, rgba(22,120,152,0.42) 0%, rgba(22,120,152,0) 70%)',
        'radial-gradient(70% 40% at 85% 42%, rgba(196,70,140,0.16) 0%, rgba(196,70,140,0) 70%)',
        'linear-gradient(180deg,#13122a 0%,#0a0a15 100%)',
      ].join(', '),
    }}
  />
);

const StatusIcons: React.FC = () => (
  <svg width="66" height="14" viewBox="0 0 66 14">
    {/* signal */}
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={i * 4.5} y={10 - i * 3} width={3} height={4 + i * 3} rx={0.8} fill="#fff" opacity={i < 3 ? 1 : 0.45} />
    ))}
    {/* wifi */}
    <g transform="translate(23,1)" fill="none" stroke="#fff" strokeWidth={1.8} strokeLinecap="round">
      <path d="M1 5.2a9.5 9.5 0 0 1 13 0" />
      <path d="M3.4 7.8a6 6 0 0 1 8.2 0" />
      <circle cx="7.5" cy="11" r="1.3" fill="#fff" stroke="none" />
    </g>
    {/* battery */}
    <rect x="43" y="2.5" width="20" height="10" rx="2.6" fill="none" stroke="rgba(255,255,255,0.55)" strokeWidth={1.2} />
    <rect x="45" y="4.5" width="13" height="6" rx="1.3" fill="#fff" />
    <rect x="63.6" y="5.5" width="1.6" height="4" rx="0.8" fill="rgba(255,255,255,0.55)" />
  </svg>
);

export const StatusBar: React.FC<{time: string}> = ({time}) => (
  <div
    style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: SCREEN.w,
      height: 44,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 30px 0 34px',
      boxSizing: 'border-box',
      fontFamily: INTER,
      fontSize: 15,
      fontWeight: 600,
      color: COLORS.text,
      fontVariantNumeric: 'tabular-nums',
    }}
  >
    <div>{time}</div>
    <StatusIcons />
  </div>
);

export const LockClock: React.FC<{time: string; date: string; opacity?: number}> = ({time, date, opacity = 1}) => (
  <div style={{position: 'absolute', top: 62, left: 0, width: SCREEN.w, textAlign: 'center', fontFamily: INTER, color: COLORS.text, opacity}}>
    <div style={{fontSize: 86, fontWeight: 300, letterSpacing: '-0.03em', lineHeight: 1, fontVariantNumeric: 'tabular-nums'}}>{time}</div>
    <div style={{fontSize: 16, fontWeight: 500, marginTop: 14, color: COLORS.textDim}}>{date}</div>
  </div>
);

export const DATE_LABEL = 'Monday, 14 December';
