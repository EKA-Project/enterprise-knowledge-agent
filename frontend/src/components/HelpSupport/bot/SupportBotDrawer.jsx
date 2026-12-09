import { useEffect, useMemo, useRef } from "react";
import { RotateCcw, X } from "lucide-react";
import ModalOverlay from "../../common/Modal/ModalOverlay";
import BotWelcome from "./BotWelcome";
import BotMessage from "./BotMessage";
import BotFooter from "./BotFooter";
// "Next: related questions": the article's own related list first, then its topic,
// then the rest. With a topic selected, that topic's articles come first.
function relatedFor(article, articles, topic = "all", limit = 5) {
  const byId = new Map(articles.map((a) => [a.id, a]));
  const ordered = [
    ...(article.related ?? []).map((id) => byId.get(id)).filter(Boolean),
    ...articles.filter((a) => a.topic === article.topic && !a.planned),
    ...articles.filter((a) => !a.planned),
  ];
  const seen = new Set([article.id]);
  const unique = [];
  for (const a of ordered) {
    if (seen.has(a.id)) continue;
    seen.add(a.id);
    unique.push(a);
  }
  if (topic !== "all") unique.sort((a, b) => (b.topic === topic) - (a.topic === topic));
  return unique.slice(0, limit);
}

// Question cards on the empty screen.
function suggestionsFor(articles, topic, welcomeIds, limit = 6) {
  if (topic === "all") {
    const byId = new Map(articles.map((a) => [a.id, a]));
    return welcomeIds.map((id) => byId.get(id)).filter(Boolean).slice(0, limit);
  }
  return articles.filter((a) => a.topic === topic && !a.planned).slice(0, limit);
}

// "Jump to" chips: the selected topic's short labels, filled up with the defaults.
function jumpChips(articles, topic, defaultIds, limit = 4) {
  const byId = new Map(articles.map((a) => [a.id, a]));
  const pool = topic === "all" ? [] : articles.filter((a) => a.topic === topic && a.shortLabel);
  const defaults = defaultIds.map((id) => byId.get(id)).filter(Boolean);
  const seen = new Set();
  return [...pool, ...defaults]
    .filter((a) => (seen.has(a.id) ? false : seen.add(a.id)))
    .slice(0, limit);
}

// Right-hand slide-over. ModalOverlay supplies the portal, dimmed backdrop, Esc,
// click-outside, scroll lock and exit timing; the panel itself is `fixed` so the
// overlay's centering does not affect it (animation in styles/help.css).
export default function SupportBotDrawer({
  bot,
  articles,
  topics,
  welcomeIds,
  jumpIds,
  totalFaqs,
  votes,
  onVote,
  onRunAction,
  isActionDisabled,
}) {
  const endRef = useRef(null);
  const { messages, topic, setTopic, trail, ask, reset } = bot;

  const byId = useMemo(() => new Map(articles.map((a) => [a.id, a])), [articles]);
  const topicShort = useMemo(
    () => Object.fromEntries(topics.map((t) => [t.id, t.short ?? t.label])),
    [topics],
  );

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length]);

  const suggestions = suggestionsFor(articles, topic, welcomeIds);
  const chips = jumpChips(articles, topic, jumpIds);
  const crumbs = ["Start", ...trail.slice(-2)];

  return (
    <ModalOverlay onClose={bot.close}>
      {(close) => {
        // Navigating or opening the upload modal closes the drawer; applying a theme keeps it open.
        const handleAction = (action) => {
          onRunAction(action);
          if (!action.id.startsWith("theme:")) close();
        };

        return (
          <aside
            role="dialog"
            aria-modal="true"
            aria-label="Support Bot"
            className="help-drawer fixed inset-y-0 right-0 flex w-full max-w-md flex-col border-l border-(--border-subtle) bg-(--bg-surface) shadow-(--shadow-lg)"
          >
            <header className="shrink-0 border-b border-(--border-subtle) px-4 py-3">
              <div className="flex items-center gap-2">
                <span aria-hidden="true" className="size-2 rounded-full bg-(--status-verified)" />
                <h2 className="font-serif text-[1.05rem] font-bold text-(--text-primary)">Support Bot</h2>

                <div className="ml-auto flex items-center gap-2">
                  <label className="flex items-center gap-1.5 text-[11px] text-(--text-muted)">
                    Topic:
                    <select
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="h-8 cursor-pointer rounded-lg border border-(--border-medium) bg-(--bg-surface) px-2 text-[11px] font-semibold text-(--text-primary) outline-none transition-colors hover:border-(--primary) focus:border-(--border-focus)"
                    >
                      {topics.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.label}
                        </option>
                      ))}
                    </select>
                  </label>

                  <button
                    type="button"
                    onClick={reset}
                    aria-label="New session"
                    title="New session"
                    className="grid size-8 cursor-pointer place-items-center rounded-full border border-(--border-medium) bg-(--bg-surface) text-(--text-secondary) transition-colors hover:border-(--primary) hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-focus)"
                  >
                    <RotateCcw size={14} aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={close}
                    aria-label="Close Support Bot"
                    title="Close"
                    className="grid size-8 cursor-pointer place-items-center rounded-full border border-(--border-subtle) bg-(--primary-light) text-(--primary) transition-all duration-200 hover:-rotate-90 hover:border-[#fca5a5] hover:bg-[#fee2e2] hover:text-(--status-danger) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-focus)"
                  >
                    <X size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>

              <nav aria-label="Conversation path" className="mt-1.5 flex min-w-0 items-center gap-1.5 text-[11px] text-(--text-muted)">
                {crumbs.map((crumb, i) => (
                  <span key={`${crumb}-${i}`} className="flex min-w-0 items-center gap-1.5">
                    {i > 0 && <span aria-hidden="true">/</span>}
                    <span className={`truncate ${i === crumbs.length - 1 ? "font-semibold text-(--text-secondary)" : ""}`}>
                      {crumb}
                    </span>
                  </span>
                ))}
              </nav>
            </header>

            <div className="modal-scroll min-h-0 flex-1 overflow-y-auto">
              {messages.length === 0 ? (
                <BotWelcome
                  suggestions={suggestions}
                  topicShort={topicShort}
                  totalFaqs={totalFaqs}
                  onAsk={ask}
                  onBrowse={close}
                />
              ) : (
                <div className="space-y-3 px-4 py-4">
                  {messages.map((message) => {
                    const article = message.role === "bot" ? byId.get(message.articleId) : null;
                    return (
                      <BotMessage
                        key={message.id}
                        message={message}
                        article={article}
                        topicLabel={article ? topicShort[article.topic] : ""}
                        related={article ? relatedFor(article, articles, topic) : []}
                        vote={article ? (votes[article.id] ?? null) : null}
                        onVote={onVote}
                        onAsk={ask}
                        onAction={handleAction}
                        isActionDisabled={isActionDisabled}
                      />
                    );
                  })}
                  <div ref={endRef} />
                </div>
              )}
            </div>

            <BotFooter chips={chips} onAsk={ask} onStartOver={reset} onBack={close} />
          </aside>
        );
      }}
    </ModalOverlay>
  );
}