import { sumDailyQueries, sumLastDays } from "../../../utils/usageTotals.js";

// Turns the raw data from useAdminDashboard into the three growth charts.
// Every value is calculated here from stored data, never stored.
// MemberUsage.dailyQueries lists are oldest first; the last value is today.

const MONTHS_SHOWN = 5; // bars on the document growth chart
const WEEKS_SHOWN = 4; // bars on the active users chart
const DAYS_PER_WEEK = 7;
const QUESTION_BARS = 10; // 10 bars of 3 days = the last 30 days
const DAYS_PER_BAR = 3;
const PERIOD_DAYS = QUESTION_BARS * DAYS_PER_BAR;

// Timestamps are UTC, so months are named in UTC to avoid off-by-one months.
const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });
// "Nov 01"
const dayFormat = new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit" });

const total = (values) => values.reduce((sum, value) => sum + value, 0);

// Total of the days in [start, end). A start before the first day counts as the
// first day, so a short list never wraps around from the end.
const windowTotal = (values, start, end) =>
  total(values.slice(Math.max(start, 0), Math.max(end, 0)));

// The calendar date of the day at `index` in a list of `totalDays` days that ends today.
function dateOfDay(index, totalDays, now) {
  const date = new Date(now);
  date.setDate(date.getDate() - (totalDays - 1 - index));
  return date;
}

// "Nov 28–30", or "Oct 31–Nov 02" when the range crosses a month.
function rangeLabel(from, to) {
  const start = dayFormat.format(from);
  const end =
    from.getMonth() === to.getMonth()
      ? String(to.getDate()).padStart(2, "0")
      : dayFormat.format(to);
  return `${start}–${end}`;
}

// Bar colour 1 to 4 (1 = lightest) from how close a bar is to the tallest one.
function tierFor(ratio) {
  if (ratio <= 0.5) return 1;
  if (ratio <= 0.7) return 2;
  if (ratio <= 0.85) return 3;
  return 4;
}

// Documents added up to the end of each of the last months. Uses the documents
// that are ready today (the list useAdminDashboard loads), so it is an
// approximation of "indexed as of that month".
function buildDocumentGrowth(documents, now) {
  const today = new Date(now);
  return Array.from({ length: MONTHS_SHOWN }, (_, bar) => {
    const monthsBack = MONTHS_SHOWN - 1 - bar;
    const monthStart = Date.UTC(today.getUTCFullYear(), today.getUTCMonth() - monthsBack, 1);
    const nextMonthStart = Date.UTC(today.getUTCFullYear(), today.getUTCMonth() - monthsBack + 1, 1);
    return {
      label: monthFormat.format(monthStart),
      value: documents.filter((doc) => Date.parse(doc.uploadedAt) < nextMonthStart).length,
    };
  });
}

// Per week, how many members of each role asked at least one question.
function buildActiveUsers(usage, roleByUserId) {
  const days = usage[0]?.dailyQueries.length ?? 0;
  return Array.from({ length: WEEKS_SHOWN }, (_, week) => {
    const start = Math.max(days - (WEEKS_SHOWN - week) * DAYS_PER_WEEK, 0);
    const end = start + DAYS_PER_WEEK;
    const counts = { employee: 0, manager: 0, admin: 0 };
    for (const row of usage) {
      const role = roleByUserId.get(row.userId);
      if (role in counts && windowTotal(row.dailyQueries, start, end) > 0) counts[role] += 1;
    }
    return { label: week === WEEKS_SHOWN - 1 ? "Current" : `Wk ${week + 1}`, ...counts };
  });
}

// Questions asked per department in the days [start, end). The admin has no
// department, so the admin's questions are not part of the shares.
function questionsByDepartment(usage, departmentByUserId, start, end) {
  const totals = new Map();
  for (const row of usage) {
    const departmentId = departmentByUserId.get(row.userId);
    if (!departmentId) continue;
    totals.set(departmentId, (totals.get(departmentId) ?? 0) + windowTotal(row.dailyQueries, start, end));
  }
  return totals;
}

// The department with the most questions (ties: the lower id, so it never flickers).
// null when nobody asked anything.
function busiestDepartment(totals) {
  let best = null;
  for (const [departmentId, count] of totals) {
    if (best === null || count > best.count || (count === best.count && departmentId < best.departmentId)) {
      best = { departmentId, count };
    }
  }
  return best && best.count > 0 ? best.departmentId : null;
}

// A department's share of all department questions, in whole %. null when nobody asked.
function shareOf(totals, departmentId) {
  const all = total([...totals.values()]);
  return all === 0 ? null : Math.round(((totals.get(departmentId) ?? 0) / all) * 100);
}

// The busiest department in the days [start, end), its share, and how that share
// moved in points compared with the window of the same length right before it.
// The change compares the SAME department, so "+2 pts" means it gained 2 points.
function demandWindow(usage, departmentByUserId, departmentNames, start, end) {
  const totals = questionsByDepartment(usage, departmentByUserId, start, end);
  const departmentId = busiestDepartment(totals);
  if (!departmentId) return { share: null, departmentName: null, change: null };

  const share = shareOf(totals, departmentId);
  const previous = questionsByDepartment(usage, departmentByUserId, start - (end - start), start);
  const previousShare = shareOf(previous, departmentId);
  return {
    share,
    departmentName: departmentNames.get(departmentId) ?? "—",
    change: previousShare === null ? null : share - previousShare,
  };
}

// The last 30 days of questions asked, in bars of 3 days. The big number is the
// busiest department's share of those questions.
function buildQuestions(usage, departmentByUserId, departmentNames, now) {
  const daily = sumDailyQueries(usage); // the whole organization, per day
  const days = daily.length;
  const firstDay = days - PERIOD_DAYS;

  const demand = (start, end) =>
    demandWindow(usage, departmentByUserId, departmentNames, start, end);

  const bars = Array.from({ length: QUESTION_BARS }, (_, bar) => {
    const start = firstDay + bar * DAYS_PER_BAR;
    const end = start + DAYS_PER_BAR;
    return {
      label: rangeLabel(dateOfDay(start, days, now), dateOfDay(end - 1, days, now)),
      queries: windowTotal(daily, start, end),
      ...demand(start, end),
      comparison: `vs previous ${DAYS_PER_BAR} days`,
    };
  });
  const peak = Math.max(...bars.map((bar) => bar.queries), 1);

  return {
    data: bars.map((bar) => ({ ...bar, tier: tierFor(bar.queries / peak) })),
    // Shown in the chart header when no bar is hovered. The queries are the same
    // number as the "Questions asked" card (30 days).
    defaultMetric: {
      queries: sumLastDays(daily, PERIOD_DAYS).toLocaleString(),
      ...demand(firstDay, days),
      comparison: `vs previous ${PERIOD_DAYS} days`,
    },
    range: {
      start: dayFormat.format(dateOfDay(firstDay, days, now)).toUpperCase(),
      end: dayFormat.format(dateOfDay(days - 1, days, now)).toUpperCase(),
    },
  };
}

/**
 * @param {{readyDocuments: {items: import('../../../types').Document[]},
 *          usage: import('../../../types/usage.js').DepartmentMemberUsage[],
 *          users: import('../../../types').User[],
 *          departments: import('../../../types').Department[]}} data  from useAdminDashboard
 * @param {number} [now]  Injectable clock, so results are predictable in checks
 */
export function buildAdminTrends({ readyDocuments, usage, users, departments }, now = Date.now()) {
  const roleByUserId = new Map(users.map((user) => [user.id, user.role]));
  const departmentByUserId = new Map(users.map((user) => [user.id, user.departmentId]));
  const departmentNames = new Map(departments.map((department) => [department.id, department.name]));

  return {
    documentGrowth: buildDocumentGrowth(readyDocuments.items, now),
    activeUsers: buildActiveUsers(usage, roleByUserId),
    questions: buildQuestions(usage, departmentByUserId, departmentNames, now),
  };
}