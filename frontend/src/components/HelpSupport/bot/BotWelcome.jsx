import { ChevronRight, MessageSquare } from "lucide-react";

// Empty state of the Support Bot: a few question cards to start from.
export default function BotWelcome({ suggestions, topicShort, totalFaqs, onAsk, onBrowse }) {
  return (
    <div className="px-5 py-8 text-center">
      <span className="mx-auto grid size-10 place-items-center rounded-2xl bg-(--primary-light) text-(--primary)">
        <MessageSquare size={18} aria-hidden="true" />
      </span>
      <h2 className="mt-3 font-serif text-[1.35rem] font-bold text-(--text-primary)">
        How can we help with EKA?
      </h2>
      <p className="mx-auto mt-1.5 max-w-sm text-[12.5px] leading-relaxed text-(--text-muted)">
        Pick a question for a step-by-step answer, related follow-ups and direct actions.
      </p>

      <div className="mt-6 grid gap-2.5 text-left sm:grid-cols-2">
        {suggestions.map((article) => (
          <button
            key={article.id}
            type="button"
            onClick={() => onAsk(article.id)}
            className="group flex cursor-pointer items-start justify-between gap-2 rounded-xl border border-(--border-subtle) bg-(--bg-surface) px-3 py-2.5 transition-all duration-200 hover:border-(--primary) hover:bg-(--primary-light) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-focus)"
          >
            <span className="min-w-0">
              <span className="block text-[10.5px] font-semibold text-(--text-muted)">
                {topicShort[article.topic]}
              </span>
              <span className="mt-0.5 block text-[12.5px] font-semibold leading-snug text-(--text-primary) group-hover:text-(--primary)">
                {article.question}
              </span>
            </span>
            <ChevronRight size={14} aria-hidden="true" className="mt-1 shrink-0 text-(--text-muted)" />
          </button>
        ))}
      </div>

      <p className="mt-5 text-[12px] text-(--text-muted)">
        Looking for something else?{" "}
        <button
          type="button"
          onClick={onBrowse}
          className="cursor-pointer font-semibold text-(--primary) underline-offset-2 hover:underline"
        >
          Browse all {totalFaqs} FAQs
        </button>
      </p>
    </div>
  );
}