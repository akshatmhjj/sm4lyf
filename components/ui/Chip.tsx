/** Toggle chip used by the map and music filters. */
export function Chip({
  on,
  color,
  label,
  count,
  onClick,
  title,
}: {
  on: boolean;
  color: string;
  label: string;
  count?: number;
  onClick: () => void;
  title?: string;
}) {
  return (
    <button
      type="button"
      aria-pressed={on}
      onClick={onClick}
      title={title}
      className="flex h-9 min-w-0 shrink-0 cursor-pointer items-center justify-center gap-1.5 border px-2 font-mono text-[10px] tracking-[0.12em] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[var(--accent)] sm:gap-2 sm:px-3 sm:tracking-[0.2em]"
      style={{ borderColor: on ? color : "rgba(255,255,255,0.12)", color: on ? "var(--fg)" : "var(--muted)" }}
    >
      <span className="h-2 w-2 shrink-0 rounded-full" style={{ background: on ? color : "transparent", border: `1px solid ${color}` }} />
      <span className="truncate">{label}</span>
      {count !== undefined && <span className="text-[var(--muted)] tabular-nums">{count}</span>}
    </button>
  );
}
