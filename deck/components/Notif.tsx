import {APPS, OUTCOME_LABEL, type AppId, type Outcome} from '@/lib/apps';
import {AppIcon} from './AppIcon';

type Props = {
  app: AppId;
  title: string;
  body?: string;
  time?: string;
  /** Erza's decision. Leave out to show a plain, unsorted notification. */
  outcome?: Outcome;
  score?: number;
  /** Show the plain "buzz" marker used on the problem slide. */
  buzz?: boolean;
  /** Narrow layout: no time, title may wrap, short decision pill under the title. */
  compact?: boolean;
  className?: string;
  style?: React.CSSProperties;
};

export function Notif({app, title, body, time = 'now', outcome, score, buzz, compact, className = '', style}: Props) {
  return (
    <div className={`notif${outcome ? ` is-${outcome}` : ''}${compact ? ' is-compact' : ''} ${className}`} style={style}>
      <div className="notif-head">
        <AppIcon app={app} />
        <span className="notif-app">
          {APPS[app].name} {!compact && <span>· {time}</span>}
        </span>
        {buzz && <BuzzMark />}
        {outcome && !compact && <Verdict outcome={outcome} score={score} />}
      </div>
      <div className="notif-title">{title}</div>
      {body && <div className="notif-body">{body}</div>}
      {outcome && compact && (
        <div className="notif-foot">
          <Verdict outcome={outcome} score={score} short />
        </div>
      )}
    </div>
  );
}

/** The score + decision pill. The score is shown alone; how it is computed is not. */
export function Verdict({outcome, score, short}: {outcome: Outcome; score?: number; short?: boolean}) {
  const label = short ? {priority: 'Priority', silent: 'Silent', muted: 'Muted'}[outcome] : OUTCOME_LABEL[outcome];
  return (
    <span className={`verdict v-${outcome}`}>
      {score !== undefined && <b>{score.toFixed(1)}</b>}
      {label}
    </span>
  );
}

function BuzzMark() {
  return (
    <span className="buzz" aria-label="vibrates">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
        <rect x="8" y="4" width="8" height="16" rx="2" />
        <path d="M4.5 9v6M19.5 9v6M2 10.5v3M22 10.5v3" />
      </svg>
    </span>
  );
}
