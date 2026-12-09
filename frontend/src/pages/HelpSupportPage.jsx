import { useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { MessageSquare } from "lucide-react";
import "../styles/help.css";
import pageMetadata from "../config/pageMetadata.js";
import PageHero from "../components/common/PageHero.jsx";
import Button from "../components/common/Button/Button.jsx";
import SearchInput from "../components/common/Form/SearchInput.jsx";
import AuthContext from "../context/AuthContext.jsx";
import useApi from "../hooks/useApi.js";
import useToast from "../hooks/useToast.js";
import useHelpActions from "../hooks/useHelpActions.js";
import useSupportBot from "../hooks/useSupportBot.js";
import { getHelpContent, saveHelpVote } from "../services/helpService.js";
import HelpTabs from "../components/HelpSupport/HelpTabs.jsx";
import FaqList from "../components/HelpSupport/FaqList.jsx";
import GuidedSupportCard from "../components/HelpSupport/GuidedSupportCard.jsx";
import QuickActionsCard from "../components/HelpSupport/QuickActionsCard.jsx";
import ContactHelpModal from "../components/HelpSupport/ContactHelpModal.jsx";
import SupportBotDrawer from "../components/HelpSupport/bot/SupportBotDrawer";
import { plainText } from "../components/HelpSupport/HelpRichText.jsx";

const header = pageMetadata.helpAndSupport;

const toWords = (query) => query.toLowerCase().split(/\s+/).filter(Boolean);

// Every word typed must appear in the question, keywords or answer.
function matchesQuery(article, words) {
  if (!words.length) return true;
  const haystack =
    `${article.question} ${(article.keywords ?? []).join(" ")} ${plainText(article.body)}`.toLowerCase();
  return words.every((word) => haystack.includes(word));
}

// FAQ list: FAQ articles in the chosen tab that match the search.
function filterFaqs(articles, { category = "all", query = "" } = {}) {
  const words = toWords(query);
  return articles.filter(
    (a) => a.faq && (category === "all" || a.category === category) && matchesQuery(a, words),
  );
}

// Count per tab. Follows the search, so typing shows where the matches are.
function categoryCounts(articles, categories, query = "") {
  const words = toWords(query);
  const matching = articles.filter((a) => a.faq && matchesQuery(a, words));
  return Object.fromEntries(
    categories.map((c) => [
      c.id,
      c.id === "all" ? matching.length : matching.filter((a) => a.category === c.id).length,
    ]),
  );
}
export default function HelpSupportPage() {
  const { activeRole } = useContext(AuthContext);
  const toast = useToast();
  const { runAction, isActionDisabled } = useHelpActions();
  const [searchParams, setSearchParams] = useSearchParams();

  const { data, loading, error } = useApi(() => getHelpContent(activeRole), []);
  const articles = useMemo(() => data?.articles ?? [], [data]);
  const categories = useMemo(() => data?.categories ?? [], [data]);
  const topics = useMemo(() => data?.topics ?? [], [data]);

  const bot = useSupportBot(articles, topics);
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState(null);
  const [votes, setVotes] = useState({});
  const [contactOpen, setContactOpen] = useState(false);

  // Votes come with the content (and reload on a role switch).
  useEffect(() => {
    if (data) setVotes(data.votes ?? {});
  }, [data]);

  // The active tab lives in the URL (?category=documents), like the Organization page's ?tab=.
  const requested = searchParams.get("category") ?? "all";
  const category = categories.some((c) => c.id === requested) ? requested : "all";
  const changeCategory = (id) =>
    setSearchParams(id === "all" ? {} : { category: id }, { replace: true });

  const visible = useMemo(
    () => filterFaqs(articles, { category, query }),
    [articles, category, query],
  );
  const counts = useMemo(
    () => categoryCounts(articles, categories, query),
    [articles, categories, query],
  );
  const tabOptions = categories.map((c) => ({ ...c, count: counts[c.id] ?? 0 }));
  const totalFaqs = useMemo(() => articles.filter((a) => a.faq).length, [articles]);

  // Only an answer that is still on screen stays open.
  const openVisibleId = visible.some((a) => a.id === openId) ? openId : null;
  const toggleFaq = (id) => setOpenId((current) => (current === id ? null : id));

  // Optimistic vote: update the screen at once, roll back if saving fails.
  const handleVote = useCallback(
    async (articleId, vote) => {
      const previous = votes[articleId] ?? null;
      const apply = (value) =>
        setVotes((current) => {
          const next = { ...current };
          if (value) next[articleId] = value;
          else delete next[articleId];
          return next;
        });

      apply(vote);
      try {
        await saveHelpVote(articleId, vote);
        if (vote) toast.success("Thanks for your feedback");
      } catch (e) {
        apply(previous);
        toast.error(e.message || "Could not save your feedback");
      }
    },
    [votes, toast],
  );

  // null opens the bot on its start screen; an id opens it on that answer.
  const askBot = (articleId) => (articleId ? bot.openArticle(articleId) : bot.open());

  if (loading) return <p className="p-6 text-(--text-muted)">Loading help…</p>;
  if (error) return <p className="p-6 text-(--status-danger)">Could not load help: {error.message}</p>;

  return (
    <div className="help-page mx-auto w-full max-w-[1400px] space-y-5">
      <PageHero
        eyebrow={header.eyebrow}
        title={header.title}
        description={header.description}
        status={header.status}
        actions={
          <Button variant="solid" size="sm" icon={MessageSquare} iconChip onClick={() => bot.open()}>
            Open Support Bot
          </Button>
        }
      />

      <div className="help-rise grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_19rem]">
        <div className="min-w-0 space-y-4">
          <SearchInput
            value={query}
            onChange={setQuery}
            placeholder="Search questions, features, or topics"
            label="Search help articles"
            className="max-w-xl"
          />
          <HelpTabs options={tabOptions} value={category} onChange={changeCategory} />

          <section className="overflow-hidden rounded-3xl border border-(--border-subtle) bg-(--bg-surface) shadow-(--shadow-sm)">
            <div className="flex items-end justify-between gap-3 border-b border-(--border-subtle) px-5 py-4">
              <div>
                <h2 className="font-serif text-[1.2rem] font-bold text-(--text-primary)">All questions</h2>
                <p className="mt-0.5 text-[12px] text-(--text-muted)">
                  Browse step-by-step guides across every EKA module.
                </p>
              </div>
              <span className="font-mono text-[11px] text-(--text-muted)">
                {visible.length} {visible.length === 1 ? "article" : "articles"}
              </span>
            </div>

            <FaqList
              items={visible}
              openId={openVisibleId}
              onToggle={toggleFaq}
              votes={votes}
              onVote={handleVote}
              onAskBot={askBot}
              onRunAction={runAction}
              isActionDisabled={isActionDisabled}
              query={query}
              onClearSearch={() => setQuery("")}
            />
          </section>
        </div>

        <aside className="space-y-4 lg:sticky lg:top-2">
          <GuidedSupportCard
            links={data.guidedLinks}
            onOpenArticle={bot.openArticle}
            onContact={() => setContactOpen(true)}
          />
          <QuickActionsCard
            actions={data.quickActions}
            onRun={runAction}
            isDisabled={isActionDisabled}
          />
        </aside>
      </div>

      {bot.isOpen && (
        <SupportBotDrawer
          bot={bot}
          articles={articles}
          topics={topics}
          welcomeIds={data.welcomeIds}
          jumpIds={data.jumpIds}
          totalFaqs={totalFaqs}
          votes={votes}
          onVote={handleVote}
          onRunAction={runAction}
          isActionDisabled={isActionDisabled}
        />
      )}

      {contactOpen && (
        <ContactHelpModal email={data.supportEmail} onClose={() => setContactOpen(false)} />
      )}
    </div>
  );
}