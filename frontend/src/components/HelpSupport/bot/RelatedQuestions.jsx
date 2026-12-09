import { ChevronRight } from "lucide-react";

// "Next: Related questions" chips under a bot answer. items = articles.
export default function RelatedQuestions({ items = [], onAsk }) {
  if (items.length === 0) return null;
  return (
    <div className="border-t border-(--border-subtle) pt-3">
      <p className="mb-2 text-[11px] font-semibold text-(--text-muted)">Next: related questions</p>
      <div className="flex flex-col items-start gap-1.5">
        {items.map((article) => (
          <button
            key={article.id}
            type="button"
            onClick={() => onAsk(article.id)}
            className="inline-flex max-w-full cursor-pointer items-center gap-1.5 rounded-lg border border-(--border-medium) bg-(--bg-surface) px-2.5 py-1.5 text-left text-[11.5px] font-medium text-(--text-primary) transition-colors duration-150 hover:border-(--primary) hover:bg-(--primary-light) hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-focus)"
          >
            <span className="min-w-0">{article.question}</span>
            <ChevronRight size={12} aria-hidden="true" className="shrink-0" />
          </button>
        ))}
      </div>
    </div>
  );
}