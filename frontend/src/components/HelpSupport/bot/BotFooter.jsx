import { RotateCcw } from "lucide-react";

// Bottom bar of the drawer. chips = articles with a shortLabel.
export default function BotFooter({ chips = [], onAsk, onStartOver, onBack }) {
  return (
    <footer className="shrink-0 space-y-2.5 border-t border-(--border-subtle) bg-(--bg-surface-subtle) px-4 py-3">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onStartOver}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-(--border-medium) bg-(--bg-surface) px-3 py-1.5 text-[11.5px] font-semibold text-(--text-primary) transition-colors duration-150 hover:border-(--primary) hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-focus)"
        >
          <RotateCcw size={12} aria-hidden="true" />
          Start over
        </button>
        <button
          type="button"
          onClick={onBack}
          className="cursor-pointer rounded-full px-3 py-1.5 text-[11.5px] font-semibold text-(--text-secondary) transition-colors duration-150 hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-focus)"
        >
          Back to FAQs
        </button>
      </div>

      {chips.length > 0 && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-[11px] text-(--text-muted)">Jump to:</span>
          {chips.map((article) => (
            <button
              key={article.id}
              type="button"
              onClick={() => onAsk(article.id)}
              className="cursor-pointer rounded-full border border-(--border-medium) bg-(--bg-surface) px-2.5 py-1 text-[11px] font-semibold text-(--text-primary) transition-colors duration-150 hover:border-(--primary) hover:bg-(--primary-light) hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-focus)"
            >
              {article.shortLabel}
            </button>
          ))}
        </div>
      )}
    </footer>
  );
}