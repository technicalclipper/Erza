import {Eyebrow} from '@/components/Eyebrow';
import {Icon, type IconName} from '@/components/Icon';
import {d} from '@/lib/style';

const PEOPLE: {icon: IconName; who: string; what: string; loses: string}[] = [
  {
    icon: 'student',
    who: 'Students',
    what: 'Exam prep against 30 group chats. Muting them all means missing the one from home.',
    loses: 'Hours of focus, every day',
  },
  {
    icon: 'work',
    who: 'Professionals',
    what: 'The client escalation lands under twelve promos and a food deal.',
    loses: 'Deadlines, deals, on-call alerts',
  },
  {
    icon: 'home',
    who: 'Families',
    what: '“Call me, it’s urgent” from home looks exactly like any other chat.',
    loses: 'The moment someone needed them',
  },
  {
    icon: 'shield',
    who: 'Bank & UPI users',
    what: 'Fraud alerts and OTPs sit between sale ads, where seconds matter.',
    loses: 'Money, when it can still be stopped',
  },
];

export function WhoSuffers() {
  return (
    <div className="stack">
      <div className="head">
        <Eyebrow n="02">Who suffers</Eyebrow>
        <h2 data-r style={d(1)}>
          Everyone gets the flood. <em>Some can&rsquo;t afford to miss one.</em>
        </h2>
      </div>
      <div className="grid-4">
        {PEOPLE.map((p, i) => (
          <article key={p.who} className="card person" data-r style={d(2 + i)}>
            <Icon name={p.icon} className="person-icon" />
            <h3>{p.who}</h3>
            <p>{p.what}</p>
            <div className="loses">
              <span>They lose</span>
              {p.loses}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
