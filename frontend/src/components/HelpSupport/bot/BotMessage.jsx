import { Copy } from "lucide-react";
import HelpRichText, { plainText } from "../HelpRichText";
import HelpfulVote from "../HelpfulVote";
import BotActions from "./BotActions";
import RelatedQuestions from "./RelatedQuestions";
import useToast from "../../../hooks/useToast.js";


// One entry in the conversation: the user's question bubble, or the bot's answer card.
export default function BotMessage({
  message,
  article,
  topicLabel,
  related,
  vote,
  onVote,
  onAsk,
  onAction,
  isActionDisabled,
}) {
  const toast = useToast();

  if (message.role === "user") {
    return (
      <div className="help-msg-in flex justify-end">
        <p className="max-w-[85%] rounded-2xl rounded-br-md bg-(--bg-surface-subtle) px-3.5 py-2 text-[0.8rem] font-medium leading-snug text-(--text-primary)">
          {message.text}
        </p>
      </div>
    );
  }

  if (!article) return null;

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(plainText(article.body));
      toast.success("Answer copied");
    } catch {
      toast.error("Could not copy the answer");
    }
  };

  return (
    <article className="help-msg-in overflow-hidden rounded-2xl border border-(--border-subtle) bg-(--bg-surface) shadow-(--shadow-sm)">
      <header className="flex items-center justify-between gap-2 border-b border-(--border-subtle) bg-(--bg-surface-subtle) px-4 py-2 text-[11px] font-semibold text-(--text-secondary)">
        <span>EKA Support · {topicLabel}</span>
        <span className="font-mono text-(--text-muted)">{message.time}</span>
      </header>

      <div className="space-y-3.5 px-4 py-3.5">
        <HelpRichText body={article.body} />
        <BotActions actions={article.actions} onRun={onAction} isDisabled={isActionDisabled} />
        <RelatedQuestions items={related} onAsk={onAsk} />
      </div>

      <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-(--border-subtle) bg-(--bg-surface-subtle) px-4 py-2.5">
        <HelpfulVote value={vote} onChange={(next) => onVote(article.id, next)} />
        <button
          type="button"
          onClick={copy}
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-(--border-medium) bg-(--bg-surface) px-3 py-1 text-[11px] font-semibold text-(--text-secondary) transition-colors duration-150 hover:border-(--primary) hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-focus)"
        >
          <Copy size={12} aria-hidden="true" />
          Copy
        </button>
      </footer>
    </article>
  );
}