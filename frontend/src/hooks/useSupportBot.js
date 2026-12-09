import { useCallback, useMemo, useRef, useState } from "react";

const timeLabel = () =>
  new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false });

// Session state of the Support Bot drawer. The bot has no text box: every message is
// a click on a known question, so a "message" is just { role, articleId, time }.
export default function useSupportBot(articles = [], topics = []) {
  const [isOpen, setIsOpen] = useState(false);
  const [topic, setTopic] = useState("all");
  const [messages, setMessages] = useState([]);
  const nextId = useRef(1);

  const byId = useMemo(() => new Map(articles.map((a) => [a.id, a])), [articles]);
  const topicShort = useMemo(
    () => Object.fromEntries(topics.map((t) => [t.id, t.short ?? t.label])),
    [topics],
  );

  const ask = useCallback(
    (articleId) => {
      const article = byId.get(articleId);
      if (!article) return;
      const time = timeLabel();
      setMessages((list) => [
        ...list,
        { id: nextId.current++, role: "user", text: article.question, time },
        { id: nextId.current++, role: "bot", articleId, time },
      ]);
    },
    [byId],
  );

  const open = useCallback(() => setIsOpen(true), []);
  const close = useCallback(() => setIsOpen(false), []);
  const openArticle = useCallback(
    (articleId) => {
      setIsOpen(true);
      ask(articleId);
    },
    [ask],
  );
  const reset = useCallback(() => {
    setMessages([]);
    setTopic("all");
  }, []);

  // Breadcrumb: the topics visited so far, without consecutive repeats.
  const trail = useMemo(() => {
    const labels = messages
      .filter((m) => m.role === "bot")
      .map((m) => topicShort[byId.get(m.articleId)?.topic])
      .filter(Boolean);
    return labels.filter((label, i) => label !== labels[i - 1]);
  }, [messages, byId, topicShort]);

  return { isOpen, open, close, openArticle, ask, reset, topic, setTopic, messages, trail };
}