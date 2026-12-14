import React from 'react';
import {COLORS} from '../config';
import {SANS, SERIF} from '../fonts';
import {EASE_IN, EXPO_OUT, prog} from '../lib/anim';
import {RichText} from './Emoji';

export type HeadlineLine = {
  text: string;
  at: number; // frame the line starts animating in
  color?: string;
  size?: number;
  weight?: number;
  marginTop?: number;
};

/**
 * Kinetic serif headline (same type as the pitch deck): words rise in one after another
 * (50 ms stagger, expo-out, soft blur to sharp) and leave together. Coloured lines are set in italic.
 */
export const Headline: React.FC<{
  frame: number;
  lines: HeadlineLine[];
  x: number;
  y: number;
  align?: 'left' | 'center';
  size?: number;
  outAt?: number;
  outDur?: number;
}> = ({frame, lines, x, y, align = 'left', size = 76, outAt = Infinity, outDur = 20}) => {
  const first = Math.min(...lines.map((l) => l.at));
  if (frame < first - 1 || frame > outAt + outDur + 1) return null;
  const exit = prog(frame, outAt, outDur, EASE_IN);
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        transform: `translate(${align === 'center' ? '-50%' : '0'}, -50%) translateY(${-exit * 26}px)`,
        textAlign: align,
        fontFamily: SERIF,
        color: COLORS.text,
        opacity: 1 - exit,
        filter: exit > 0.01 ? `blur(${exit * 10}px)` : undefined,
      }}
    >
      {lines.map((line, li) => {
        const words = line.text.split(' ');
        // Instrument Serif is narrow and light, so it runs larger than the old sans sizes.
        const sub = line.color === COLORS.textDim;
        const fs = (line.size ?? size) * (sub ? 1 : 1.32);
        const accent = line.color !== undefined && !sub;
        return (
          <div
            key={li}
            style={{
              fontSize: fs,
              fontFamily: sub ? SANS : SERIF,
              fontWeight: 400,
              fontStyle: accent ? 'italic' : 'normal',
              letterSpacing: '-0.015em',
              lineHeight: 1.02,
              whiteSpace: 'nowrap',
              color: line.color ?? COLORS.text,
              marginTop: li === 0 ? 0 : line.marginTop ?? 0,
            }}
          >
            {words.map((w, wi) => {
              const p = prog(frame, line.at + wi * 3, 40, EXPO_OUT);
              return (
                <React.Fragment key={wi}>
                  <span
                    style={{
                      display: 'inline-block',
                      opacity: p,
                      transform: `translateY(${(1 - p) * 0.42}em)`,
                      filter: p < 0.99 ? `blur(${(1 - p) * 6}px)` : undefined,
                    }}
                  >
                    <RichText text={w} />
                  </span>
                  {wi < words.length - 1 ? ' ' : null}
                </React.Fragment>
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
