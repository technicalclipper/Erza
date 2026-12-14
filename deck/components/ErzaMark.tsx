/** Logo mark: a coral squircle with three sorted bars. */
export function ErzaMark({size = 64}: {size?: number}) {
  return (
    <svg className="erza-mark" width={size} height={size} viewBox="0 0 64 64" aria-hidden>
      <rect width="64" height="64" rx="18" fill="#ff6a55" />
      <rect x="16" y="15.5" width="32" height="7.4" rx="3.7" fill="#1a0b07" />
      <rect x="16" y="28.3" width="21" height="7.4" rx="3.7" fill="#1a0b07" />
      <rect x="16" y="41.1" width="32" height="7.4" rx="3.7" fill="#1a0b07" />
    </svg>
  );
}
