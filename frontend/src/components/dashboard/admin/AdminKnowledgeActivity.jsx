import { Eye, Quote, Upload } from "lucide-react";
import toActivityView from "./activityView.js";

// Icon and colour for each kind of activity (the kinds come from activityService).
const activityIcons = {
  upload: Upload,
  opened: Eye,
  cited: Quote,
};

const activityStyles = {
  upload: "bg-[#ecfdf5] text-[#10b981]",
  opened: "bg-[#fff7ed] text-[#f97316]",
  cited: "bg-[#f5f3ff] text-[#8b5cf6]",
};

// items: the newest activity from getRecentActivity, or null while it loads.
// failed: true when the dashboard request failed (AdminOverview shows the retry banner).
function AdminKnowledgeActivity({ items = null, failed = false }) {
  const knowledgeActivity = (items ?? []).map((item) => toActivityView(item));

  // One message instead of the list when there is nothing to show
  const emptyText = failed
    ? "Activity is unavailable right now."
    : !items
      ? "Loading activity…"
      : items.length === 0
        ? "No recent activity yet."
        : null;

  return (
    <section className="flex flex-col gap-1.5 rounded-3xl border border-(--border-subtle) bg-(--bg-surface) p-4 shadow-(--shadow-sm)">
      {emptyText && (
        <p className="p-3 text-[12px] text-(--text-muted)">{emptyText}</p>
      )}

      {knowledgeActivity.map((activity, index) => {
        const Icon = activityIcons[activity.type];

        return (
          <div key={activity.title || index} className="flex flex-col">
            {/* The hover container: includes BOTH the icon and the text inside */}
            <div className="flex cursor-pointer items-center gap-3.5 rounded-2xl p-3 transition-colors duration-200 hover:bg-(--bg-surface-subtle)">
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  activityStyles[activity.type]
                }`}
              >
                <Icon size={18} strokeWidth={2} />
              </div>

              <div className="min-w-0 flex-1">
                <strong className="block text-[12.76px] font-bold text-(--text-primary) leading-snug">
                  {activity.title}
                </strong>

                <span className="text-[11px] text-(--text-muted) leading-normal">
                  {activity.meta}
                </span>
              </div>
            </div>

            {/* Subtle separator line between items, completely outside the pill */}
            {index < knowledgeActivity.length - 1 && (
              <div className="mx-3 my-1 border-b border-(--border-subtle)" />
            )}
          </div>
        );
      })}
    </section>
  );
}

export default AdminKnowledgeActivity;