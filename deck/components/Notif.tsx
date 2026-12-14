import {APPS, type AppId, type Outcome} from '@/lib/apps';
import {AppIcon} from './AppIcon';

type Props = {
  app: AppId;
  title: string;
  body?: string;
  time?: string;
  /** Erza's decision. Leave out to show a plain, unsorted notification. */
  outcome?: Outcome;
  score?: number;
  /** Plain notification that matters (problem slide). */
  hot?: boolean;
};

export function Notif({app, title, body, time = 'now', outcome, score, hot}: Props) {
  return (
    <div className={`notif${hot ? ' hot' : ''}`}>
      <div className="notif-head">
        <AppIcon app={app} />
        <span>{APPS[app].name}</span>
        <span className="notif-time">{outcome ? <Verdict outcome={outcome} score={score} /> : time}</span>
      </div>
      <div className="notif-title">{title}</div>
      {body && <div className="notif-body">{body}</div>}
    </div>
  );
}

const SHORT: Record<Outcome, string> = {priority: 'Priority', silent: 'Silent', muted: 'Muted'};

/** Score + decision tag. Only the score is shown, never how it is computed. */
export function Verdict({outcome, score}: {outcome: Outcome; score?: number}) {
  return (
    <span className={`verdict v-${outcome}`}>
      {score !== undefined && `${score.toFixed(1)} · `}
      {SHORT[outcome]}
    </span>
  );
}
