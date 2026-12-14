/** Small line icons drawn for this deck. */
const PATHS = {
  student: (
    <>
      <path d="M2.5 9 12 4.5 21.5 9 12 13.5z" />
      <path d="M6.5 11v4.5c0 1.4 2.5 3 5.5 3s5.5-1.6 5.5-3V11" />
      <path d="M21.5 9v5" />
    </>
  ),
  work: (
    <>
      <rect x="3" y="7.5" width="18" height="12" rx="2.5" />
      <path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3 13h18" />
    </>
  ),
  home: (
    <>
      <path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z" />
      <path d="M12 17.2s-3-1.8-3-3.7a1.6 1.6 0 0 1 3-.8 1.6 1.6 0 0 1 3 .8c0 1.9-3 3.7-3 3.7z" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3.5 19.5 6v5.5c0 4.6-3.2 8-7.5 9.5-4.3-1.5-7.5-4.9-7.5-9.5V6z" />
      <path d="M9.5 9h5M9.5 11.5h5M12.2 9c1.6 0 2.3.9 2.3 2.4 0 1.4-1 2.3-2.5 2.3h-1.5l4 3.3" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  x: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  lock: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2.5" />
      <path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" />
    </>
  ),
  offline: (
    <>
      <path d="M12 3c1 3-1 5.5-1 9s2 6 1 9M3.5 12h17" />
      <circle cx="12" cy="12" r="8.5" />
      <path d="M4 4l16 16" />
    </>
  ),
  bolt: <path d="M13 2.5 5 13.5h6l-1 8 8-11h-6z" />,
  rupee: (
    <>
      <path d="M7 5h10M7 9h10M8.5 5c4.5 0 6 1.4 6 4s-2 4-6 4H7l7.5 6.5" />
    </>
  ),
  chip: (
    <>
      <rect x="6" y="6" width="12" height="12" rx="2" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="1" />
      <path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5" />
    </>
  ),
  cloud: <path d="M7 18.5h10.5a4 4 0 0 0 .6-7.95A6 6 0 0 0 6.6 9.6 4.5 4.5 0 0 0 7 18.5z" />,
  people: (
    <>
      <circle cx="9" cy="8.5" r="3.2" />
      <path d="M3 19.5c.6-3.4 3-5.3 6-5.3s5.4 1.9 6 5.3" />
      <circle cx="17" cy="9.5" r="2.4" />
      <path d="M16.5 14.3c2.5.1 4 1.8 4.5 4.6" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  rules: (
    <>
      <path d="M4 6.5h9M4 12h6M4 17.5h9" />
      <circle cx="16.5" cy="6.5" r="2.2" />
      <circle cx="13.5" cy="12" r="2.2" />
      <circle cx="16.5" cy="17.5" r="2.2" />
      <path d="M18.7 6.5H20M15.7 12H20M18.7 17.5H20" />
    </>
  ),
} as const;

export type IconName = keyof typeof PATHS;

export function Icon({name, className = ''}: {name: IconName; className?: string}) {
  return (
    <svg
      className={`icon ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.7}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {PATHS[name]}
    </svg>
  );
}
