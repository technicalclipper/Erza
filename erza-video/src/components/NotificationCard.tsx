import React from 'react';
import {APPS, AppId, COLORS} from '../config';
import {INTER} from '../fonts';
import {CARD} from '../layout';
import {AppIcon} from './AppIcon';
import {RichText} from './Emoji';

export type CardProps = {
  app: AppId;
  title: string;
  body: string;
  time?: string;
  width?: number;
  large?: boolean;
  /** 0..1 glow strength and its colour */
  glow?: number;
  glowColor?: string;
  /** coloured border (e.g. priority) */
  ring?: number;
  ringColor?: string;
  badge?: React.ReactNode;
  solid?: boolean;
  style?: React.CSSProperties;
};

const ellipsis: React.CSSProperties = {whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'};

export const NotificationCard: React.FC<CardProps> = ({
  app,
  title,
  body,
  time = 'now',
  width = CARD.w,
  large = false,
  glow = 0,
  glowColor = COLORS.priority,
  ring = 0,
  ringColor = COLORS.priority,
  badge,
  solid = false,
  style,
}) => {
  const pad = large ? 18 : 15;
  const h = large ? 118 : CARD.h;
  const shadows = [
    '0 12px 30px rgba(0,0,0,0.38)',
    'inset 0 1px 0 rgba(255,255,255,0.07)',
    ring > 0 ? `0 0 0 ${1.5 * ring}px ${withAlpha(ringColor, 0.85 * ring)}` : '',
    glow > 0 ? `0 0 ${36 * glow}px ${8 * glow}px ${withAlpha(glowColor, 0.42 * glow)}` : '',
  ].filter(Boolean);
  return (
    <div
      style={{
        width,
        height: h,
        boxSizing: 'border-box',
        padding: `${pad - 2}px ${pad + 1}px`,
        borderRadius: 20,
        background: solid
          ? 'linear-gradient(180deg, rgba(60,60,80,0.98) 0%, rgba(42,42,58,0.98) 100%)'
          : 'linear-gradient(180deg, rgba(64,64,86,0.80) 0%, rgba(42,42,58,0.80) 100%)',
        border: `1px solid ${COLORS.cardBorder}`,
        boxShadow: shadows.join(', '),
        fontFamily: INTER,
        color: COLORS.text,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        ...style,
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 8, height: 20}}>
        <AppIcon app={app} size={large ? 22 : 20} />
        <div style={{fontSize: large ? 14 : 13, fontWeight: 600, color: COLORS.textDim, letterSpacing: '0.005em'}}>
          {APPS[app].name}
          <span style={{color: COLORS.textFaint, fontWeight: 500}}> &middot; {time}</span>
        </div>
        <div style={{flex: 1}} />
        {badge}
      </div>
      <div
        style={{
          ...ellipsis,
          fontSize: large ? 18 : 16,
          fontWeight: 600,
          marginTop: large ? 10 : 8,
          letterSpacing: '-0.005em',
        }}
      >
        <RichText text={title} />
      </div>
      <div style={{...ellipsis, fontSize: large ? 19 : 15, fontWeight: 400, marginTop: 3, color: 'rgba(245,245,247,0.74)'}}>
        <RichText text={body} />
      </div>
    </div>
  );
};

/** '#RRGGBB' + alpha -> rgba() */
export const withAlpha = (hex: string, a: number) => {
  if (!hex.startsWith('#')) return hex;
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${Math.max(0, Math.min(1, a))})`;
};

export const Pill: React.FC<{color: string; children: React.ReactNode; size?: number; style?: React.CSSProperties}> = ({
  color,
  children,
  size = 12,
  style,
}) => (
  <div
    style={{
      fontFamily: INTER,
      fontSize: size,
      fontWeight: 600,
      color,
      background: withAlpha(color, 0.16),
      border: `1px solid ${withAlpha(color, 0.45)}`,
      borderRadius: 999,
      padding: `${size * 0.25}px ${size * 0.7}px`,
      lineHeight: 1.2,
      whiteSpace: 'nowrap',
      ...style,
    }}
  >
    {children}
  </div>
);
