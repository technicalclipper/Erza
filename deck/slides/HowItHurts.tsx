import {Eyebrow} from '@/components/Eyebrow';
import {d} from '@/lib/style';

export function HowItHurts() {
  return (
    <div className="stack">
      <div className="head">
        <Eyebrow n="03">How it hurts</Eyebrow>
        <h2 data-r style={d(1)}>
          Four ways the flood costs you.
        </h2>
      </div>

      <div className="grid-2x2">
        <article className="card hurt" data-r style={d(2)}>
          <div className="mini mini-buried" aria-hidden>
            <i />
            <i />
            <i />
            <i />
            <i className="hot" />
          </div>
          <div>
            <h3>Buried</h3>
            <p>The one that matters sinks under the noise.</p>
          </div>
        </article>

        <article className="card hurt" data-r style={d(3)}>
          <div className="mini mini-focus" aria-hidden>
            <svg viewBox="0 0 120 40" preserveAspectRatio="none">
              <path d="M2 20h22M34 20h20M66 20h18M96 20h22" />
              <path className="zz" d="M24 20l3-9 4 18 3-9M54 20l3-9 4 18 3-9M84 20l3-9 4 18 3-9" />
            </svg>
          </div>
          <div>
            <h3>Broken focus</h3>
            <p>
              Each buzz pulls you out, even the ones you ignore.<cite>Stothart et al., 2015</cite>
            </p>
          </div>
        </article>

        <article className="card hurt" data-r style={d(4)}>
          <div className="mini mini-toggle" aria-hidden>
            <span className="sw" />
            <span className="sw-label">Mute app</span>
          </div>
          <div>
            <h3>All or nothing</h3>
            <p>Mute a noisy app for peace, and lose its important messages too.</p>
          </div>
        </article>

        <article className="card hurt" data-r style={d(5)}>
          <div className="mini mini-fake" aria-hidden>
            <span>LAST 2 HOURS!!</span>
          </div>
          <div>
            <h3>Fake urgency</h3>
            <p>Promos are written to sound urgent. Keyword filters can&rsquo;t tell the difference.</p>
          </div>
        </article>
      </div>
    </div>
  );
}
