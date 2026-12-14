import {ErzaMark} from '@/components/ErzaMark';
import {EVENT, NAME, TAGLINE} from '@/lib/brand';
import {d} from '@/lib/style';

export function Close() {
  return (
    <div className="close">
      <div className="close-mark" data-r style={d(0)}>
        <ErzaMark className="mark-xl" />
      </div>
      <h2 className="display" data-r style={d(1)}>
        {TAGLINE}
      </h2>
      <ul className="recap" data-r style={d(2)}>
        <li>Reads every notification.</li>
        <li>Scores what matters to you.</li>
        <li>Never leaves your phone.</li>
      </ul>
      <p className="close-foot" data-r style={d(3)}>
        <b>{NAME}</b> · {EVENT}
      </p>
    </div>
  );
}
