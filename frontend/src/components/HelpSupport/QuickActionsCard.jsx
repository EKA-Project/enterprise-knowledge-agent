import { ChevronRight } from "lucide-react";
import { UPLOAD_DISABLED_TITLE } from "../../config/helpContent";

const KEY =
  "rounded-md border border-(--border-medium) bg-(--bg-surface-subtle) px-1.5 py-0.5 font-mono text-[10px] font-semibold text-(--text-secondary)";

// Right column, second card. actions = [{ id, label }], run through useHelpActions.
export default function QuickActionsCard({ actions = [], onRun, isDisabled }) {
  return (
    <section className="rounded-3xl border border-(--border-subtle) bg-(--bg-surface) p-5 shadow-(--shadow-sm)">
      <h2 className="font-serif text-[1.05rem] font-bold text-(--text-primary)">Quick actions</h2>

      <ul className="mt-3 space-y-2">
        {actions.map((action) => {
          const disabled = isDisabled(action);
          return (
            <li key={action.id}>
              <button
                type="button"
                disabled={disabled}
                title={disabled ? UPLOAD_DISABLED_TITLE : undefined}
                onClick={() => onRun(action)}
                className="group flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border border-(--border-subtle) bg-(--bg-surface-subtle) px-3 py-2.5 text-left text-[12.5px] font-semibold text-(--text-primary) transition-all duration-200 hover:border-(--primary) hover:bg-(--bg-surface) hover:text-(--primary) focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-(--border-focus) disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-(--border-subtle) disabled:hover:bg-(--bg-surface-subtle) disabled:hover:text-(--text-primary)"
              >
                <span className="min-w-0">{action.label}</span>
                <ChevronRight
                  size={14}
                  aria-hidden="true"
                  className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </button>
            </li>
          );
        })}
      </ul>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] text-(--text-muted)">
        <span className="inline-flex items-center gap-1.5">
          <kbd className={KEY}>Esc</kbd> Close dialogs
        </span>
        <span className="inline-flex items-center gap-1.5">
          <kbd className={KEY}>Top bar</kbd> Role preview
        </span>
      </div>
    </section>
  );
}