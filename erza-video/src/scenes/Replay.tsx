import React from 'react';
import {COLORS, T, TEXT} from '../config';
import {INTER} from '../fonts';
import {EASE_IN, EXPO_OUT, clamp, inOut, mix, popAt, prog, springAt} from '../lib/anim';
import {CARD, HEADSUP_TOP, LEFT_COL, LIST_TOP, SCREEN} from '../layout';
import {F, formatClock} from '../timeline';
import {AppIcon} from '../components/AppIcon';
import {Dust, Tap} from '../components/Effects';
import {RichText} from '../components/Emoji';
import {Headline} from '../components/Headline';
import {NotificationCard, Pill, withAlpha} from '../components/NotificationCard';
import {DATE_LABEL, LockClock, StatusBar, Wallpaper} from '../components/Phone';

const PAD = 16;
const B1_H = 38;
const B2_H = 38;
const B3_H = 46;
const GAP = 8;
const BASE_H = PAD + 20 + 10 + 22 + 8 + B1_H + 12 + 40 + PAD; // 182

/** Split text into typeable units, keeping {heart} as one unit. */
const units = (s: string) => s.match(/\{heart\}|\{pizza\}|./g) ?? [];

const Bubble: React.FC<{side: 'left' | 'right'; p: number; children: React.ReactNode; big?: boolean}> = ({side, p, children, big}) => (
  <div style={{display: 'flex', justifyContent: side === 'left' ? 'flex-start' : 'flex-end', height: '100%'}}>
    <div
      style={{
        alignSelf: 'flex-start',
        fontSize: big ? 26 : 15.5,
        fontWeight: 500,
        lineHeight: 1.2,
        padding: big ? '6px 12px' : '9px 13px',
        borderRadius: 16,
        borderBottomLeftRadius: side === 'left' ? 5 : 16,
        borderBottomRightRadius: side === 'right' ? 5 : 16,
        background: side === 'left' ? 'rgba(255,255,255,0.10)' : `linear-gradient(135deg, #8E80FF, ${COLORS.accent})`,
        color: COLORS.text,
        transform: `scale(${0.5 + 0.5 * p})`,
        transformOrigin: side === 'left' ? 'left bottom' : 'right bottom',
        opacity: Math.min(1, p * 1.6),
        whiteSpace: 'nowrap',
      }}
    >
      {children}
    </div>
  </div>
);

/** Phone screen in scene 6 (and, frozen, in scene 7). */
export const ReplayScreen: React.FC<{frame: number}> = ({frame}) => {
  const s6 = F(T.s6PhoneMove);
  const minutes = 5 * 60 + 58 + Math.floor(clamp((frame - s6) / (F(T.priorityAlert) - s6)) * 6);
  const focus = prog(frame, s6 + 10, 30, EXPO_OUT);

  // promos that dissolve before they land
  const promos = TEXT.buriers.map((b, i) => {
    const t0 = F(T.promos[i]);
    const dissolveAt = t0 + F(0.17);
    const p = prog(frame, t0, 22, EXPO_OUT);
    const y = mix(-120, HEADSUP_TOP + 10, p);
    const d = prog(frame, dissolveAt, 10, EASE_IN);
    return {b, i, t0, dissolveAt, y, d, p};
  });
  const mutedCount = promos.filter((p) => frame >= p.dissolveAt).length;
  const mutedPill = popAt(frame - promos[0].dissolveAt - 4);
  const lastBump = promos.reduce((acc, p) => (frame >= p.dissolveAt ? p.dissolveAt : acc), -999);
  const bump = 1 + 0.12 * Math.max(0, 1 - (frame - lastBump - 4) / 10) * (frame - lastBump - 4 >= 0 ? 1 : 0);

  // priority alert
  const pa = F(T.priorityAlert);
  const pp = springAt(frame - pa);
  const replyMode = prog(frame, F(T.tapReply) + 2, 14, EXPO_OUT);
  const sent = F(T.tapSend) + 4;
  const b2 = prog(frame, sent, 18, EXPO_OUT);
  const b2pop = popAt(frame - sent);
  const heart = F(T.heartArrives);
  const b3 = prog(frame, heart, 18, EXPO_OUT);
  const b3pop = popAt(frame - heart);
  const cardH = BASE_H + (B2_H + GAP) * b2 + (B3_H + GAP) * b3;
  const glowPulse = inOut(frame, pa, 8, pa + 40, 60);

  // typing
  const replyUnits = units(TEXT.reply);
  const typed = frame >= sent ? 0 : Math.floor(clamp((frame - F(T.typeStart)) / (F(T.typeEnd) - F(T.typeStart))) * replyUnits.length);
  const caretOn = Math.floor(frame / 16) % 2 === 0;

  // bank (silent)
  const bk = F(T.bankSilent);
  const bp = springAt(frame - bk);
  const bankTop = LIST_TOP + (frame >= pa ? (cardH + 10) * Math.min(1, pp) : 0);

  // geometry for taps
  const actionY = LIST_TOP + cardH - PAD - 20;

  const edgeFlash = inOut(frame, pa, 6, pa + 10, 40);

  return (
    <>
      <Wallpaper />
      <StatusBar time={formatClock(minutes)} />
      <LockClock time={formatClock(minutes)} date={DATE_LABEL} />
      {/* focus pill */}
      <div
        style={{
          position: 'absolute',
          left: SCREEN.w / 2,
          top: 198,
          transform: `translate(-50%, ${(1 - focus) * 8}px)`,
          opacity: focus,
          display: 'flex',
          alignItems: 'center',
          gap: 7,
          fontFamily: INTER,
          fontSize: 13.5,
          fontWeight: 600,
          color: '#CFC9FF',
          background: withAlpha(COLORS.accent, 0.22),
          border: `1px solid ${withAlpha(COLORS.accent, 0.5)}`,
          borderRadius: 999,
          padding: '5px 12px',
          whiteSpace: 'nowrap',
        }}
      >
        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#CFC9FF" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="7" width="18" height="13" rx="2.5" />
          <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7" />
        </svg>
        {TEXT.focusPill}
      </div>

      {/* silent bank card */}
      {frame >= bk && (
        <div style={{position: 'absolute', left: CARD.x, top: bankTop + (1 - bp) * -20, opacity: clamp(bp * 1.5)}}>
          <NotificationCard app="northstar" title={'₹2,400 debited'} body="From A/c XX42 via UPI" badge={<Pill color={COLORS.silent}>Silent</Pill>} />
        </div>
      )}

      {/* priority alert */}
      {frame >= pa && (
        <div
          style={{
            position: 'absolute',
            left: CARD.x,
            top: LIST_TOP + (1 - pp) * -260,
            width: CARD.w,
            height: cardH,
            boxSizing: 'border-box',
            padding: PAD,
            borderRadius: 22,
            background: 'linear-gradient(180deg, rgba(66,52,70,0.98) 0%, rgba(44,40,56,0.98) 100%)',
            boxShadow: [
              `0 0 0 1.5px ${withAlpha(COLORS.priority, 0.9)}`,
              `0 0 ${30 + 40 * glowPulse}px ${6 + 10 * glowPulse}px ${withAlpha(COLORS.priority, 0.28 + 0.3 * glowPulse)}`,
              '0 16px 36px rgba(0,0,0,0.45)',
            ].join(', '),
            fontFamily: INTER,
            color: COLORS.text,
            opacity: clamp(pp * 2),
            overflow: 'hidden',
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 8, height: 20}}>
            <AppIcon app="chatly" size={20} />
            <div style={{fontSize: 13, fontWeight: 600, color: COLORS.textDim}}>
              Chatly <span style={{color: COLORS.textFaint, fontWeight: 500}}>&middot; now</span>
            </div>
            <div style={{flex: 1}} />
            <Pill color={COLORS.priority}>Priority</Pill>
          </div>
          <div style={{fontSize: 17, fontWeight: 600, marginTop: 10, height: 22}}>{TEXT.girlfriend}</div>
          <div style={{marginTop: 8, height: B1_H}}>
            <Bubble side="left" p={1}>
              {TEXT.ananya1}
            </Bubble>
          </div>
          <div style={{height: (B2_H + GAP) * b2, overflow: 'visible', paddingTop: GAP * b2, boxSizing: 'border-box'}}>
            {b2 > 0 && (
              <div style={{height: B2_H}}>
                <Bubble side="right" p={b2pop}>
                  <RichText text={TEXT.reply} />
                </Bubble>
              </div>
            )}
          </div>
          <div style={{height: (B3_H + GAP) * b3, overflow: 'visible', paddingTop: GAP * b3, boxSizing: 'border-box'}}>
            {b3 > 0 && (
              <div style={{height: B3_H}}>
                <Bubble side="left" p={b3pop} big>
                  <RichText text={TEXT.heartReply} />
                </Bubble>
              </div>
            )}
          </div>
          {/* actions / reply field */}
          <div style={{position: 'absolute', left: PAD, right: PAD, bottom: PAD, height: 40}}>
            <div style={{position: 'absolute', inset: 0, display: 'flex', gap: 10, opacity: 1 - replyMode}}>
              <div
                style={{
                  height: 40,
                  padding: '0 18px',
                  borderRadius: 20,
                  background: withAlpha(COLORS.accent, 0.22),
                  color: '#CFC9FF',
                  fontSize: 15,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {TEXT.replyAction}
              </div>
              <div style={{height: 40, padding: '0 14px', borderRadius: 20, color: COLORS.textDim, fontSize: 15, fontWeight: 600, display: 'flex', alignItems: 'center'}}>
                {TEXT.markRead}
              </div>
            </div>
            {replyMode > 0 && (
              <div style={{position: 'absolute', inset: 0, display: 'flex', gap: 8, opacity: replyMode, transform: `translateY(${(1 - replyMode) * 8}px)`}}>
                <div
                  style={{
                    flex: 1,
                    height: 40,
                    borderRadius: 20,
                    background: 'rgba(255,255,255,0.08)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    display: 'flex',
                    alignItems: 'center',
                    padding: '0 14px',
                    fontSize: 15.5,
                    fontWeight: 500,
                    color: typed > 0 ? COLORS.text : COLORS.textFaint,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {typed > 0 ? <RichText text={replyUnits.slice(0, typed).join('')} /> : frame < sent ? '' : TEXT.replyPlaceholder}
                  {frame < sent && <span style={{display: 'inline-block', width: 2, height: 19, marginLeft: 1, background: caretOn ? COLORS.accentLight : 'transparent'}} />}
                  {frame < sent && typed === 0 && <span style={{color: COLORS.textFaint, marginLeft: 2}}>{TEXT.replyPlaceholder}</span>}
                </div>
                <div
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    background: `linear-gradient(135deg, #9A8CFF, ${COLORS.accent})`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <svg width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" />
                  </svg>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* promos dissolving mid-flight */}
      {promos.map(({b, i, t0, dissolveAt, y, d}) =>
        frame >= t0 && d < 1 ? (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: CARD.x,
              top: y,
              opacity: 1 - d,
              filter: `grayscale(${Math.min(1, (frame - dissolveAt + 4) / 6)}) blur(${d * 3}px)`,
            }}
          >
            <NotificationCard app={b.app} title={b.title} body={b.body} solid />
          </div>
        ) : null,
      )}
      {promos.map(({i, dissolveAt, y}) => (
        <Dust key={`d${i}`} frame={frame} at={dissolveAt} x={CARD.x} y={y} w={CARD.w} h={CARD.h} seed={i * 53 + 11} count={110} drift={0.9} />
      ))}

      {/* muted counter */}
      {mutedPill > 0 && (
        <div
          style={{
            position: 'absolute',
            left: SCREEN.w / 2,
            top: SCREEN.h - 74,
            transform: `translateX(-50%) scale(${mutedPill * bump})`,
            opacity: Math.min(1, mutedPill * 1.5),
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            fontFamily: INTER,
            fontSize: 14,
            fontWeight: 600,
            color: '#C3C8D3',
            background: 'rgba(91,97,112,0.35)',
            border: '1px solid rgba(160,168,184,0.35)',
            borderRadius: 999,
            padding: '7px 14px',
            whiteSpace: 'nowrap',
          }}
        >
          <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="#C3C8D3" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9M3 3l18 18" />
          </svg>
          {TEXT.mutedPill} {mutedCount}
        </div>
      )}

      {/* coral edge flash when the alert breaks through Focus */}
      {edgeFlash > 0 && (
        <div style={{position: 'absolute', inset: 0, boxShadow: `inset 0 0 ${60 * edgeFlash}px ${12 * edgeFlash}px ${withAlpha(COLORS.priority, 0.45 * edgeFlash)}`}} />
      )}

      <Tap frame={frame} at={F(T.tapReply)} x={CARD.x + PAD + 40} y={actionY} />
      <Tap frame={frame} at={F(T.tapSend)} x={CARD.x + CARD.w - PAD - 20} y={actionY} />
    </>
  );
};

export const ReplayHeadline: React.FC<{frame: number}> = ({frame}) => (
  <Headline
    frame={frame}
    x={LEFT_COL}
    y={540}
    size={88}
    outAt={F(T.s6Out)}
    lines={[
      {text: TEXT.s6Headline1, at: F(T.s6Head1In)},
      {text: TEXT.s6Headline2, at: F(T.s6Head2In), color: COLORS.accentLight},
    ]}
  />
);
