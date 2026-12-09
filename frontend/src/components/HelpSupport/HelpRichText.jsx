// Renders an article body: paragraphs, numbered steps and bullet lists.
// Inline markup inside text: **bold** and `code`.
const stripMarks = (text) =>
  text.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1");

// Article body -> plain text (used by search and the bot's copy button).
export function plainText(body = []) {
  return body
    .map((block) =>
      block.type === "p"
        ? stripMarks(block.text)
        : block.items
            .map((item, i) =>
              block.type === "steps" ? `${i + 1}. ${stripMarks(item)}` : `• ${stripMarks(item)}`,
            )
            .join("\n"),
    )
    .join("\n\n");
}
function Inline({ text }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean);
  return parts.map((part, i) => {
    if (part.startsWith("**")) {
      return (
        <strong key={i} className="font-bold text-(--text-primary)">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("`")) {
      return (
        <code
          key={i}
          className="mx-0.5 rounded-md border border-(--border-subtle) bg-(--bg-surface-subtle) px-1.5 py-0.5 font-mono text-[0.78em] font-semibold text-(--text-secondary)"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={i}>{part}</span>;
  });
}

export default function HelpRichText({ body = [], className = "" }) {
  return (
    <div className={`space-y-3 text-[0.84rem] leading-relaxed text-(--text-secondary) ${className}`}>
      {body.map((block, index) => {
        if (block.type === "steps") {
          return (
            <ol
              key={index}
              className="list-decimal space-y-1.5 pl-5 marker:font-mono marker:text-[0.75rem] marker:text-(--text-muted)"
            >
              {block.items.map((item, i) => (
                <li key={i} className="pl-1">
                  <Inline text={item} />
                </li>
              ))}
            </ol>
          );
        }
        if (block.type === "bullets") {
          return (
            <ul key={index} className="list-disc space-y-1.5 pl-5 marker:text-(--text-muted)">
              {block.items.map((item, i) => (
                <li key={i} className="pl-1">
                  <Inline text={item} />
                </li>
              ))}
            </ul>
          );
        }
        return (
          <p key={index}>
            <Inline text={block.text} />
          </p>
        );
      })}
    </div>
  );
}