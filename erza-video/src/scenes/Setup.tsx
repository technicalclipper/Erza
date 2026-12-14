import React from 'react';
import {COLORS, T, TEXT} from '../config';
import {INTER} from '../fonts';
import {EASE_IN_OUT, EXPO_OUT, clamp, mix, popAt, prog} from '../lib/anim';
import {LEFT_COL, SCREEN} from '../layout';
import {F} from '../timeline';
import {AppIcon} from '../components/AppIcon';
import {Tap} from '../components/Effects';
import {ErzaMark} from '../components/ErzaMark';
import {Headline} from '../components/Headline';
import {withAlpha} from '../components/NotificationCard';
import {StatusBar} from '../components/Phone';

const PAD = 20;
const ROW_TOP = 206;
const ROW_H = 76;
const RULE_H = 90;
const RULE_PITCH = 102;
const TOGGLE_X = SCREEN.w - PAD - 26; // toggle centre

/* Coordinates used by the taps (screen space). */
export const STAR_POS = {x: SCREEN.w - PAD - 16, y: ROW_TOP + ROW_H / 2};
export const WORKING_POS = {x: TOGGLE_X, y: ROW_TOP + ROW_H / 2};
export const rulePos = (i: number) => ({x: TOGGLE_X - 12, y: ROW_TOP + i * RULE_PITCH + RULE_H / 2});

const Toggle: React.FC<{on: number}> = ({on}) => (
  <div
    style={{
      width: 52,
      height: 32,
      borderRadius: 16,
      background: on > 0 ? `linear-gradient(90deg, ${withAlpha(COLORS.accent, on)} 0%, ${withAlpha('#9A8CFF', on)} 100%), rgba(255,255,255,0.14)` : 'rgba(255,255,255,0.14)',
      position: 'relative',
      flexShrink: 0,
      boxShadow: on > 0 ? `0 0 16px ${withAlpha(COLORS.accent, 0.5 * on)}` : undefined,
    }}
  >
    <div
      style={{
        position: 'absolute',
        top: 4,
        left: mix(4, 24, on),
        width: 24,
        height: 24,
        borderRadius: 12,
        background: '#fff',
        boxShadow: '0 2px 6px rgba(0,0,0,0.35)',
      }}
    />
  </div>
);

const Star: React.FC<{fill: number}> = ({fill}) => (
  <svg width={30} height={30} viewBox="0 0 24 24" style={{overflow: 'visible'}}>
    <path
      d="M12 2.8l2.75 5.6 6.15.9-4.45 4.33 1.05 6.12L12 16.87l-5.5 2.88 1.05-6.12L3.1 9.3l6.15-.9L12 2.8z"
      fill={fill > 0 ? withAlpha(COLORS.priority, fill) : 'none'}
      stroke={fill > 0.5 ? COLORS.priority : 'rgba(255,255,255,0.45)'}
      strokeWidth={1.6}
      strokeLinejoin="round"
    />
  </svg>
);

const ModeIcon: React.FC<{i: number}> = ({i}) => (
  <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={1.9} strokeLinecap="round" strokeLinejoin="round">
    {i === 0 && (
      <>
        <rect x="3" y="7" width="18" height="13" rx="2.5" />
        <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18" />
      </>
    )}
    {i === 1 && (
      <>
        <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z" />
        <path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z" />
      </>
    )}
    {i === 2 && <path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z" />}
  </svg>
);

const RuleIcon: React.FC<{i: number}> = ({i}) => {
  if (i === 0) return <AppIcon app="cartly" size={40} radius={12} />;
  return (
    <div
      style={{
        width: 40,
        height: 40,
        borderRadius: 12,
        background: 'rgba(255,255,255,0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: INTER,
        fontWeight: 700,
        fontSize: 16,
        color: '#fff',
        flexShrink: 0,
      }}
    >
      {i === 1 ? (
        'Aa'
      ) : (
        <svg width={22} height={22} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={1.9} strokeLinecap="round">
          <circle cx="12" cy="12" r="8.5" />
          <path d="M12 7.5V12l3 2" />
        </svg>
      )}
    </div>
  );
};

const PageTitle: React.FC<{title: string; sub: string}> = ({title, sub}) => (
  <div style={{position: 'absolute', left: PAD, top: 104}}>
    <div style={{fontSize: 32, fontWeight: 700, letterSpacing: '-0.02em', color: COLORS.text}}>{title}</div>
    <div style={{fontSize: 15, fontWeight: 500, color: COLORS.textDim, marginTop: 6}}>{sub}</div>
  </div>
);

/** Row entrance: rises in with a stagger. */
const rowIn = (frame: number, start: number, i: number) => prog(frame, start + i * 3, 30, EXPO_OUT);

/** Erza's setup screen shown on the phone in scene 4. */
export const SetupScreen: React.FC<{frame: number}> = ({frame}) => {
  const b1 = F(T.s4PhoneIn) + 18;
  const b2 = F(T.beat2);
  const b3 = F(T.beat3);
  const page = prog(frame, b2, 34, EXPO_OUT) + prog(frame, b3, 34, EXPO_OUT);

  const star = popAt(frame - F(T.tapStar));
  const tag = popAt(frame - F(T.tapStar) - 5);
  const working = prog(frame, F(T.tapWorking), 14, EXPO_OUT);
  const hint = prog(frame, F(T.tapWorking) + 12, 30, EXPO_OUT);
  const rulesOn = T.tapRules.map((t) => prog(frame, F(t), 14, EXPO_OUT));

  const pageStyle = (i: number): React.CSSProperties => ({
    position: 'absolute',
    left: (i - page) * SCREEN.w,
    top: 0,
    width: SCREEN.w,
    height: SCREEN.h,
  });

  return (
    <div style={{position: 'absolute', inset: 0, fontFamily: INTER, color: COLORS.text}}>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,#14131f 0%,#0c0c13 100%)'}} />
      <div style={{position: 'absolute', left: -60, top: -80, width: 360, height: 300, background: 'radial-gradient(closest-side, rgba(124,108,255,0.22), rgba(124,108,255,0))'}} />
      <StatusBar time="9:12" />
      {/* app bar */}
      <div style={{position: 'absolute', left: PAD, top: 56, display: 'flex', alignItems: 'center', gap: 10}}>
        <ErzaMark size={28} />
        <div style={{fontSize: 19, fontWeight: 700, letterSpacing: '-0.01em'}}>Erza</div>
      </div>
      <div style={{position: 'absolute', right: PAD, top: 56, display: 'flex', gap: 6}}>
        {[0, 1, 2].map((i) => {
          const active = clamp(1 - Math.abs(page - i));
          return (
            <div
              key={i}
              style={{
                width: 8 + 14 * active,
                height: 8,
                borderRadius: 4,
                marginTop: 10,
                background: active > 0.5 ? COLORS.accent : 'rgba(255,255,255,0.22)',
              }}
            />
          );
        })}
      </div>

      {/* Page 1: priorities */}
      <div style={pageStyle(0)}>
        <PageTitle title={TEXT.s4Priorities.title} sub={TEXT.s4Priorities.sub} />
        {TEXT.s4Priorities.people.map((p, i) => {
          const r = rowIn(frame, b1, i);
          const isTop = i === 0;
          return (
            <div
              key={p.name}
              style={{
                position: 'absolute',
                left: PAD,
                width: SCREEN.w - 2 * PAD,
                top: ROW_TOP + i * ROW_H + (1 - r) * 24,
                height: ROW_H,
                opacity: r,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                borderBottom: i < 2 ? '1px solid rgba(255,255,255,0.07)' : undefined,
              }}
            >
              <div
                style={{
                  width: 46,
                  height: 46,
                  borderRadius: 23,
                  background: `linear-gradient(140deg, ${p.color}, ${withAlpha(p.color, 0.55)})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontWeight: 700,
                  fontSize: 19,
                  flexShrink: 0,
                  boxShadow: isTop && star > 0 ? `0 0 0 ${2.5 * Math.min(1, star)}px ${COLORS.priority}` : undefined,
                }}
              >
                {p.name[0]}
              </div>
              <div style={{flex: 1}}>
                <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                  <div style={{fontSize: 17, fontWeight: 600}}>{p.name}</div>
                  {isTop && tag > 0 && (
                    <div
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: '#FF8A8D',
                        background: withAlpha(COLORS.priority, 0.16),
                        border: `1px solid ${withAlpha(COLORS.priority, 0.5)}`,
                        borderRadius: 999,
                        padding: '3px 9px',
                        transform: `scale(${tag})`,
                        transformOrigin: 'left center',
                        opacity: Math.min(1, tag * 1.5),
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {TEXT.s4Priorities.tag}
                    </div>
                  )}
                </div>
                <div style={{fontSize: 14, color: COLORS.textFaint, marginTop: 3}}>{p.detail}</div>
              </div>
              <div style={{transform: `scale(${isTop ? 1 + 0.25 * Math.sin(clamp(star) * Math.PI) : 1})`}}>
                <Star fill={isTop ? Math.min(1, star) : 0} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Page 2: context */}
      <div style={pageStyle(1)}>
        <PageTitle title={TEXT.s4Context.title} sub={TEXT.s4Context.sub} />
        {TEXT.s4Context.modes.map((m, i) => {
          const r = rowIn(frame, b2 + 6, i);
          const on = i === 0 ? working : 0;
          return (
            <div
              key={m}
              style={{
                position: 'absolute',
                left: PAD - 10,
                width: SCREEN.w - 2 * PAD + 20,
                top: ROW_TOP + i * ROW_H + (1 - r) * 24 + 4,
                height: ROW_H - 8,
                opacity: r,
                display: 'flex',
                alignItems: 'center',
                gap: 14,
                padding: '0 10px',
                boxSizing: 'border-box',
                borderRadius: 18,
                background: withAlpha(COLORS.accent, 0.12 * on),
                border: `1px solid ${withAlpha(COLORS.accent, 0.35 * on)}`,
              }}
            >
              <div
                style={{
                  width: 40,
                  height: 40,
                  borderRadius: 12,
                  background: on > 0.5 ? withAlpha(COLORS.accent, 0.4) : 'rgba(255,255,255,0.08)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <ModeIcon i={i} />
              </div>
              <div style={{flex: 1, fontSize: 17, fontWeight: 600}}>{m}</div>
              <Toggle on={on} />
            </div>
          );
        })}
        <div
          style={{
            position: 'absolute',
            left: PAD,
            top: ROW_TOP + 3 * ROW_H + 22 + (1 - hint) * 12,
            opacity: hint,
            fontSize: 15,
            fontWeight: 500,
            color: COLORS.accentLight,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <svg width={16} height={16} viewBox="0 0 24 24">
            <path d="M12 2l2.2 7.8L22 12l-7.8 2.2L12 22l-2.2-7.8L2 12l7.8-2.2z" fill={COLORS.accentLight} />
          </svg>
          {TEXT.s4Context.hint}
        </div>
      </div>

      {/* Page 3: rules */}
      <div style={pageStyle(2)}>
        <PageTitle title={TEXT.s4Rules.title} sub={TEXT.s4Rules.sub} />
        {TEXT.s4Rules.rules.map((rule, i) => {
          const r = rowIn(frame, b3 + 6, i);
          const on = rulesOn[i];
          return (
            <div
              key={rule.title}
              style={{
                position: 'absolute',
                left: PAD - 6,
                width: SCREEN.w - 2 * PAD + 12,
                top: ROW_TOP + i * RULE_PITCH + (1 - r) * 24,
                height: RULE_H,
                opacity: r,
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '0 14px',
                boxSizing: 'border-box',
                borderRadius: 20,
                background: `linear-gradient(180deg, rgba(255,255,255,0.065), rgba(255,255,255,0.035))`,
                border: `1px solid ${on > 0.5 ? withAlpha(COLORS.accent, 0.45) : 'rgba(255,255,255,0.08)'}`,
              }}
            >
              <RuleIcon i={i} />
              <div style={{flex: 1, minWidth: 0}}>
                <div style={{fontSize: 15, fontWeight: 600, lineHeight: 1.25}}>{rule.title}</div>
                <div style={{fontSize: 13, color: COLORS.textFaint, marginTop: 4}}>{rule.detail}</div>
              </div>
              <Toggle on={on} />
            </div>
          );
        })}
      </div>

      {/* taps */}
      <Tap frame={frame} at={F(T.tapStar)} x={STAR_POS.x} y={STAR_POS.y} />
      <Tap frame={frame} at={F(T.tapWorking)} x={WORKING_POS.x + 10} y={WORKING_POS.y} />
      {T.tapRules.map((t, i) => (
        <Tap key={i} frame={frame} at={F(t)} x={rulePos(i).x + 10} y={rulePos(i).y} />
      ))}
    </div>
  );
};

/** Scene 4 headline + step indicator (left column). */
export const SetupOverlay: React.FC<{frame: number}> = ({frame}) => {
  const out = F(T.s4Out);
  const stepsIn = prog(frame, F(T.s4StepsIn), 36, EXPO_OUT);
  const stepsOut = prog(frame, out, 20, EASE_IN_OUT);
  const page = prog(frame, F(T.beat2), 34, EXPO_OUT) + prog(frame, F(T.beat3), 34, EXPO_OUT);
  return (
    <>
      <Headline
        frame={frame}
        x={LEFT_COL}
        y={486}
        size={66}
        outAt={out}
        lines={[
          {text: TEXT.s4Headline[0], at: F(T.s4HeadIn)},
          {text: TEXT.s4Headline[1], at: F(T.s4Head2In), color: COLORS.accentLight},
        ]}
      />
      {frame >= F(T.s4StepsIn) && frame < out + 24 && (
        <div
          style={{
            position: 'absolute',
            left: LEFT_COL,
            top: 620,
            display: 'flex',
            gap: 14,
            fontFamily: INTER,
            opacity: stepsIn * (1 - stepsOut),
            transform: `translateY(${(1 - stepsIn) * 18 - stepsOut * 20}px)`,
          }}
        >
          {TEXT.s4Steps.map((s, i) => {
            const a = clamp(1 - Math.abs(page - i));
            return (
              <div
                key={s}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  padding: '10px 20px 10px 12px',
                  borderRadius: 999,
                  fontSize: 22,
                  fontWeight: 600,
                  color: a > 0.5 ? COLORS.text : COLORS.textFaint,
                  background: withAlpha(COLORS.accent, 0.18 * a),
                  border: `1px solid ${a > 0.02 ? withAlpha(COLORS.accent, 0.2 + 0.4 * a) : 'rgba(255,255,255,0.10)'}`,
                }}
              >
                <div
                  style={{
                    width: 30,
                    height: 30,
                    borderRadius: 15,
                    fontSize: 15,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: a > 0.5 ? COLORS.accent : 'rgba(255,255,255,0.08)',
                    color: '#fff',
                  }}
                >
                  {i + 1}
                </div>
                {s}
              </div>
            );
          })}
        </div>
      )}
    </>
  );
};
