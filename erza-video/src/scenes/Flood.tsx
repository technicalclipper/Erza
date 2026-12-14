import React from 'react';
import {COLORS, T, TEXT} from '../config';
import {MONO, SANS, SERIF} from '../fonts';
import {EASE_IN, EXPO_OUT, clamp, inOut, prog, springAt} from '../lib/anim';
import {CARD, LEFT_COL, LIST_TOP, PITCH, SCREEN} from '../layout';
import {ARRIVALS, F, counterAt, floodClockMinutes, formatClock} from '../timeline';
import {MotionBlur} from '../components/Effects';
import {Headline} from '../components/Headline';
import {NotificationCard} from '../components/NotificationCard';
import {DATE_LABEL, LockClock, StatusBar, Wallpaper} from '../components/Phone';

const stackOffset = (t: number) => {
  let off = 0;
  for (const a of ARRIVALS) {
    if (a.f > t) break;
    off += PITCH * springAt(t - a.f);
  }
  return off;
};

/** Maps real frames to the flood's own timeline (it plays backwards during the rewind). */
export const floodTime = (frame: number) => {
  const r0 = F(T.rewindStart);
  const r1 = F(T.rewindEnd);
  if (frame <= r0) return frame;
  const u = clamp((frame - r0) / (r1 - r0));
  // ease-in-out, but quick to get going
  const e = u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2;
  return r0 + (F(1.0) - r0) * e;
};

/** The phone screen during scenes 1-3. */
export const FloodScreen: React.FC<{frame: number}> = ({frame}) => {
  const t = floodTime(frame);
  const tPrev = floodTime(frame - 1);
  const rewinding = frame > F(T.rewindStart);
  const vel = Math.abs(stackOffset(t) - stackOffset(tPrev));
  const blurY = Math.min(rewinding ? 30 : 11, vel * (rewinding ? 0.22 : 0.3));

  const clearStart = F(T.clear);
  const arrived = ARRIVALS.filter((a) => a.f <= t);
  const items: React.ReactNode[] = [];
  let off = 0;
  for (let j = arrived.length - 1, k = 0; j >= 0; j--, k++) {
    const a = arrived[j];
    const age = t - a.f;
    const p = springAt(age);
    const y = off;
    off += PITCH * p;
    if (y > SCREEN.h - LIST_TOP + 10) break;
    const exit = prog(t, clearStart + k * 2.2, 22, EASE_IN);
    if (exit >= 1) continue;
    const isAnanya = a.kind === 'ananya';
    const glow = isAnanya ? prog(age, 0, 24) * (0.78 + 0.22 * Math.sin(age * 0.12)) : 0;
    items.push(
      <div
        key={`${a.f}-${j}`}
        style={{
          position: 'absolute',
          left: CARD.x,
          top: LIST_TOP + y + (1 - p) * -34 + exit * 300,
          opacity: Math.min(1, p * 1.6) * (1 - exit),
          transform: `scale(${0.95 + 0.05 * Math.min(1, p)})`,
          transformOrigin: 'center top',
        }}
      >
        <NotificationCard app={a.app} title={a.title} body={a.body} glow={glow} ring={glow * 0.9} solid={isAnanya} />
      </div>,
    );
  }

  // Break-up message: alone, centred.
  const bAge = t - F(T.breakup);
  const bp = springAt(bAge);
  const minutes = floodClockMinutes(t);

  return (
    <>
      <Wallpaper />
      <StatusBar time={formatClock(minutes)} />
      <LockClock time={formatClock(minutes)} date={DATE_LABEL} />
      <MotionBlur y={blurY} style={{position: 'absolute', inset: 0}}>
        {items.reverse()}
      </MotionBlur>
      {bAge > 0 && (
        <div
          style={{
            position: 'absolute',
            left: CARD.x,
            top: 318 + (1 - bp) * -150,
            opacity: clamp(bp * 2),
          }}
        >
          <NotificationCard app="chatly" title={TEXT.girlfriend} body={TEXT.breakup} large solid />
        </div>
      )}
    </>
  );
};

/** "Today: 312 notifications" counter, top-right of the frame. */
export const FloodCounter: React.FC<{frame: number}> = ({frame}) => {
  const vis = inOut(frame, F(T.firstNotif) - 6, 24, F(T.clear), 24);
  if (vis <= 0) return null;
  const n = counterAt(Math.min(frame, F(T.floodEnd)));
  return (
    <div
      style={{
        position: 'absolute',
        right: 110,
        top: 84,
        fontFamily: SANS,
        fontWeight: 500,
        color: COLORS.textDim,
        opacity: vis,
        transform: `translateY(${(1 - vis) * -14}px)`,
        fontVariantNumeric: 'tabular-nums',
        letterSpacing: '-0.01em',
        textAlign: 'right',
      }}
    >
      <div style={{fontFamily: MONO, fontSize: 18, letterSpacing: '0.08em', textTransform: 'uppercase', color: COLORS.textFaint}}>{TEXT.counterLabel}</div>
      <div style={{display: 'flex', alignItems: 'baseline', justifyContent: 'flex-end', gap: 12, marginTop: 2}}>
        <span style={{fontFamily: SERIF, color: COLORS.text, fontWeight: 400, fontSize: 84, letterSpacing: '-0.02em', lineHeight: 1}}>{n}</span>
        <span style={{fontFamily: MONO, fontSize: 18, letterSpacing: '0.08em', textTransform: 'uppercase'}}>{TEXT.counterSuffix}</span>
      </div>
    </div>
  );
};

/** Headlines for scenes 1 and 2. */
export const FloodHeadlines: React.FC<{frame: number}> = ({frame}) => (
  <>
    <Headline
      frame={frame}
      x={LEFT_COL}
      y={540}
      size={78}
      outAt={F(T.s1HeadOut)}
      lines={[
        {text: TEXT.s1Headline[0], at: F(T.s1HeadIn)},
        {text: TEXT.s1Headline[1], at: F(T.s1HeadIn) + 8},
      ]}
    />
    <Headline
      frame={frame}
      x={LEFT_COL}
      y={540}
      size={70}
      outAt={F(T.rewindStart)}
      outDur={16}
      lines={[
        {text: TEXT.s2Headline1[0], at: F(T.s2Head1In)},
        {text: TEXT.s2Headline1[1], at: F(T.s2Head1In) + 8},
        {text: TEXT.s2Headline2, at: F(T.s2Head2In), color: COLORS.priority, marginTop: 30},
      ]}
    />
  </>
);

export const floodCoral = (frame: number) => inOut(frame, F(T.breakup) + 10, 80, F(T.rewindStart), 40) * EXPO_OUT(1);
