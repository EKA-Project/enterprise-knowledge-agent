// Totals over per-day question counts (MemberUsage.dailyQueries). Every list is
// oldest first and the last value is today. Shared by the manager and admin
// dashboards: the totals are always calculated from the daily counts, never stored.

/**
 * Total queries over the most recent `days` days.
 * @param {number[]} dailyQueries  Oldest first; the last value is today
 * @param {number} days
 */
export function sumLastDays(dailyQueries, days) {
  return dailyQueries.slice(-days).reduce((total, count) => total + count, 0);
}

/**
 * A group's queries per day: every member's daily count added up.
 * Same order as the inputs (oldest first, the last value is today).
 * @param {{dailyQueries: number[]}[]} members
 * @returns {number[]}
 */
export function sumDailyQueries(members) {
  const days = members[0]?.dailyQueries.length ?? 0;
  return Array.from({ length: days }, (_, day) =>
    members.reduce((total, member) => total + (member.dailyQueries[day] ?? 0), 0),
  );
}

/**
 * Total queries in the `days` days BEFORE the most recent `days` days: the
 * "previous period" that growth is measured against.
 * @param {number[]} dailyQueries  Oldest first; the last value is today
 * @param {number} days
 */
export function sumPreviousDays(dailyQueries, days) {
  return dailyQueries
    .slice(-2 * days, -days)
    .reduce((total, count) => total + count, 0);
}