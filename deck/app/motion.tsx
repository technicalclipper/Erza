'use client';

import {useEffect, useRef, useState, type CSSProperties} from 'react';

/** Stagger step for `.rv` reveals and SVG loops. */
export const d = (n: number) => ({'--d': n}) as CSSProperties;

/** Deterministic 0..1 noise, so server and client render the same SVG. */
const noise = (i: number) => ((i * 7919 + 104729) % 997) / 997;

/** Expanding rings from one point: a notification arriving. */
export function Ripple({size = 900, style}: {size?: number; style?: CSSProperties}) {
  return (
    <svg className="ripple" width={size} height={size} viewBox="-100 -100 200 200" style={style} aria-hidden>
      {[0, 1, 2, 3].map((i) => (
        <circle key={i} r="96" style={d(i)} />
      ))}
      <circle className="ripple-core" r="3" />
    </svg>
  );
}

/** Vibration arcs either side of the phone, synced with its shake. */
export function BuzzArcs() {
  return (
    <svg className="buzz" width="640" height="200" viewBox="0 0 640 200" aria-hidden>
      <path d="M40 60q-22 40 0 80M18 40q-34 60 0 120" />
      <path d="M600 60q22 40 0 80M622 40q34 60 0 120" />
    </svg>
  );
}

/** Rows of notifications streaming past. Four of them matter. */
export function Flood() {
  const W = 1700;
  const rows = [
    {y: 10, dur: 26, hot: 3},
    {y: 62, dur: 18, hot: -1},
    {y: 114, dur: 32, hot: 5},
    {y: 166, dur: 22, hot: 1},
  ];
  return (
    <svg className="flood" width={W} height="210" viewBox={`0 0 ${W} 210`} aria-hidden>
      <g>
        {rows.map((r, ri) => {
          const pills = Array.from({length: 8}, (_, i) => ({x: i * 215 + noise(ri * 9 + i) * 40, w: 120 + noise(ri * 31 + i) * 50}));
          return (
            <g key={ri} className="flood-row" style={{animationDuration: `${r.dur}s`}}>
              {[0, W].map((off) =>
                pills.map((p, i) => (
                  <g key={`${off}-${i}`} transform={`translate(${p.x + off} ${r.y})`} className={i === r.hot ? 'hot' : ''}>
                    <rect width={p.w} height="36" rx="18" />
                    <circle cx="18" cy="18" r="7" />
                    <rect x="34" y="15" width={p.w - 52} height="6" rx="3" className="txt" />
                  </g>
                )),
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/** One waking day of pings, drawn tick by tick. */
export function DayTicks({n = 237}: {n?: number}) {
  const W = 1700;
  const step = W / n;
  return (
    <svg className="ticks" width={W} height="150" viewBox={`0 0 ${W} 150`} aria-hidden>
      <line x1="0" x2={W} y1="112" y2="112" />
      {Array.from({length: n}, (_, i) => {
        const hot = i % 41 === 17;
        const h = hot ? 96 : 18 + Math.round(noise(i) * 56);
        return (
          <rect
            key={i}
            x={(i * step).toFixed(1)}
            y={112 - h}
            width={hot ? 4 : 2}
            height={h}
            rx="1"
            className={hot ? 'hot' : ''}
            style={{animationDelay: `${300 + i * 7}ms`}}
          />
        );
      })}
      <text x="0" y="142">
        7 AM
      </text>
      <text x={W} y="142" textAnchor="end">
        11 PM
      </text>
      <text x={W / 2} y="142" textAnchor="middle" className="hot">
        One day · 237 pings · the coral ones mattered
      </text>
    </svg>
  );
}

/** Counts up (or down) each time it scrolls or slides into view. */
export function CountUp({to, from = 0, suffix = '', decimals = 0}: {to: number; from?: number; suffix?: string; decimals?: number}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(to);
  useEffect(() => {
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf);
      if (!e.isIntersecting || matchMedia('(prefers-reduced-motion: reduce)').matches) return setV(to);
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1500);
        setV(Math.round(from + (to - from) * (1 - (1 - p) ** 3)));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      setV(from);
      raf = requestAnimationFrame(tick);
    });
    io.observe(ref.current!);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [to, from]);
  return (
    <span ref={ref}>
      {decimals ? (v / 10 ** decimals).toFixed(decimals) : v}
      {suffix}
    </span>
  );
}

/** Track above the pipeline: a signal runs through the four steps. */
export function FlowTrack() {
  const W = 1700;
  const centers = [0, 1, 2, 3].map((i) => 206 + i * 429);
  return (
    <svg className="flow" width={W} height="44" viewBox={`0 0 ${W} 44`} aria-hidden>
      <line x1={centers[0]} x2={centers[3]} y1="22" y2="22" className="flow-track" />
      <line x1={centers[0]} x2={centers[3]} y1="22" y2="22" className="flow-dash" />
      {centers.map((x, i) => (
        <circle key={x} cx={x} cy="22" r="9" className="flow-node" style={d(i)} />
      ))}
      <circle cx={centers[0]} cy="22" r="6" className="flow-dot" />
    </svg>
  );
}

/** Small animated glyph for each pipeline step. */
export function StepGlyph({kind}: {kind: 'catch' | 'read' | 'score' | 'act'}) {
  return (
    <svg className={`glyph g-${kind}`} width="96" height="72" viewBox="0 0 96 72" aria-hidden>
      {kind === 'catch' && (
        <>
          <g className="bell">
            <path d="M34 50V34a14 14 0 0 1 28 0v16l5 5H29z" />
            <path d="M44 60a4 4 0 0 0 8 0" />
          </g>
          <path className="ring r1" d="M70 22q6 8 0 16" />
          <path className="ring r2" d="M26 22q-6 8 0 16" />
        </>
      )}
      {kind === 'read' && (
        <>
          <rect x="10" y="12" width="70" height="7" rx="3.5" />
          <rect x="10" y="30" width="54" height="7" rx="3.5" />
          <rect x="10" y="48" width="64" height="7" rx="3.5" />
          <rect className="scan" x="4" y="6" width="84" height="18" rx="6" />
        </>
      )}
      {kind === 'score' && (
        <>
          <path className="arc-track" d="M14 62a34 34 0 0 1 68 0" />
          <path className="arc-fill" d="M14 62a34 34 0 0 1 68 0" pathLength={100} />
          <line className="needle" x1="48" y1="62" x2="48" y2="34" />
          <circle cx="48" cy="62" r="4" />
        </>
      )}
      {kind === 'act' && (
        <>
          <rect className="bar b1" x="12" y="50" width="12" height="12" rx="3" />
          <rect className="bar b2" x="32" y="34" width="12" height="28" rx="3" />
          <rect className="bar b3" x="52" y="12" width="12" height="50" rx="3" />
          <path className="ring r1" d="M74 26q7 11 0 22" />
          <path className="ring r2" d="M82 20q11 17 0 34" />
        </>
      )}
    </svg>
  );
}

/** Score bar that fills to score/10. */
export function ScoreBar({score, tone, delay}: {score: number; tone: string; delay: number}) {
  return (
    <svg className="scorebar" width="160" height="10" viewBox="0 0 160 10" preserveAspectRatio="none" aria-hidden>
      <rect width="160" height="10" rx="5" className="track" />
      <rect width={score * 16} height="10" rx="5" className={`fill t-${tone}`} style={d(delay)} />
    </svg>
  );
}

/** Data stays on the phone: packets bounce off a wall before the cloud. */
export function OffCloud() {
  return (
    <svg className="offcloud" width="780" height="230" viewBox="0 0 780 230" aria-hidden>
      <rect className="ph" x="20" y="14" width="120" height="186" rx="24" />
      <rect className="chip" x="55" y="82" width="50" height="50" rx="10" />
      <g className="orbit">
        <circle cx="80" cy="52" r="5" />
        <circle cx="80" cy="162" r="4" />
      </g>
      <line className="wire" x1="150" y1="107" x2="560" y2="107" />
      {[0, 1, 2].map((i) => (
        <circle key={i} className="packet" cx="160" cy="107" r="6" style={d(i)} />
      ))}
      <line className="wall" x1="430" y1="70" x2="430" y2="144" />
      <path className="cloud" d="M600 140H730a30 30 0 0 0 0-60a44 44 0 0 0-84-10a34 34 0 0 0-46 70z" />
      <path className="x" d="M640 80l50 50M690 80l-50 50" />
      <text x="80" y="226" textAnchor="middle">
        On this phone
      </text>
      <text x="665" y="226" textAnchor="middle">
        No server
      </text>
    </svg>
  );
}

/** Gradient boosting, drawn: each small tree reads one signal and adds its slice; the slices stack into the score. */
export function BoostStack({score, trees}: {score: number; trees: {label: string; share: number}[]}) {
  let at = 0;
  return (
    <div className="boost">
      {trees.map((t, i) => {
        const left = at;
        at += t.share;
        return (
          <div key={t.label} className="boost-row" style={d(i)}>
            <svg className="boost-tree" width="40" height="34" viewBox="0 0 40 34" aria-hidden>
              <path d="M20 6L9 18M20 6l11 12M9 18L4 29M9 18l6 11" />
              <circle cx="20" cy="6" r="4" />
              <circle cx="9" cy="18" r="3.5" />
              <circle cx="31" cy="18" r="3.5" className="off" />
              <circle cx="4" cy="29" r="3" className="off" />
              <circle cx="15" cy="29" r="3" className="leaf" />
            </svg>
            <span className="boost-label">{t.label}</span>
            <span className="boost-track">
              <i style={{left: `${left * 10}%`, width: `${t.share * 10}%`}} />
            </span>
          </div>
        );
      })}
      <div className="boost-total">
        <span className="mono">Adds up to</span>
        <span className="display">
          <CountUp to={Math.round(score * 10)} decimals={1} />
        </span>
      </div>
    </div>
  );
}
