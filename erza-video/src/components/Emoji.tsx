import React from 'react';

/** Consistent SVG emoji (no dependence on the system emoji font). */
export const Heart: React.FC<{size?: number | string}> = ({size = '1em'}) => {
  const id = 'h' + React.useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" style={{display: 'inline-block', verticalAlign: '-0.14em'}}>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF7A62" />
          <stop offset="1" stopColor="#E03A24" />
        </linearGradient>
      </defs>
      <path
        d="M12 21.2s-7.6-4.6-10.1-9.3C.3 8.5 2 4.3 5.9 3.9c2.3-.2 4 1 5.1 2.7.2.3.6.3.8 0 1.1-1.7 2.8-2.9 5.1-2.7 3.9.4 5.6 4.6 4 8C19.6 16.6 12 21.2 12 21.2z"
        fill={`url(#${id})`}
      />
      <ellipse cx="7.2" cy="7.6" rx="2.1" ry="1.3" fill="#fff" opacity="0.35" transform="rotate(-30 7.2 7.6)" />
    </svg>
  );
};

export const Pizza: React.FC<{size?: number | string}> = ({size = '1em'}) => (
  <svg width={size} height={size} viewBox="0 0 24 24" style={{display: 'inline-block', verticalAlign: '-0.14em'}}>
    <path d="M3 6.5c5.7-3 12.3-3 18 0L12 22 3 6.5z" fill="#FFC94D" />
    <path d="M2.2 5.2c6.1-3.4 13.5-3.4 19.6 0l-1 2.1C15 4.3 9 4.3 3.2 7.3l-1-2.1z" fill="#D9822B" />
    <circle cx="9" cy="10" r="1.7" fill="#E8503A" />
    <circle cx="14.6" cy="9.6" r="1.6" fill="#E8503A" />
    <circle cx="12" cy="15" r="1.5" fill="#E8503A" />
  </svg>
);

/** Renders text with {heart} / {pizza} tokens replaced by SVG emoji. */
export const RichText: React.FC<{text: string}> = ({text}) => {
  const parts = text.split(/(\{heart\}|\{pizza\})/g).filter(Boolean);
  return (
    <>
      {parts.map((p, i) =>
        p === '{heart}' ? <Heart key={i} /> : p === '{pizza}' ? <Pizza key={i} /> : <React.Fragment key={i}>{p}</React.Fragment>,
      )}
    </>
  );
};
