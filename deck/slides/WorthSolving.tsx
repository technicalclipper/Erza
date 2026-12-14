import {Eyebrow} from '@/components/Eyebrow';
import {d} from '@/lib/style';

const STATS = [
  {
    big: '237',
    text: 'notifications a day on a typical teen’s phone. One every four waking minutes.',
    src: 'Common Sense Media, 2023 (median)',
  },
  {
    big: '95%',
    text: 'of Indian WhatsApp users surveyed get spam or promo messages every day.',
    src: 'LocalCircles, Feb 2023',
  },
  {
    big: '24B',
    text: 'UPI payments in September 2026. About 800 million a day, and every one pings a phone.',
    src: 'NPCI monthly data',
  },
  {
    big: '0 taps',
    text: 'Just receiving a notification hurts focus about as much as using the phone.',
    src: 'Stothart et al., J. Exp. Psych., 2015',
  },
];

export function WorthSolving() {
  return (
    <div className="stack">
      <div className="head">
        <Eyebrow n="04">Is it worth solving?</Eyebrow>
        <h2 data-r style={d(1)}>
          Not a rare problem. <em>An every-few-minutes problem.</em>
        </h2>
      </div>

      <div className="grid-4 stats">
        {STATS.map((s, i) => (
          <article key={s.big} className="stat" data-r style={d(2 + i)}>
            <div className="stat-big">{s.big}</div>
            <p>{s.text}</p>
            <cite>{s.src}</cite>
          </article>
        ))}
      </div>

      <p className="bottom-line" data-r style={d(6)}>
        Daily, everywhere, and every miss has a real cost: a deadline, a call from home, money.
      </p>
    </div>
  );
}
