import {Eyebrow} from '@/components/Eyebrow';
import {Icon} from '@/components/Icon';
import {NAME} from '@/lib/brand';
import {d} from '@/lib/style';

export function Control() {
  return (
    <div className="stack">
      <div className="head">
        <Eyebrow n="07">You stay in control</Eyebrow>
        <h2 data-r style={d(1)}>
          You say what matters. <em>{NAME} does the sorting.</em>
        </h2>
      </div>

      <div className="grid-3">
        <article className="card panel" data-r style={d(2)}>
          <div className="panel-top">
            <Icon name="people" className="panel-icon" />
            <h3>Priorities</h3>
          </div>
          <p>People who always get through.</p>
          <div className="people">
            <span className="person-chip">
              <i style={{background: '#F5A524'}}>M</i>Mom
            </span>
            <span className="person-chip">
              <i style={{background: '#FF7A8A'}}>A</i>Ananya
            </span>
            <span className="person-chip">
              <i style={{background: '#14A89A'}}>P</i>Priya, manager
            </span>
          </div>
          <p className="panel-note">They ring through, even on Do Not Disturb.</p>
        </article>

        <article className="card panel" data-r style={d(3)}>
          <div className="panel-top">
            <Icon name="clock" className="panel-icon" />
            <h3>Context</h3>
          </div>
          <p>What you&rsquo;re doing changes what matters.</p>
          <div className="segmented" role="presentation">
            <span>Working</span>
            <span className="on">Studying</span>
            <span>Sleeping</span>
          </div>
          <p className="panel-note">Studying: group chats wait, home gets through.</p>
        </article>

        <article className="card panel" data-r style={d(4)}>
          <div className="panel-top">
            <Icon name="rules" className="panel-icon" />
            <h3>Rules</h3>
          </div>
          <p>Hard rules on top of the AI.</p>
          <ul className="rules">
            <li>
              Mute Cartly promos <span>App</span>
            </li>
            <li>
              &ldquo;limited offer&rdquo; → Mute <span>Keyword</span>
            </li>
            <li>
              Quiet hours 11 PM – 7 AM <span>Schedule</span>
            </li>
          </ul>
          <p className="panel-note">Rules always beat the AI.</p>
        </article>
      </div>

      <p className="bottom-line" data-r style={d(5)}>
        When two rules disagree, the louder one wins: <b className="t-priority">Priority</b> &gt;{' '}
        <b className="t-silent">Silent</b> &gt; <b className="t-muted">Mute</b>. An important message is never lost to a
        broad rule.
      </p>
    </div>
  );
}
