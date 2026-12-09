import { ChevronRight, LifeBuoy, Mail } from "lucide-react";
import Button from "../common/Button/Button";

// Right column, top card. Each link opens the Support Bot at that answer.
// links = [{ id, label }]
export default function GuidedSupportCard({ links = [], onOpenArticle, onContact }) {
  return (
    <section className="rounded-3xl border border-(--border-subtle) bg-(--bg-surface) p-5 shadow-(--shadow-sm)">
      <div className="flex items-start gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-(--primary-light) text-(--primary)">
          <LifeBuoy size={18} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <h2 className="font-serif text-[1.05rem] font-bold text-(--text-primary)">Guided Support</h2>
          <p className="mt-0.5 text-[12px] leading-snug text-(--text-muted)">
            Jump straight to a step-by-step guide or open the Support Bot.
          </p>
        </div>
      </div>

      <ul className="mt-4 space-y-2">
        {links.map((link) => (
          <li key={link.id}>
            <button
              type="button"
              onClick={() => onOpenArticle(link.id)}
              className="group flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-(--border-subtle) bg-(--bg-surface-subtle) px-3 py-2.5 text-left text-[12.5px] font-semibold text-(--text-primary) transition-all duration-200 hover:border-(--primary) hover:bg-(--bg-surface) hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-focus)"
            >
              <span className="min-w-0">{link.label}</span>
              <ChevronRight
                size={14}
                aria-hidden="true"
                className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </button>
          </li>
        ))}
      </ul>

      <Button variant="solid" size="md" icon={Mail} className="mt-4 w-full" onClick={onContact}>
        Contact Help
      </Button>
    </section>
  );
}