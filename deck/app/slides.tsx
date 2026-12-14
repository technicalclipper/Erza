import type {ReactNode} from 'react';
import {Briefcase, GraduationCap, House, Landmark} from 'lucide-react';
import {AppIcon} from '@/components/AppIcon';
import {ErzaMark} from '@/components/ErzaMark';
import {Notif, Verdict} from '@/components/Notif';
import {APPS, type AppId, type Outcome} from '@/lib/apps';
import {EVENT, NAME} from '@/lib/brand';
import {BoostStack, BuzzArcs, CountUp, d, DayTicks, Flood, FlowTrack, OffCloud, Ripple, ScoreBar, StepGlyph} from './motion';

export type SlideDef = {id: string; cls: string; render: () => ReactNode};

const TOTAL = 10;
const pad = (n: number) => String(n).padStart(2, '0');

const Top = ({n}: {n: number}) => (
  <div className="topbar mono">
    <span>{NAME} · On-device notification AI</span>
    <span>
      {pad(n)} / {pad(TOTAL)}
    </span>
  </div>
);

const WHO = [
  {icon: GraduationCap, who: 'Students', what: 'Thirty group chats in exam week. Mute them all and the call from home goes too.'},
  {icon: Briefcase, who: 'Professionals', what: 'The client escalation lands under twelve promos and a food deal.'},
  {icon: House, who: 'Families', what: '“Call me, it’s urgent” looks exactly like any other chat.'},
  {icon: Landmark, who: 'Bank and UPI users', what: 'A fraud alert sits between sale ads, while the money can still be stopped.'},
];

const STATS = [
  {to: 237, from: 0, suffix: '', text: 'notifications a day on a typical teen’s phone. About one every four waking minutes.', src: 'Common Sense Media, 2023'},
  {to: 95, from: 0, suffix: '%', text: 'of Indian WhatsApp users surveyed get spam or promo messages every day.', src: 'LocalCircles, Feb 2023'},
  {to: 24, from: 0, suffix: 'B', text: 'UPI payments in September 2026. Every one of them pings a phone.', src: 'NPCI monthly data'},
  {to: 0, from: 60, suffix: '', text: 'taps needed. Just getting an alert hurts focus about as much as using the phone.', src: 'Stothart et al., 2015'},
];

const STEPS = [
  {kind: 'catch', n: '01 · Catch', t: 'Listener', s: 'Android hands over every notification as it arrives.'},
  {kind: 'read', n: '02 · Understand', t: 'Text model', s: 'Personal, work, money, security or promo.'},
  {kind: 'score', n: '03 · Score', t: '0 to 10', s: 'How much this matters to you, right now.'},
  {kind: 'act', n: '04 · Act', t: 'Mute, silent or priority', s: 'Priority rings through Do Not Disturb.'},
] as const;

const PAST = [
  {t: '₹2,100 debited', how: 'Opened'},
  {t: '₹950 debited', how: 'Opened'},
  {t: 'Card used abroad?', how: 'Replied'},
];

const USES: {when: string; app: AppId; title: string; outcome: Outcome; score: number}[] = [
  {when: 'Payday', app: 'northstar', title: 'Salary credited: ₹62,000', outcome: 'silent', score: 5.8},
  {when: 'Payday', app: 'northstar', title: '₹18,400 debited. Not you?', outcome: 'priority', score: 9.4},
  {when: 'Exam week', app: 'chatly', title: 'Study group: anyone have the notes?', outcome: 'silent', score: 4.3},
  {when: 'Exam week', app: 'chatly', title: 'Mom: call me when you’re free', outcome: 'priority', score: 8.6},
  {when: '2 AM, on call', app: 'munch', title: 'Midnight cravings? We deliver till 3', outcome: 'muted', score: 0.9},
  {when: '2 AM, on call', app: 'teamly', title: '#incident: payments API is down', outcome: 'priority', score: 9.6},
  {when: 'Sale season', app: 'cartly', title: 'Mega Sale: last 2 hours!', outcome: 'muted', score: 1.1},
  {when: 'Sale season', app: 'cartly', title: 'Your order is out for delivery', outcome: 'silent', score: 6.1},
];

export const slides: SlideDef[] = [
  /* 1 — cover */
  {
    id: 'cover',
    cls: 'cover',
    render: () => (
      <>
        <Ripple size={980} style={{right: -40, top: 60}} />
        <div className="topbar mono rv" style={{color: 'rgba(255,255,255,0.85)'}}>
          <span>{EVENT}</span>
          <span>Pitch</span>
        </div>
        <div className="cover-copy" style={{position: 'absolute', left: 110, bottom: 120, right: 110}}>
          <div className="rv" style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 36, ...d(1)}}>
            <ErzaMark size={64} />
            <span className="mono" style={{fontSize: 24}}>
              {NAME} · On-device notification AI
            </span>
          </div>
          <h1 className="h-xl" style={{maxWidth: 1400}}>
            <span className="rv" style={{display: 'inline-block', ...d(2)}}>
              Never miss
            </span>
            <br />
            <em className="rv" style={{display: 'inline-block', ...d(4)}}>
              what matters.
            </em>
          </h1>
        </div>
      </>
    ),
  },

  /* 2 — the problem */
  {
    id: 'problem',
    cls: 'glow-r',
    render: () => (
      <>
        <Top n={2} />
        <div className="row center" style={{flex: 1, gap: 90}}>
          <div className="col" style={{flex: 1.2}}>
            <p className="mono eyebrow rv">The problem</p>
            <h2 className="h-lg rv" style={d(1)}>
              One buzz for <em>everything</em>.
            </h2>
            <p className="lead rv" style={{marginTop: 36, maxWidth: 900, ...d(2)}}>
              Android sorts notifications by app, never by what they say. A fraud alert arrives exactly like a flash
              sale: same sound, same size, same spot.
            </p>
          </div>
          <div className="col" style={{flex: 0.8, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
            <div className="phone-wrap">
              <BuzzArcs />
              <div className="phone" style={{width: 520}}>
                <div className="phone-clock">10:24</div>
                <Notif app="cartly" title="Mega Sale ends soon" body="Last 2 hours. Don't miss out" />
                <Notif app="loop" title="Rahul mentioned you" time="1m" />
                <Notif hot app="northstar" title="₹18,400 debited. Not you?" body="Tap to block your card" time="2m" />
                <Notif app="munch" title="Free delivery for 1 hour" time="3m" />
                <Notif hot app="teamly" title="#incident: payments API is down" body="Priya: need you on the call" time="4m" />
                <Notif app="newsly" title="5 stories you missed" time="6m" />
              </div>
            </div>
            <p className="mono rv" style={{color: 'var(--muted)', fontSize: 19, ...d(22)}}>
              Two of these six matter
            </p>
          </div>
        </div>
      </>
    ),
  },

  /* 3 — who it costs */
  {
    id: 'who',
    cls: 'glow-l',
    render: () => (
      <>
        <Top n={3} />
        <p className="mono eyebrow rv" style={{marginTop: 10}}>
          Who it costs
        </p>
        <h2 className="h-md rv" style={{maxWidth: 1500, ...d(1)}}>
          Everyone gets the flood.
          <br />
          Some can&rsquo;t afford <em>to miss one</em>.
        </h2>
        <div className="grow" />
        <Flood />
        <div className="grow" />
        <div className="g4" style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24}}>
          {WHO.map(({icon: I, who, what}, i) => (
            <div key={who} className="card rv" style={d(3 + i)}>
              <div className="icon">
                <I size={32} />
              </div>
              <h3 style={{fontSize: 34}}>{who}</h3>
              <p style={{fontSize: 23}}>{what}</p>
            </div>
          ))}
        </div>
      </>
    ),
  },

  /* 4 — the numbers */
  {
    id: 'numbers',
    cls: 'glow-b',
    render: () => (
      <>
        <Top n={4} />
        <p className="mono eyebrow rv" style={{marginTop: 10}}>
          How often
        </p>
        <h2 className="h-md rv" style={d(1)}>
          Not a rare problem. <em>An every-few-minutes one.</em>
        </h2>
        <div className="grow" />
        <DayTicks />
        <div className="grow" />
        <div className="g4" style={{display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 48}}>
          {STATS.map((s, i) => (
            <div key={s.src} className="stat rv" style={d(2 + i)}>
              <div className="display">
                <CountUp to={s.to} from={s.from} suffix={s.suffix} />
              </div>
              <p>{s.text}</p>
              <p className="mono">{s.src}</p>
            </div>
          ))}
        </div>
      </>
    ),
  },

  /* 5 — how it works */
  {
    id: 'how',
    cls: 'glow-r',
    render: () => (
      <>
        <Top n={5} />
        <p className="mono eyebrow rv" style={{marginTop: 10}}>
          How it works
        </p>
        <h2 className="h-md rv" style={d(1)}>
          Read the message. <em>Set the volume.</em>
        </h2>
        <div className="grow" />
        <div className="rv" style={d(2)}>
          <FlowTrack />
        </div>
        <div className="pipe">
          {STEPS.map((s, i) => (
            <div key={s.kind} className={`pstep rv${s.kind === 'act' ? ' hot' : ''}`} style={{minHeight: 280, ...d(2 + i)}}>
              <span className="mono" style={{marginBottom: 0}}>
                {s.n}
              </span>
              <StepGlyph kind={s.kind} />
              <b>{s.t}</b>
              <span className="sub">{s.s}</span>
            </div>
          ))}
        </div>
        <div className="grow" />
        <div className="row">
          <div className="col rv" style={d(7)}>
            <Notif app="cartly" title="FLAT 70% OFF" body="Today only" outcome="muted" score={1.2} />
            <p className="muted" style={{fontSize: 22, marginTop: 14}}>
              No sound, nothing on screen. Still listed in the inbox.
            </p>
          </div>
          <div className="col rv" style={d(8)}>
            <Notif app="teamly" title="Standup moved to 10:30" body="Room 4, same link" outcome="silent" score={5.6} />
            <p className="muted" style={{fontSize: 22, marginTop: 14}}>
              There when you look. No buzz.
            </p>
          </div>
          <div className="col rv" style={d(9)}>
            <Notif app="northstar" title="₹18,400 debited. Not you?" body="Tap to block your card" outcome="priority" score={9.4} />
            <p className="muted" style={{fontSize: 22, marginTop: 14}}>
              Rings, even on Do Not Disturb.
            </p>
          </div>
        </div>
      </>
    ),
  },

  /* 6 — under the hood */
  {
    id: 'model',
    cls: 'glow-b',
    render: () => (
      <>
        <Top n={6} />
        <p className="mono eyebrow rv" style={{marginTop: 10}}>
          Under the hood
        </p>
        <h2 className="h-md rv" style={d(1)}>
          Learns from what you <em>actually open</em>.
        </h2>
        <div className="grow" />
        <div className="rv" style={d(2)}>
          <FlowTrack />
        </div>
        <div className="mstations">
          <div className="pstep rv" style={d(2)}>
            <span className="mono">01 · Read</span>
            <div className="ms-body">
              <Notif app="northstar" title="₹18,400 debited. Not you?" />
              <div className="chips">
                <span className="on" style={d(4)}>Finance</span>
                <span className="on" style={d(5)}>Urgent</span>
              </div>
            </div>
            <span className="sub">An embedding model tags what it&rsquo;s about.</span>
          </div>
          <div className="pstep rv" style={d(3)}>
            <span className="mono">02 · Remember</span>
            <div className="ms-body">
              <ul className="ms-past">
                {PAST.map((p, i) => (
                  <li key={p.t} className="rv" style={d(5 + i)}>
                    <span>{p.t}</span>
                    <b>{p.how}</b>
                  </li>
                ))}
              </ul>
            </div>
            <span className="sub">Finds alerts like it. You opened every one.</span>
          </div>
          <div className="pstep rv" style={d(4)}>
            <span className="mono">03 · Score</span>
            <div className="ms-body">
              <BoostStack
                score={9.4}
                trees={[
                  {label: 'Tag: finance, urgent', share: 3.6},
                  {label: 'You opened ones like it', share: 3.4},
                  {label: 'Big debit, new payee', share: 2.4},
                ]}
              />
            </div>
            <span className="sub">Gradient boosting: small trees, each adds its share.</span>
          </div>
          <div className="pstep hot rv" style={d(5)}>
            <span className="mono">04 · Act</span>
            <div className="ms-body ms-act">
              <span className="ms-dnd">Do Not Disturb · on</span>
              <b>Priority alert</b>
            </div>
            <span className="sub">Rings anyway, as a heads-up.</span>
          </div>
        </div>
        <div className="grow" />
        <p className="mono rv" style={{color: 'var(--muted)', fontSize: 18, ...d(8)}}>
          All on the phone · needs Notification access and Accessibility permission
        </p>
      </>
    ),
  },

  /* 7 — control */
  {
    id: 'control',
    cls: 'glow-l',
    render: () => (
      <>
        <Top n={7} />
        <div className="row center" style={{flex: 1, gap: 70}}>
          <div className="col" style={{flex: 0.9}}>
            <p className="mono eyebrow rv">You stay in control</p>
            <h2 className="h-md rv" style={d(1)}>
              You say what matters. <em>{NAME} sorts.</em>
            </h2>
            <ol className="steps" style={{marginTop: 40}}>
              <li className="rv" style={d(2)}>
                <div>
                  Priority people always ring through
                  <small>Mom, Ananya, your manager. Even on Do Not Disturb.</small>
                </div>
              </li>
              <li className="rv" style={d(3)}>
                <div>
                  What you are doing changes the score
                  <small>Studying: group chats wait, home gets through.</small>
                </div>
              </li>
              <li className="rv" style={d(4)}>
                <div>
                  Hard rules sit on top of the AI
                  <small>By app, keyword or schedule. Rules always win.</small>
                </div>
              </li>
            </ol>
          </div>
          <div className="col" style={{flex: 1.1, display: 'flex', flexDirection: 'column', gap: 22}}>
            <div className="card rv" style={d(2)}>
              <p className="mono" style={{color: 'var(--coral)', fontSize: 18}}>
                Priority people
              </p>
              <div className="chips">
                <span className="on" style={d(3)}>Mom</span>
                <span className="on" style={d(4)}>Ananya</span>
                <span className="on" style={d(5)}>Priya, manager</span>
              </div>
            </div>
            <div className="card rv" style={d(4)}>
              <p className="mono" style={{color: 'var(--coral)', fontSize: 18}}>
                Right now
              </p>
              <div className="chips">
                <span style={d(5)}>Working</span>
                <span className="on live" style={d(6)}>Studying</span>
                <span style={d(7)}>Sleeping</span>
              </div>
            </div>
            <div className="card rv" style={d(6)}>
              <p className="mono" style={{color: 'var(--coral)', fontSize: 18, marginBottom: 6}}>
                Rules
              </p>
              <ul className="check">
                <li className="rv" style={d(7)}>
                  <span className="mono">App</span>
                  <span>Mute Cartly promos</span>
                </li>
                <li className="rv" style={d(8)}>
                  <span className="mono">Keyword</span>
                  <span>&ldquo;limited offer&rdquo; → mute</span>
                </li>
                <li className="rv" style={d(9)}>
                  <span className="mono">Schedule</span>
                  <span>Quiet hours, 11 PM to 7 AM</span>
                </li>
              </ul>
            </div>
            <p className="muted rv" style={{fontSize: 22, ...d(10)}}>
              When rules clash, the louder one wins: Priority over Silent over Mute.
            </p>
          </div>
        </div>
      </>
    ),
  },

  /* 8 — same app, different call */
  {
    id: 'uses',
    cls: 'glow-r',
    render: () => (
      <>
        <Top n={8} />
        <p className="mono eyebrow rv" style={{marginTop: 10}}>
          Same app, different call
        </p>
        <h2 className="h-md rv" style={{marginBottom: 30, ...d(1)}}>
          It reads the message, <em>not the logo</em>.
        </h2>
        <table>
          <tbody>
            {USES.map((u, i) => (
              <tr key={u.title} className="rv" style={d(2 + i)}>
                <td className="mono" style={{fontSize: 18, color: 'var(--muted)', width: 240}}>
                  {u.when}
                </td>
                <td style={{width: 300}}>
                  <span style={{display: 'inline-flex', alignItems: 'center', gap: 12}}>
                    <AppIcon app={u.app} />
                    {APPS[u.app].name}
                  </span>
                </td>
                <td>{u.title}</td>
                <td className="num" style={{whiteSpace: 'nowrap'}}>
                  <ScoreBar score={u.score} tone={u.outcome} delay={2 + i} />
                  <Verdict outcome={u.outcome} score={u.score} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </>
    ),
  },

  /* 9 — on-device */
  {
    id: 'privacy',
    cls: 'glow-l',
    render: () => (
      <>
        <Top n={9} />
        <div className="row center" style={{flex: 1, gap: 70}}>
          <div className="col" style={{flex: 1}}>
            <p className="mono eyebrow rv">On-device AI</p>
            <h2 className="h-md rv" style={d(1)}>
              Runs on your phone.
              <br />
              <em>Stays on your phone.</em>
            </h2>
            <p className="lead rv" style={{marginTop: 36, ...d(2)}}>
              Notifications carry OTPs, bank balances and private chats. That is why this can&rsquo;t run in the
              cloud.
            </p>
            <div className="rv" style={{marginTop: 40, ...d(3)}}>
              <OffCloud />
            </div>
          </div>
          <div className="col" style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 22}}>
            <div className="card rv" style={{padding: '26px 34px', ...d(3)}}>
              <ul className="check">
                <li className="rv" style={d(4)}>
                  <span className="mono">Network</span>
                  <span>No notification text leaves the phone</span>
                </li>
                <li className="rv" style={d(5)}>
                  <span className="mono">Offline</span>
                  <span>Works in airplane mode, no round trip</span>
                </li>
                <li className="rv" style={d(6)}>
                  <span className="mono">Cost</span>
                  <span>No per-message cloud bill, so it checks all</span>
                </li>
                <li className="rv" style={d(7)}>
                  <span className="mono">Storage</span>
                  <span>Encrypted history. Muted text is never saved</span>
                </li>
              </ul>
            </div>
            <div className="card solid rv" style={{padding: '26px 34px', ...d(8)}}>
              <p className="mono" style={{marginBottom: 12, fontSize: 18}}>
                Guardrails
              </p>
              <p style={{fontSize: 28, lineHeight: 1.35}}>
                Unsure? It delivers. Every decision is listed in the inbox. Your rules beat the AI, every time.
              </p>
            </div>
            <p className="mono rv" style={{color: 'var(--muted)', fontSize: 17, ...d(9)}}>
              Notification listener · small ONNX models · encrypted local database
            </p>
          </div>
        </div>
      </>
    ),
  },

  /* 10 — close */
  {
    id: 'close',
    cls: 'cover',
    render: () => (
      <>
        <Ripple size={980} style={{right: -40, top: 60}} />
        <div className="topbar mono rv" style={{color: 'rgba(255,255,255,0.85)'}}>
          <span>{EVENT}</span>
          <span>
            {pad(TOTAL)} / {pad(TOTAL)}
          </span>
        </div>
        <div className="cover-copy" style={{position: 'absolute', left: 110, bottom: 120, right: 110}}>
          <div className="rv" style={{display: 'flex', alignItems: 'center', gap: 18, marginBottom: 36, ...d(1)}}>
            <ErzaMark size={64} />
            <span className="mono" style={{fontSize: 24}}>
              {NAME}
            </span>
          </div>
          <h1 className="h-lg" style={{maxWidth: 1500}}>
            <span className="rv" style={{display: 'inline-block', ...d(2)}}>
              Reads every notification.
            </span>
            <br />
            <span className="rv" style={{display: 'inline-block', ...d(4)}}>
              Scores what matters to you.
            </span>
            <br />
            <em className="rv" style={{display: 'inline-block', ...d(6)}}>
              Never leaves your phone.
            </em>
          </h1>
        </div>
      </>
    ),
  },
];
