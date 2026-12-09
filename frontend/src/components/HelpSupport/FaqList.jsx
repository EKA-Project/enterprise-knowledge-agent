import { SearchX } from "lucide-react";
import Button from "../common/Button/Button";
import FaqItem from "./FaqItem";

// The numbered question list. Numbers follow the position in the list on screen.
export default function FaqList({
  items,
  openId,
  onToggle,
  votes,
  onVote,
  onAskBot,
  onRunAction,
  isActionDisabled,
  query,
  onClearSearch,
}) {
  if (items.length === 0) {
    return (
      <div className="px-6 py-12 text-center">
        <SearchX size={22} aria-hidden="true" className="mx-auto text-(--text-muted)" />
        <p className="mt-3 text-[13px] font-semibold text-(--text-primary)">
          {query.trim() ? `No questions match “${query.trim()}”` : "No questions in this category yet"}
        </p>
        <p className="mt-1 text-[12px] text-(--text-muted)">
          Try fewer words, or ask the Support Bot.
        </p>
        <div className="mt-4 flex justify-center gap-2">
          {query.trim() && (
            <Button variant="light" size="xs" onClick={onClearSearch}>
              Clear search
            </Button>
          )}
          <Button variant="solid" size="xs" onClick={() => onAskBot(null)}>
            Open Support Bot
          </Button>
        </div>
      </div>
    );
  }

  return (
    <ul>
      {items.map((article, index) => (
        <FaqItem
          key={article.id}
          article={article}
          number={index + 1}
          open={openId === article.id}
          onToggle={() => onToggle(article.id)}
          vote={votes[article.id] ?? null}
          onVote={onVote}
          onAskBot={onAskBot}
          onRunAction={onRunAction}
          isActionDisabled={isActionDisabled}
        />
      ))}
    </ul>
  );
}