/** Logo mark: an indigo squircle with three sorted bars and a coral badge (same as the video). */
export function ErzaMark({className = ''}: {className?: string}) {
  return (
    <span className={`mark ${className}`} aria-hidden>
      <i />
      <i />
      <i />
      <b />
    </span>
  );
}
