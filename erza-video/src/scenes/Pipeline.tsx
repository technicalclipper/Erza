import React from 'react';
import {COLORS, PIPELINE_CARDS, PipelineCard, T, TEXT} from '../config';
import {MONO, SANS} from '../fonts';
import {CUBIC_OUT, EASE_IN, EASE_IN_OUT, EXPO_OUT, clamp, inOut, mix, popAt, prog, springAt} from '../lib/anim';
import {CARD, HEADSUP_TOP, LIST_TOP, PHONE, PITCH} from '../layout';
import {F} from '../timeline';
import {Dust, MotionBlur} from '../components/Effects';
import {NotificationCard, Pill, withAlpha} from '../components/NotificationCard';
import {DATE_LABEL, LockClock, StatusBar, Wallpaper} from '../components/Phone';
import {ScoreDial} from '../components/ScoreDial';

const NODE_Y = 590;
const NODES_X = [700, 1000, 1300, 1600];
const TRACK_Y = 344; // floating card centre
const FLOAT_W = 380;
const DIAL_R = 122;

/** Where the phone sits in scene 5 (matches rig.ts). */
const PH = {x: 330, y: 540, s: 0.72};
const phonePoint = (screenY: number) => ({
  x: PH.x,
  y: PH.y + (PHONE.bezel + screenY - PHONE.h / 2) * PH.s,
  s: (CARD.w * PH.s) / FLOAT_W,
});
const HU = phonePoint(HEADSUP_TOP + CARD.h / 2);
const SLOT = [phonePoint(LIST_TOP + CARD.h / 2), phonePoint(LIST_TOP + PITCH + CARD.h / 2)];

const DECISION_COLOR = {priority: COLORS.priority, muted: COLORS.muted, silent: COLORS.silent};
const DECISION_TEXT = {priority: '#FF8A70', muted: '#C6B9B3', silent: '#FFD9C2'};

const moveDur = (a: number, b: number) => Math.min(F(0.45), (b - a) * 0.85);

type Pose = {x: number; y: number; s: number; o: number};

/** Floating card pose for a pipeline card at a frame (null = not floating). */
const poseAt = (c: PipelineCard, frame: number): Pose | null => {
  const lift = F(c.lift);
  const n = c.nodes.map(F);
  if (frame < lift) return null;
  const at = (i: number) => ({x: NODES_X[i], y: TRACK_Y});
  // lift -> node 1
  if (frame <= n[0]) {
    const u = EASE_IN_OUT(clamp((frame - lift) / (n[0] - lift)));
    return {x: mix(HU.x, at(0).x, u), y: mix(HU.y, at(0).y, u) - Math.sin(u * Math.PI) * 60, s: mix(HU.s, 1, EXPO_OUT(Math.min(1, u * 1.4))), o: 1};
  }
  for (let i = 0; i < 3; i++) {
    if (frame <= n[i + 1]) {
      const md = moveDur(n[i], n[i + 1]);
      const u = EASE_IN_OUT(clamp((frame - (n[i + 1] - md)) / md));
      return {x: mix(at(i).x, at(i + 1).x, u), y: TRACK_Y, s: 1, o: 1};
    }
  }
  const exit = F(c.exitAt);
  if (c.exit === 'dissolve') {
    const d = prog(frame, exit, 14, EASE_IN);
    if (d >= 1) return null;
    return {x: at(3).x, y: TRACK_Y, s: 1, o: 1 - d};
  }
  const back = F(0.55);
  if (frame <= exit) return {x: at(3).x, y: TRACK_Y, s: 1, o: 1};
  if (frame > exit + back + 2) return null;
  const slot = c.decision === 'priority' ? SLOT[0] : SLOT[1];
  const u = EASE_IN_OUT(clamp((frame - exit) / back));
  return {x: mix(at(3).x, slot.x, u), y: mix(TRACK_Y, slot.y, u) - Math.sin(u * Math.PI) * 70, s: mix(1, slot.s, u), o: 1 - prog(frame, exit + back - 3, 5)};
};

/** Is node i of card c currently processing (0..1)? */
const nodeActive = (c: PipelineCard, i: number, frame: number) => {
  const n = c.nodes.map(F);
  const start = n[i] - 3;
  const end = i < 3 ? n[i + 1] - moveDur(n[i], n[i + 1]) : F(c.exitAt);
  return inOut(frame, start, 8, end, 14);
};

const NodeGlyph: React.FC<{i: number}> = ({i}) => (
  <svg width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    {i === 0 && <path d="M5 7h14M5 12h14M5 17h9" />}
    {i === 1 && <path d="M12 3l1.9 6.1L20 11l-6.1 1.9L12 19l-1.9-6.1L4 11l6.1-1.9z" />}
    {i === 2 && (
      <>
        <path d="M4 7h10M18 7h2M4 17h4M12 17h8" />
        <circle cx="16" cy="7" r="2" />
        <circle cx="10" cy="17" r="2" />
      </>
    )}
  </svg>
);

const Chip: React.FC<{text: string; p: number; lit?: string; style?: React.CSSProperties}> = ({text, p, lit, style}) => (
  <div
    style={{
      fontFamily: SANS,
      fontSize: 20,
      fontWeight: 600,
      color: lit ? '#fff' : COLORS.text,
      background: lit ? withAlpha(lit, 0.22) : 'rgba(255,255,255,0.07)',
      border: `1.5px solid ${lit ? withAlpha(lit, 0.75) : 'rgba(255,255,255,0.16)'}`,
      boxShadow: lit ? `0 0 26px ${withAlpha(lit, 0.45)}` : undefined,
      borderRadius: 999,
      padding: '9px 20px',
      whiteSpace: 'nowrap',
      opacity: Math.min(1, p * 1.4),
      transform: `scale(${0.6 + 0.4 * p})`,
      ...style,
    }}
  >
    {text}
  </div>
);

/** Scene 5 overlay: the decision pipeline. */
export const PipelineOverlay: React.FC<{frame: number}> = ({frame}) => {
  const inAt = F(T.pipelineIn);
  const out = F(T.s5Out) - 12;
  if (frame < inAt - 2 || frame > out + 26) return null;
  const vis = 1 - prog(frame, out, 24, EASE_IN);
  const lineDraw = prog(frame, inAt + 6, 50, EASE_IN_OUT);

  // dial state
  let value = 0;
  let dialActive = 0;
  for (const c of PIPELINE_CARDS) {
    const cs = F(c.nodes[3]) + 5;
    if (frame >= cs) {
      const reset = prog(frame, F(c.exitAt) + 18, 14, EASE_IN_OUT);
      value = c.score * prog(frame, cs, F(c.countDur), CUBIC_OUT) * (1 - reset);
      dialActive = 1 - reset;
    }
  }
  // latest decision
  let decision: {c: PipelineCard; p: number} | null = null;
  for (const c of PIPELINE_CARDS) {
    if (frame >= F(c.decisionAt)) {
      decision = {c, p: popAt(frame - F(c.decisionAt)) * (1 - prog(frame, F(c.exitAt) + 18, 14, EASE_IN))};
    }
  }

  const nodeIn = (i: number) => popAt(frame - (inAt + i * 5));
  const actives = [0, 1, 2, 3].map((i) => Math.max(...PIPELINE_CARDS.map((c) => nodeActive(c, i, frame))));

  return (
    <div style={{position: 'absolute', inset: 0, opacity: vis}}>
      {/* eyebrow */}
      <div
        style={{
          position: 'absolute',
          left: 1150,
          top: 168,
          transform: `translate(-50%, ${(1 - nodeIn(0)) * 14}px)`,
          opacity: Math.min(1, nodeIn(0)),
          fontFamily: MONO,
          fontSize: 19,
          fontWeight: 400,
          letterSpacing: '0.12em',
          textTransform: 'uppercase',
          color: COLORS.accentLight,
          display: 'flex',
          alignItems: 'center',
          gap: 16,
          whiteSpace: 'nowrap',
        }}
      >
        <div style={{width: 40, height: 1.5, background: `linear-gradient(90deg, transparent, ${COLORS.accentLight})`}} />
        {TEXT.s5Eyebrow}
        <div style={{width: 40, height: 1.5, background: `linear-gradient(90deg, ${COLORS.accentLight}, transparent)`}} />
      </div>

      {/* track */}
      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <defs>
          <linearGradient id="trackGrad" gradientUnits="userSpaceOnUse" x1={NODES_X[0]} y1={0} x2={NODES_X[3] - DIAL_R} y2={0}>
            <stop offset="0" stopColor="rgba(255,154,133,0.15)" />
            <stop offset="0.5" stopColor="rgba(255,154,133,0.45)" />
            <stop offset="1" stopColor="rgba(255,154,133,0.15)" />
          </linearGradient>
          <filter id="pulseGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>
        <line
          x1={NODES_X[0]}
          y1={NODE_Y}
          x2={mix(NODES_X[0], NODES_X[3] - DIAL_R - 8, lineDraw)}
          y2={NODE_Y}
          stroke="url(#trackGrad)"
          strokeWidth={2.5}
        />
        {/* light pulses travelling between nodes */}
        {PIPELINE_CARDS.map((c) =>
          [0, 1, 2].map((i) => {
            const n0 = F(c.nodes[i]);
            const n1 = F(c.nodes[i + 1]);
            const md = moveDur(n0, n1);
            const u = (frame - (n1 - md)) / md;
            if (u < 0 || u > 1) return null;
            const e = EASE_IN_OUT(u);
            const x = mix(NODES_X[i], i === 2 ? NODES_X[3] - DIAL_R : NODES_X[i + 1], e);
            const tail = mix(NODES_X[i], x, 0.55);
            return (
              <g key={`${c.id}-${i}`}>
                <line x1={tail} y1={NODE_Y} x2={x} y2={NODE_Y} stroke={COLORS.accentLight} strokeWidth={3} opacity={0.9} strokeLinecap="round" />
                <circle cx={x} cy={NODE_Y} r={12} fill={COLORS.accent} filter="url(#pulseGlow)" />
                <circle cx={x} cy={NODE_Y} r={5} fill="#fff" />
              </g>
            );
          }),
        )}
        {/* beams from active node to the card */}
        {[0, 1, 2].map((i) =>
          actives[i] > 0.01 ? (
            <line
              key={i}
              x1={NODES_X[i]}
              y1={TRACK_Y + 62}
              x2={NODES_X[i]}
              y2={NODE_Y - 34}
              stroke={COLORS.accentLight}
              strokeWidth={2}
              strokeDasharray="3 7"
              strokeDashoffset={-frame * 0.8}
              opacity={0.6 * actives[i]}
            />
          ) : null,
        )}
      </svg>

      {/* nodes 1-3 */}
      {[0, 1, 2].map((i) => {
        const p = nodeIn(i);
        const a = actives[i];
        return (
          <React.Fragment key={i}>
            <div
              style={{
                position: 'absolute',
                left: NODES_X[i] - 30,
                top: NODE_Y - 30,
                width: 60,
                height: 60,
                borderRadius: 30,
                background: `radial-gradient(circle at 50% 35%, ${withAlpha(COLORS.accent, 0.35 + 0.5 * a)}, ${withAlpha(COLORS.accent, 0.12 + 0.3 * a)})`,
                border: `2px solid ${withAlpha(COLORS.accentLight, 0.45 + 0.55 * a)}`,
                boxShadow: `0 0 ${20 + 40 * a}px ${withAlpha(COLORS.accent, 0.25 + 0.5 * a)}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${p * (1 + 0.12 * a)})`,
                opacity: Math.min(1, p * 1.5),
              }}
            >
              <NodeGlyph i={i} />
            </div>
            <div
              style={{
                position: 'absolute',
                left: NODES_X[i],
                top: NODE_Y + 48,
                transform: `translate(-50%, ${(1 - p) * 10}px)`,
                opacity: Math.min(1, p) * (0.6 + 0.4 * a),
                fontFamily: SANS,
                fontSize: 21,
                fontWeight: 600,
                color: COLORS.text,
                whiteSpace: 'nowrap',
              }}
            >
              {TEXT.s5Nodes[i]}
            </div>
          </React.Fragment>
        );
      })}

      {/* dial (node 4) */}
      <div
        style={{
          position: 'absolute',
          left: NODES_X[3] - (DIAL_R + 40),
          top: NODE_Y - (DIAL_R + 40),
          transform: `scale(${nodeIn(3)})`,
          opacity: Math.min(1, nodeIn(3) * 1.5),
        }}
      >
        <ScoreDial value={value} radius={DIAL_R} active={dialActive} label={TEXT.s5ScoreLabel} />
      </div>
      {decision && decision.p > 0.001 && (
        <div
          style={{
            position: 'absolute',
            left: NODES_X[3],
            top: NODE_Y + DIAL_R + 44,
            transform: `translate(-50%, -50%) scale(${0.6 + 0.4 * decision.p})`,
            opacity: Math.min(1, decision.p * 1.4),
            fontFamily: SANS,
            fontSize: 24,
            fontWeight: 700,
            color: DECISION_TEXT[decision.c.decision],
            background: withAlpha(DECISION_COLOR[decision.c.decision], 0.18),
            border: `1.5px solid ${withAlpha(DECISION_COLOR[decision.c.decision], 0.7)}`,
            boxShadow: `0 0 32px ${withAlpha(DECISION_COLOR[decision.c.decision], 0.35)}`,
            borderRadius: 999,
            padding: '10px 24px 10px 18px',
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            whiteSpace: 'nowrap',
          }}
        >
          <div style={{width: 12, height: 12, borderRadius: 6, background: DECISION_COLOR[decision.c.decision]}} />
          {TEXT.decisions[decision.c.decision]}
        </div>
      )}

      {/* chips */}
      {PIPELINE_CARDS.map((c) => {
        const gone = prog(frame, F(c.exitAt) + (c.exit === 'dissolve' ? 0 : 6), 14, EASE_IN);
        if (gone >= 1 || frame < F(c.nodes[1])) return null;
        return (
          <React.Fragment key={c.id}>
            {c.context.map((txt, k) => {
              const p = popAt(frame - F(c.nodes[1] + 0.12 + k * 0.08));
              if (p <= 0) return null;
              return (
                <div key={txt} style={{position: 'absolute', left: NODES_X[1], top: NODE_Y + 112 + k * 60, transform: 'translateX(-50%)', opacity: 1 - gone}}>
                  <Chip text={txt} p={p} />
                </div>
              );
            })}
            {c.rule &&
              (() => {
                const p = popAt(frame - F(c.nodes[2] + 0.12));
                if (p <= 0) return null;
                return (
                  <div style={{position: 'absolute', left: NODES_X[2], top: NODE_Y + 112, transform: 'translateX(-50%)', opacity: 1 - gone}}>
                    <Chip text={c.rule} p={p} lit={DECISION_COLOR[c.decision] === COLORS.muted ? '#A3928A' : DECISION_COLOR[c.decision]} />
                  </div>
                );
              })()}
          </React.Fragment>
        );
      })}

      {/* floating cards */}
      {PIPELINE_CARDS.map((c, ci) => {
        const pose = poseAt(c, frame);
        const prev = poseAt(c, frame - 1);
        const decided = prog(frame, F(c.decisionAt), 16, EXPO_OUT);
        const dissolving = c.exit === 'dissolve' ? prog(frame, F(c.exitAt), 10) : 0;
        const read = (frame - F(c.nodes[0])) / F(0.5);
        return (
          <React.Fragment key={c.id}>
            {pose && (
              <MotionBlur
                x={prev ? Math.min(16, Math.abs(pose.x - prev.x) * 0.3) : 0}
                y={prev ? Math.min(16, Math.abs(pose.y - prev.y) * 0.3) : 0}
                style={{
                  position: 'absolute',
                  left: pose.x - FLOAT_W / 2,
                  top: pose.y - 50,
                  width: FLOAT_W,
                  height: 100,
                  transform: `scale(${pose.s})`,
                  opacity: pose.o,
                }}
              >
                <div
                  style={{
                    filter: c.decision === 'muted' && decided > 0 ? `grayscale(${decided}) brightness(${1 - 0.3 * decided})` : undefined,
                  }}
                >
                  <div style={{position: 'relative', borderRadius: 20, overflow: 'visible'}}>
                    <NotificationCard
                      app={c.app}
                      title={c.title}
                      body={c.body}
                      width={FLOAT_W}
                      solid
                      ring={c.decision !== 'muted' ? decided : 0}
                      ringColor={DECISION_COLOR[c.decision]}
                      glow={c.decision === 'priority' ? decided : c.decision === 'silent' ? decided * 0.5 : 0}
                      glowColor={DECISION_COLOR[c.decision]}
                    />
                    {read > 0 && read < 1 && (
                      <div style={{position: 'absolute', inset: 0, borderRadius: 20, overflow: 'hidden'}}>
                        <div
                          style={{
                            position: 'absolute',
                            top: 0,
                            bottom: 0,
                            left: mix(-120, FLOAT_W + 20, EASE_IN_OUT(read)),
                            width: 100,
                            background: 'linear-gradient(90deg, rgba(255,154,133,0) 0%, rgba(255,154,133,0.45) 60%, rgba(255,220,206,0.8) 100%)',
                          }}
                        />
                      </div>
                    )}
                  </div>
                </div>
              </MotionBlur>
            )}
            {c.exit === 'dissolve' && dissolving > 0 && (
              <Dust frame={frame} at={F(c.exitAt)} x={NODES_X[3] - FLOAT_W / 2} y={TRACK_Y - 50} w={FLOAT_W} h={100} seed={ci * 101 + 7} count={140} drift={1.3} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

/** Phone screen during scene 5: lock screen, heads-ups that lift out, and returned cards. */
export const PipelineScreen: React.FC<{frame: number}> = ({frame}) => {
  const ananya = PIPELINE_CARDS[0];
  const bank = PIPELINE_CARDS[2];
  const arrive = (c: PipelineCard) => F(c.exitAt + 0.55) - 2;
  const pA = springAt(frame - arrive(ananya));
  const pB = springAt(frame - arrive(bank));
  return (
    <>
      <Wallpaper />
      <StatusBar time="6:04" />
      <LockClock time="6:04" date={DATE_LABEL} />
      {/* heads-ups */}
      {PIPELINE_CARDS.map((c) => {
        const t0 = F(c.notifAt);
        if (frame < t0 || frame > F(c.lift) + 1) return null;
        const p = springAt(frame - t0);
        return (
          <div key={c.id} style={{position: 'absolute', left: CARD.x, top: HEADSUP_TOP + (1 - p) * -130, opacity: clamp(p * 2)}}>
            <NotificationCard app={c.app} title={c.title} body={c.body} solid />
          </div>
        );
      })}
      {/* returned to the list */}
      {frame >= arrive(ananya) && (
        <div style={{position: 'absolute', left: CARD.x, top: LIST_TOP, opacity: clamp(pA * 3)}}>
          <NotificationCard
            app="chatly"
            title={ananya.title}
            body={ananya.body}
            solid
            ring={1}
            glow={0.7 + 0.3 * Math.sin(frame * 0.12)}
            badge={<Pill color={COLORS.priority}>Priority</Pill>}
          />
        </div>
      )}
      {frame >= arrive(bank) && (
        <div style={{position: 'absolute', left: CARD.x, top: LIST_TOP + PITCH, opacity: clamp(pB * 3)}}>
          <NotificationCard app={bank.app} title={bank.title} body={bank.body} badge={<Pill color={COLORS.silent}>Silent</Pill>} />
        </div>
      )}
    </>
  );
};
