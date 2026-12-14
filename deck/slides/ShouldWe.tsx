import {Eyebrow} from '@/components/Eyebrow';
import {Icon} from '@/components/Icon';
import {NAME} from '@/lib/brand';
import {d} from '@/lib/style';

const WHY = [
  'Your attention is yours. Many apps earn more when they interrupt you.',
  'Do Not Disturb is a blunt switch. It blocks the emergency too.',
  'No one should have to read 237 alerts to find the one that matters.',
];

const GUARDRAILS = [
  {t: 'Stays on the phone.', s: 'No notification text goes to any server.'},
  {t: 'Nothing vanishes quietly.', s: 'Every decision is listed in your inbox.'},
  {t: 'Your rules beat the AI.', s: 'Every time.'},
  {t: 'Unsure? It delivers.', s: 'It never mutes when it isn’t sure.'},
];

export function ShouldWe() {
  return (
    <div className="stack">
      <div className="head">
        <Eyebrow n="05">Should it be solved?</Eyebrow>
        <h2 data-r style={d(1)}>
          Yes. <em>But only if it&rsquo;s done right.</em>
        </h2>
      </div>

      <div className="two-col">
        <div className="col" data-r style={d(2)}>
          <h4>Why it should be</h4>
          <ul className="points tight">
            {WHY.map((w) => (
              <li key={w}>{w}</li>
            ))}
          </ul>
        </div>
        <div className="col col-guard" data-r style={d(3)}>
          <h4>{NAME}&rsquo;s guardrails</h4>
          <ul className="guards">
            {GUARDRAILS.map((g, i) => (
              <li key={g.t} data-r style={d(4 + i)}>
                <Icon name="check" className="guard-icon" />
                <div>
                  <b>{g.t}</b> {g.s}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
