import {Eyebrow} from '@/components/Eyebrow';
import {Icon, type IconName} from '@/components/Icon';
import {d} from '@/lib/style';

const POINTS: {icon: IconName; t: string}[] = [
  {icon: 'lock', t: 'No notification text leaves the phone.'},
  {icon: 'offline', t: 'Works offline, even in airplane mode.'},
  {icon: 'bolt', t: 'Instant. No round trip to a server.'},
  {icon: 'rupee', t: 'No cloud bill per message, so it can check every single one.'},
  {icon: 'shield', t: 'Encrypted history. Text of muted messages is never saved.'},
];

export function Privacy() {
  return (
    <div className="split split-rev">
      <div className="visual">
        <div className="device" data-r style={d(1)}>
          <div className="device-label">
            <Icon name="chip" /> On this phone
          </div>
          <ol className="chain">
            <li data-r style={d(2)}>Notification arrives</li>
            <li data-r style={d(3)}>Text model reads it</li>
            <li data-r style={d(4)}>Scorer rates it 0–10</li>
            <li data-r style={d(5)} className="chain-end">
              Mute · Silent · Priority
            </li>
          </ol>
        </div>
        <div className="no-cloud" data-r style={d(5)} aria-label="No server is contacted">
          <span className="wire" />
          <span className="cloud">
            <Icon name="cloud" />
            <Icon name="x" className="cloud-x" />
          </span>
          <span className="no-cloud-label">No server</span>
        </div>
      </div>

      <div className="copy">
        <Eyebrow n="09">On-device AI &amp; privacy</Eyebrow>
        <h2 data-r style={d(1)}>
          Runs on your phone. <em>Stays on your phone.</em>
        </h2>
        <ul className="icon-points">
          {POINTS.map((p, i) => (
            <li key={p.t} data-r style={d(2 + i)}>
              <Icon name={p.icon} />
              {p.t}
            </li>
          ))}
        </ul>
        <p className="callout" data-r style={d(7)}>
          Notifications carry OTPs, bank balances and private chats. That&rsquo;s exactly why this can&rsquo;t run in
          the cloud.
        </p>
        <p className="tech" data-r style={d(8)}>
          Android notification listener · small ONNX models · encrypted local database
        </p>
      </div>
    </div>
  );
}
