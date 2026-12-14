import React from 'react';
import {APPS, AppId} from '../config';

/** Original, simple glyphs for the fictional apps. */
const Glyph: React.FC<{app: AppId}> = ({app}) => {
  const w = '#fff';
  switch (app) {
    case 'chatly':
      return <path d="M5 6.5h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-7l-4 3v-3H5a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2z" fill={w} />;
    case 'cartly':
      return (
        <g fill="none" stroke={w} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
          <path d="M5 9h14l-1.2 10H6.2L5 9z" fill={w} stroke="none" />
          <path d="M9 9V7.5a3 3 0 0 1 6 0V9" />
        </g>
      );
    case 'munch':
      return (
        <g fill="none" stroke={w} strokeWidth={2} strokeLinecap="round">
          <path d="M4 12h16a8 8 0 0 1-16 0z" fill={w} stroke="none" />
          <path d="M9 4.5c-1 1.2 1 2 0 3.5M13 4.5c-1 1.2 1 2 0 3.5" />
        </g>
      );
    case 'loop':
      return (
        <g>
          <circle cx="12" cy="12" r="6.2" fill="none" stroke={w} strokeWidth={2.6} />
          <circle cx="17.6" cy="6.4" r="2" fill={w} />
        </g>
      );
    case 'teamly':
      return (
        <g fill={w}>
          <rect x="5" y="5" width="6" height="6" rx="1.8" />
          <rect x="13" y="5" width="6" height="6" rx="1.8" opacity={0.7} />
          <rect x="5" y="13" width="6" height="6" rx="1.8" opacity={0.7} />
          <rect x="13" y="13" width="6" height="6" rx="1.8" />
        </g>
      );
    case 'northstar':
      return <path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z" fill={w} />;
    case 'newsly':
      return (
        <g fill={w}>
          <rect x="5" y="5.5" width="14" height="3" rx="1" />
          <rect x="5" y="10.5" width="9" height="2" rx="1" opacity={0.8} />
          <rect x="5" y="14.5" width="12" height="2" rx="1" opacity={0.8} />
        </g>
      );
  }
};

export const AppIcon: React.FC<{app: AppId; size?: number; radius?: number}> = ({app, size = 20, radius}) => {
  const c = APPS[app].color;
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: radius ?? size * 0.3,
        background: `linear-gradient(160deg, ${c} 0%, ${c} 55%, rgba(0,0,0,0.18) 160%), ${c}`,
        boxShadow: 'inset 0 1px 0 rgba(255,255,255,0.25)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <svg width={size * 0.72} height={size * 0.72} viewBox="0 0 24 24">
        <Glyph app={app} />
      </svg>
    </div>
  );
};
