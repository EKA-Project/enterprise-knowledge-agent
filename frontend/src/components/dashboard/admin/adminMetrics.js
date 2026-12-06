import { Box, FileText, MessageCircle, Users } from "lucide-react";
import { sumLastDays, sumPreviousDays } from "../../../utils/usageTotals.js";

// Turns the raw data from useAdminDashboard into the four overview cards.
// Every value is calculated here from stored data, never stored.

const PERIOD_DAYS = 30;
const DAY_MS = 24 * 60 * 60 * 1000;
const PLACEHOLDER = "—"; // shown while loading or after a failed request

// AdminOverview draws this card itself (the ring), so it needs the label.
export const STORAGE_LABEL = "STORAGE CAPACITY";

function documentsCard({ total, items }, now) {
  const since = now - PERIOD_DAYS * DAY_MS;
  const added = items.filter((doc) => Date.parse(doc.uploadedAt) >= since).length;
  return {
    value: total.toLocaleString(),
    supportingText: added > 0 ? `+${added} in 30 days` : "none in 30 days",
    supportingType: added > 0 ? "positive" : "muted",
  };
}

function questionsCard(usage) {
  const current = usage.reduce((sum, row) => sum + sumLastDays(row.dailyQueries, PERIOD_DAYS), 0);
  const previous = usage.reduce((sum, row) => sum + sumPreviousDays(row.dailyQueries, PERIOD_DAYS), 0);
  const card = { value: current.toLocaleString() };
  if (previous === 0) return card; // nothing earlier to compare with
  const change = Math.round(((current - previous) / previous) * 100);
  return {
    ...card,
    supportingText: `${change >= 0 ? "+" : ""}${change}% vs prior 30d`,
    supportingType: change >= 0 ? "positive" : "muted",
  };
}

// "Active" = asked at least one question in the last 30 days. Opening or citing
// a document is not counted: usage is the one source for every number here.
function usersCard(usage) {
  const active = usage.filter((row) => sumLastDays(row.dailyQueries, PERIOD_DAYS) > 0).length;
  return {
    value: active.toLocaleString(),
    supportingText: `of ${usage.length} members`,
    supportingType: "muted",
  };
}

/**
 * @param {{readyDocuments: {total: number, items: import('../../../types').Document[]},
 *          usage: import('../../../types/usage.js').DepartmentMemberUsage[]} | null} data
 *        null while loading or after an error: the cards show placeholders
 * @param {number} [now]
 */
export function buildAdminMetrics(data, now = Date.now()) {
  const documents = data ? documentsCard(data.readyDocuments, now) : { value: PLACEHOLDER };
  const questions = data ? questionsCard(data.usage) : { value: PLACEHOLDER };
  const users = data ? usersCard(data.usage) : { value: PLACEHOLDER };

  return [
    { label: "KNOWLEDGE INDEXED", icon: FileText, iconColor: "orange", ...documents },
    { label: "QUESTIONS ASKED", icon: MessageCircle, iconColor: "green", ...questions },
    { label: "ACTIVE USERS", icon: Users, iconColor: "amber", ...users },
    { label: STORAGE_LABEL, icon: Box, iconColor: "purple" },
  ];
}