import {d} from '@/lib/style';

/** Section label at the top of a slide, e.g. "01  The problem". */
export function Eyebrow({n, children}: {n: string; children: React.ReactNode}) {
  return (
    <div className="eyebrow" data-r style={d(0)}>
      <span className="eyebrow-n">{n}</span>
      {children}
    </div>
  );
}
