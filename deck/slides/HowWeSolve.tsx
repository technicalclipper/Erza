import {Eyebrow} from '@/components/Eyebrow';
import {Notif} from '@/components/Notif';
import {NAME} from '@/lib/brand';
import {d} from '@/lib/style';

const STEPS = [
  {n: '1', t: 'Catch', s: 'Android hands every notification to the app the moment it arrives.'},
  {n: '2', t: 'Understand', s: 'On-device AI works out what it’s about: personal, work, money, security or promo.'},
  {n: '3', t: 'Score', s: 'One number from 0 to 10: how much this matters to you, right now.'},
  {n: '4', t: 'Act', s: 'Mute it, deliver it silently, or raise a priority alert.'},
];

export function HowWeSolve() {
  return (
    <div className="stack">
      <div className="head">
        <Eyebrow n="06">How we solve it</Eyebrow>
        <h2 data-r style={d(1)}>
          {NAME} reads every notification <em>and sets how loud it should be.</em>
        </h2>
      </div>

      <ol className="pipeline">
        {STEPS.map((s, i) => (
          <li key={s.t} data-r style={d(2 + i)}>
            <span className="pipe-n">{s.n}</span>
            <b>{s.t}</b>
            <p>{s.s}</p>
          </li>
        ))}
      </ol>

      <div className="outcomes">
        <div className="outcome o-muted" data-r style={d(6)}>
          <Notif app="cartly" title="FLAT 70% OFF" body="Today only. Shop the sale now" outcome="muted" score={1.2} />
          <p>
            <b>Muted.</b> No sound, nothing on screen. Still listed in your inbox.
          </p>
        </div>
        <div className="outcome o-silent" data-r style={d(7)}>
          <Notif app="teamly" title="Standup moved to 10:30" body="Room 4, same link" outcome="silent" score={5.6} />
          <p>
            <b>Delivered silently.</b> There when you look. No buzz.
          </p>
        </div>
        <div className="outcome o-priority" data-r style={d(8)}>
          <Notif app="northstar" title="₹18,400 debited. Not you?" body="Tap to block your card" outcome="priority" score={9.4} />
          <p>
            <b>Priority alert.</b> Rings through Do Not Disturb.
          </p>
        </div>
      </div>
    </div>
  );
}
