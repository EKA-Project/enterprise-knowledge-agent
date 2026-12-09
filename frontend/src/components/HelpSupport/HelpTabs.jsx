import {
  Bot,
  FileText,
  LayoutGrid,
  Mic,
  Palette,
  Rocket,
  Search,
} from "lucide-react";

// Category pills with counts. options = [{ id, label, count }]
const ICONS = {
  all: LayoutGrid,
  "getting-started": Rocket,
  "ask-eka": Bot,
  documents: FileText,
  "semantic-search": Search,
  "voice-studio": Mic,
  themes: Palette,
};

export default function HelpTabs({ options = [], value, onChange }) {
  return (
    <div
      role="group"
      aria-label="Help categories"
      className="flex flex-wrap items-center gap-1.5 rounded-3xl border border-(--border-subtle) bg-(--bg-surface-subtle) p-1"
    >
      {options.map(({ id, label, count }) => {
        const isActive = value === id;
        const Icon = ICONS[id];
        return (
          <button
            key={id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(id)}
            className={`inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-full border px-3 py-1.5 text-[11.5px] font-bold tracking-tight transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] focus-visible:outline-2 focus-visible:outline-(--border-focus) ${
              isActive
                ? "border-(--border-medium) bg-(--bg-surface) text-(--primary) shadow-(--shadow-sm)"
                : "border-transparent bg-transparent text-(--text-secondary) hover:border-(--border-subtle) hover:bg-(--bg-surface) hover:text-(--text-primary)"
            }`}
          >
            {Icon && <Icon size={12} strokeWidth={2} aria-hidden="true" className={isActive ? "" : "opacity-75"} />}
            <span>{label}</span>
            <span
              className={`rounded-full px-1.5 py-0.5 font-mono text-[10.5px] font-bold leading-none ${
                isActive
                  ? "bg-(--accent-chip) text-(--primary)"
                  : "border border-(--border-subtle) bg-(--bg-surface) text-(--text-muted)"
              }`}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}