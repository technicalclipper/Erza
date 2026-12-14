import {Eyebrow} from '@/components/Eyebrow';
import {Notif} from '@/components/Notif';
import type {AppId, Outcome} from '@/lib/apps';
import {d} from '@/lib/style';

type N = {app: AppId; title: string; outcome: Outcome; score: number};

const CASES: {when: string; mode: string; a: N; b: N}[] = [
  {
    when: 'Exam week',
    mode: 'Studying',
    a: {app: 'chatly', title: 'Study group: anyone have the notes?', outcome: 'silent', score: 4.3},
    b: {app: 'chatly', title: 'Mom: call me when you’re free', outcome: 'priority', score: 8.6},
  },
  {
    when: '2 AM, on call',
    mode: 'Sleeping',
    a: {app: 'teamly', title: '#incident: payments API is down', outcome: 'priority', score: 9.6},
    b: {app: 'munch', title: 'Midnight cravings? We deliver till 3', outcome: 'muted', score: 0.9},
  },
  {
    when: 'Payday',
    mode: 'Working',
    a: {app: 'northstar', title: 'Salary credited: ₹62,000', outcome: 'silent', score: 5.8},
    b: {app: 'northstar', title: '₹18,400 debited. Not you?', outcome: 'priority', score: 9.4},
  },
  {
    when: 'Sale season',
    mode: 'Any time',
    a: {app: 'cartly', title: 'Mega Sale: last 2 hours!', outcome: 'muted', score: 1.1},
    b: {app: 'cartly', title: 'Your order is out for delivery', outcome: 'silent', score: 6.1},
  },
];

export function Uses() {
  return (
    <div className="stack">
      <div className="head">
        <Eyebrow n="08">Uses</Eyebrow>
        <h2 data-r style={d(1)}>
          Same apps. <em>Different decisions.</em>
        </h2>
      </div>

      <div className="grid-4 uses">
        {CASES.map((c, i) => (
          <article key={c.when} className="card use" data-r style={d(2 + i)}>
            <header>
              <h3>{c.when}</h3>
              <span className="mode">{c.mode}</span>
            </header>
            <Notif compact app={c.a.app} title={c.a.title} outcome={c.a.outcome} score={c.a.score} />
            <Notif compact app={c.b.app} title={c.b.title} outcome={c.b.outcome} score={c.b.score} />
          </article>
        ))}
      </div>

      <p className="bottom-line" data-r style={d(6)}>
        It reads the message, not the logo. One bank app can send a salary credit and a fraud alert, and they get
        opposite treatment.
      </p>
    </div>
  );
}
