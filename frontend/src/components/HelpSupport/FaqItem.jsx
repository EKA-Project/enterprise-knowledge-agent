import { ChevronDown } from "lucide-react";
import Button from "../common/Button/Button";
import HelpRichText from "./HelpRichText";
import HelpfulVote from "./HelpfulVote";
import { UPLOAD_DISABLED_TITLE } from "../../config/helpContent";

// One accordion row. The answer height animates with a grid-rows transition,
// and `invisible` keeps the closed answer out of the tab order.
export default function FaqItem({
  article,
  number,
  open,
  onToggle,
  vote,
  onVote,
  onAskBot,
  onRunAction,
  isActionDisabled,
}) {
  const buttonId = `faq-${article.id}-button`;
  const panelId = `faq-${article.id}-panel`;
  const primary = (article.actions ?? []).find((a) => a.primary);
  const disabled = primary ? isActionDisabled(primary) : false;

  return (
    <li className="border-b border-(--border-subtle) last:border-b-0">
      <h3>
        <button
          type="button"
          id={buttonId}
          aria-expanded={open}
          aria-controls={panelId}
          onClick={onToggle}
          className={`group flex w-full cursor-pointer items-center gap-4 px-5 py-4 text-left transition-colors duration-200 hover:bg-(--bg-surface-subtle) focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-(--border-focus) ${
            open ? "bg-(--bg-surface-subtle)" : ""
          }`}
        >
          <span className="w-6 shrink-0 font-mono text-[11px] font-semibold text-(--text-muted)">
            {String(number).padStart(2, "0")}
          </span>
          <span className="min-w-0 flex-1 font-serif text-[0.95rem] font-semibold leading-snug text-(--text-primary)">
            {article.question}
            {article.planned && (
              <span className="ml-2 inline-block rounded-full border border-(--border-medium) px-2 py-0.5 align-middle font-sans text-[10px] font-semibold text-(--text-muted)">
                Planned
              </span>
            )}
          </span>
          <span className="grid size-7 shrink-0 place-items-center rounded-full bg-(--bg-surface-subtle) text-(--text-secondary) transition-colors duration-200 group-hover:bg-(--primary-light) group-hover:text-(--primary)">
            <ChevronDown
              size={15}
              aria-hidden="true"
              className={`transition-transform duration-300 motion-reduce:transition-none ${open ? "rotate-180" : ""}`}
            />
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid transition-[grid-template-rows,visibility] duration-300 ease-out motion-reduce:transition-none ${
          open ? "visible grid-rows-[1fr]" : "invisible grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden">
          <div className="space-y-4 pb-5 pl-[3.75rem] pr-5 pt-1">
            <HelpRichText body={article.body} />

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-(--border-subtle) pt-4">
              <HelpfulVote value={vote} onChange={(next) => onVote(article.id, next)} />
              <div className="flex flex-wrap items-center gap-2">
                <Button variant="light" size="sm" onClick={() => onAskBot(article.id)}>
                  Open in Support Bot
                </Button>
                {primary && (
                  <Button
                    variant="solid"
                    size="sm"
                    disabled={disabled}
                    title={disabled ? UPLOAD_DISABLED_TITLE : undefined}
                    onClick={() => onRunAction(primary)}
                  >
                    {primary.label}
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </li>
  );
}