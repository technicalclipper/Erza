/** Logo mark: a coral squircle holding an "E" of three rows of dots and pills joined by liquid necks. */
export function ErzaMark({size = 64}: {size?: number}) {
  return (
    <svg className="erza-mark" width={size} height={size} viewBox="0 0 600 600" aria-hidden>
      <rect width="600" height="600" rx="170" fill="#ff6a55" />
      <g transform="translate(60 60) scale(0.8)" fill="#1a0b07">
        <g className="row">
          <circle cx="155" cy="155" r="66" />
          <rect x="238" y="89" width="272" height="132" rx="66" />
        </g>
        <g className="row">
          <circle cx="155" cy="300" r="66" />
          <circle cx="300" cy="300" r="66" />
          <path d="M238 155.3Q228.1 226.1 157 234L221 299.7Q230.9 228.9 302 221Z" />
        </g>
        <g className="row">
          <circle cx="155" cy="445" r="66" />
          <rect x="234" y="379" width="276" height="132" rx="66" />
          <path d="M234 301.2Q226.1 371.1 156.2 379L221 443.8Q228.9 373.9 298.8 366Z" />
        </g>
      </g>
    </svg>
  );
}
