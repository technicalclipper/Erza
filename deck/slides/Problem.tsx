import {Eyebrow} from '@/components/Eyebrow';
import {Notif} from '@/components/Notif';
import {d} from '@/lib/style';

export function Problem() {
  return (
    <div className="split">
      <div className="copy">
        <Eyebrow n="01">The problem</Eyebrow>
        <h2 data-r style={d(1)}>
          Your phone can&rsquo;t tell a fraud alert from a sale.
        </h2>
        <ul className="points">
          <li data-r style={d(2)}>Every app decides for itself when to buzz you.</li>
          <li data-r style={d(3)}>Android sorts by app, never by what the message says.</li>
          <li data-r style={d(4)}>So the urgent one arrives exactly like the useless ones.</li>
        </ul>
      </div>

      <div className="visual">
        <div className="lock" data-r style={d(2)}>
          <div className="lock-clock">
            10:24<span>Tuesday</span>
          </div>
          <Notif buzz app="cartly" title="Mega Sale ends soon" body="Last 2 hours. Don't miss out" time="now" />
          <Notif buzz app="loop" title="Rahul mentioned you" body="“haha look at this”" time="1m" />
          <Notif buzz className="key" app="northstar" title="₹18,400 debited. Not you?" body="Tap to block your card" time="2m" />
          <Notif buzz app="munch" title="Free delivery for 1 hour" body="Order before the timer runs out" time="3m" />
          <Notif buzz className="key" app="teamly" title="#incident: payments API is down" body="Priya: need you on the call now" time="4m" />
          <Notif buzz app="newsly" title="5 stories you missed" body="Catch up on today's headlines" time="6m" />
        </div>
        <p className="caption" data-r style={d(5)}>
          Two of these six matter. Same sound, same size, same spot.
        </p>
      </div>
    </div>
  );
}
