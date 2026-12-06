// Turns the raw data from useAdminDashboard into the three growth charts.
// Every value is calculated here from stored data, never stored.
// MemberUsage.dailyQueries lists are oldest first; the last value is today.

const MONTHS_SHOWN = 5; // bars on the document growth chart
const WEEKS_SHOWN = 4; // bars on the active users chart
const DAYS_PER_WEEK = 7;
const PERIOD_DAYS = 30; // the recent window, and the window before it to compare with
const MAX_DEPARTMENT_BARS = 10;
const DAY_MS = 24 * 60 * 60 * 1000;

// Timestamps are UTC, so months are named in UTC to avoid off-by-one months.
const monthFormat = new Intl.DateTimeFormat("en-US", { month: "short", timeZone: "UTC" });

const total = (values) => values.reduce((sum, value) => sum + value, 0);

// Total of the days in [start, end). A start before the first day counts as the
// first day, so a short list never wraps around from the end.
const windowTotal = (values, start, end) =>
  total(values.slice(Math.max(start, 0), Math.max(end, 0)));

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

// ── Department activity ─────────────────────────────────────────────
// A department's score is the average of two shares:
//   - its share of the questions asked in a window of days, and
//   - its share of the ready documents.
// Both shares add up to 100% over all departments, so the scores do too.
// Questions are a flow (the last 30 days) and documents are a stock (the library
// as it is), so documents are not limited to the 30 days.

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

// Ready documents per department that were uploaded before `before` (a timestamp
// in ms; pass Infinity to count them all).
function documentsByDepartment(documents, before) {
  const counts = new Map();
  for (const doc of documents) {
    if (Date.parse(doc.uploadedAt) >= before) continue;
    counts.set(doc.departmentId, (counts.get(doc.departmentId) ?? 0) + 1);
  }
  return counts;
}

// Each department's two shares and its score, all in whole %. A share is null when
// that kind of activity does not exist at all (nobody asked, or no documents); the
// score then uses the other share alone. The score is null when neither exists.
function departmentScores(departments, questionCounts, documentCounts) {
  const questionTotal = total(departments.map((d) => questionCounts.get(d.id) ?? 0));
  const documentTotal = total(departments.map((d) => documentCounts.get(d.id) ?? 0));

  return new Map(
    departments.map((department) => {
      const questionShare = questionTotal > 0 ? (questionCounts.get(department.id) ?? 0) / questionTotal : null;
      const documentShare = documentTotal > 0 ? (documentCounts.get(department.id) ?? 0) / documentTotal : null;
      const shares = [questionShare, documentShare].filter((share) => share !== null);
      const toPercent = (share) => (share === null ? null : Math.round(share * 100));
      return [
        department.id,
        {
          questionShare: toPercent(questionShare),
          documentShare: toPercent(documentShare),
          score: shares.length === 0 ? null : toPercent(total(shares) / shares.length),
        },
      ];
    }),
  );
}

// One bar per department (up to MAX_DEPARTMENT_BARS), highest score first.
function buildDepartmentActivity(usage, departmentByUserId, departments, documents, now) {
  const days = usage[0]?.dailyQueries.length ?? 0;
  const firstDay = days - PERIOD_DAYS;

  const current = departmentScores(
    departments,
    questionsByDepartment(usage, departmentByUserId, firstDay, days),
    documentsByDepartment(documents, Infinity),
  );
  // The 30 days before: their questions, and the documents that existed then.
  const previous = departmentScores(
    departments,
    questionsByDepartment(usage, departmentByUserId, firstDay - PERIOD_DAYS, firstDay),
    documentsByDepartment(documents, now - PERIOD_DAYS * DAY_MS),
  );

  const ranked = departments
    .map((department) => ({ department, ...current.get(department.id) }))
    .sort((a, b) => (b.score ?? -1) - (a.score ?? -1) || a.department.name.localeCompare(b.department.name))
    .slice(0, MAX_DEPARTMENT_BARS);

  const leader = ranked[0];
  const leaderBefore = leader ? previous.get(leader.department.id) : null;
  const peak = Math.max(...ranked.map((row) => row.score ?? 0), 1);

  return {
    data: ranked.map((row) => ({
      label: row.department.code,
      name: row.department.name,
      score: row.score,
      questionShare: row.questionShare,
      documentShare: row.documentShare,
      tier: tierFor((row.score ?? 0) / peak),
    })),
    // Shown in the chart header when no bar is hovered: the leading department,
    // and how its score moved in points vs the 30 days before.
    defaultMetric: {
      score: leader?.score ?? null,
      name: leader?.department.name ?? null,
      change:
        typeof leader?.score === "number" && typeof leaderBefore?.score === "number"
          ? leader.score - leaderBefore.score
          : null,
      comparison: `vs prior ${PERIOD_DAYS}d`,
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

  return {
    documentGrowth: buildDocumentGrowth(readyDocuments.items, now),
    activeUsers: buildActiveUsers(usage, roleByUserId),
    departmentActivity: buildDepartmentActivity(usage, departmentByUserId, departments, readyDocuments.items, now),
  };
}