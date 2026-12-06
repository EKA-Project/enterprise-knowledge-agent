import { Bookmark, FileText, MessageCircle, Search } from "lucide-react";
import { sumLastDays, sumPreviousDays } from "../../../utils/usageTotals.js";
import { DASHBOARD_DAYS, percentChange } from "./employeeUsageView.js";

// The four cards at the top of the employee dashboard. Every value is
// calculated from the user's own daily series and bookmarks, never typed.

const METRIC_DAYS = DASHBOARD_DAYS;
const EMPTY = "—"; // shown while the data is loading or failed

/**
 * A card for one daily series: the total over the last 7 days, and the change
 * compared with the 7 days before. No earlier data means no percentage shown.
 * MetricCard has no red style, so a decrease uses the muted style.
 * @param {{label: string, icon: any, iconColor: string, series?: number[]}} card
 */
function periodCard({ label, icon, iconColor, series }) {
  if (!series) return { label, icon, iconColor, value: EMPTY };

  const total = sumLastDays(series, METRIC_DAYS);
  const change = percentChange(total, sumPreviousDays(series, METRIC_DAYS));

  return {
    label,
    icon,
    iconColor,
    value: String(total),
    supportingText:
      change === null
        ? undefined
        : `${change >= 0 ? "+" : ""}${change.toFixed(1)}% / ${METRIC_DAYS}d`,
    supportingType: change !== null && change >= 0 ? "positive" : "muted",
  };
}

/**
 * @param {{usage: import('../../../types/usage.js').DepartmentMemberUsage,
 *          bookmarks: import('../../../types').Bookmark[]} | null} data
 */
export function buildEmployeeMetrics(data) {
  return [
    periodCard({
      label: "QUESTIONS ASKED",
      icon: MessageCircle,
      iconColor: "orange",
      series: data?.usage.dailyQueries,
    }),
    periodCard({
      label: "DOCUMENTS OPENED",
      icon: FileText,
      iconColor: "green",
      series: data?.usage.dailyDocumentsOpened,
    }),
    periodCard({
      label: "SEARCHES",
      icon: Search,
      iconColor: "amber",
      series: data?.usage.dailySearches,
    }),
    {
      // Bookmarks save documents, not answers. A plain total: the mock
      // bookmark dates are older than any recent window.
      label: "SAVED DOCUMENTS",
      icon: Bookmark,
      iconColor: "purple",
      value: data ? String(data.bookmarks.length) : EMPTY,
    },
  ];
}
