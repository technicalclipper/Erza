import {ErzaMark} from '@/components/ErzaMark';
import {Notif} from '@/components/Notif';
import {EVENT, NAME, TAGLINE} from '@/lib/brand';
import {d} from '@/lib/style';

export function Cover() {
  return (
    <div className="cover">
      <div className="cover-copy">
        <div className="eyebrow" data-r style={d(0)}>
          {EVENT}
        </div>
        <div className="brand" data-r style={d(1)}>
          <ErzaMark className="mark-lg" />
          <span>{NAME}</span>
        </div>
        <h1 className="display" data-r style={d(2)}>
          {TAGLINE}
        </h1>
        <p className="lead" data-r style={d(3)}>
          On-device AI that reads every notification and decides how loud it should be.
        </p>
        <p className="hint" data-r style={d(5)}>
          <span className="hint-present">
            Press <kbd>→</kbd> or scroll
          </span>
          <span className="hint-scroll">Scroll to read ↓</span>
        </p>
      </div>

      <div className="cover-stack" aria-hidden>
        <div className="cover-glow" />
        <Notif className="cs" style={d(2)} app="northstar" title="₹18,400 debited. Not you?" body="Tap to block your card" outcome="priority" score={9.4} />
        <Notif className="cs" style={d(3)} app="teamly" title="Standup moved to 10:30" body="Room 4, same link" outcome="silent" score={5.6} />
        <Notif className="cs" style={d(4)} app="cartly" title="FLAT 70% OFF" body="Today only. Shop the sale now" outcome="muted" score={1.2} />
        <Notif className="cs" style={d(5)} app="loop" title="12 people liked your post" body="See who reacted to your photo" outcome="muted" score={2.0} />
      </div>
    </div>
  );
}
