// "Was this helpful?  Yes / No". Click the chosen answer again to clear it.
// value: "yes" | "no" | null      onChange: (value | null) => void

const BASE =
  "cursor-pointer rounded-full border px-3 py-1 text-[11px] font-semibold transition-all duration-150 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-focus)";
const IDLE =
  "border-(--border-medium) bg-(--bg-surface) text-(--text-secondary) hover:border-(--primary) hover:text-(--primary)";
const YES_ON =
  "border-(--status-verified-border) bg-(--status-verified-bg) text-(--status-verified)";
const NO_ON =
  "border-(--status-failure-border) bg-(--status-failure-bg) text-(--status-failure)";

export default function HelpfulVote({ value = null, onChange, className = "" }) {
  const label =
    value === "yes" ? "Marked as helpful" : value === "no" ? "Marked as not helpful" : "Was this helpful?";

  return (
    <div role="group" aria-label="Was this helpful?" className={`flex items-center gap-2 ${className}`}>
      <span className="text-[11px] text-(--text-muted)">{label}</span>
      <button
        type="button"
        aria-pressed={value === "yes"}
        onClick={() => onChange(value === "yes" ? null : "yes")}
        className={`${BASE} ${value === "yes" ? YES_ON : IDLE}`}
      >
        Yes
      </button>
      <button
        type="button"
        aria-pressed={value === "no"}
        onClick={() => onChange(value === "no" ? null : "no")}
        className={`${BASE} ${value === "no" ? NO_ON : IDLE}`}
      >
        No
      </button>
    </div>
  );
}