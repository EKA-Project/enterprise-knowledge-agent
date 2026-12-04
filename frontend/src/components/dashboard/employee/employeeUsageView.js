import { sumLastDays, sumPreviousDays } from "../../../utils/usageTotals.js";

// Turns the signed-in employee's daily usage series into the values the
// employee dashboard shows. Everything is calculated from the daily counts;
// nothing here is stored or typed in. Series are oldest first, last = today.

// Days shown in the velocity chart.
export const VELOCITY_DAYS = 14;

/**
 * Percent change from `previous` to `current`.
 * Returns null when there is no earlier data, so no percentage is invented.
 * @param {number} current
 * @param {number} previous
 * @returns {number | null}
 */
export function percentChange(current, previous) {
  if (previous === 0) return null;
  return ((current - previous) / previous) * 100;
}

/**
 * Data for LineAreaChart: questions asked per day over the last `days` days,
 * compared with the same number of days right before them.
 * @param {number[]} dailyQueries
 * @param {number} [days]
 */
export function buildVelocityChartData(dailyQueries, days = VELOCITY_DAYS) {
  const total = sumLastDays(dailyQueries, days);
  const change = percentChange(total, sumPreviousDays(dailyQueries, days));
  const isUp = change === null || change >= 0;

  return {
    title: `${days}-Day Activity Velocity`,
    trend: isUp ? "up" : "down",
    badgeIcon: change === null ? "" : isUp ? "↗" : "↘",
    badgeText:
      change === null
        ? "No earlier data"
        : `${isUp ? "+" : ""}${change.toFixed(1)}% vs previous ${days} days`,
    legendLabel: "Queries / Day",
    unit: "queries",
    subtext: `Questions you asked over the last ${days} days • ${total} in total`,
    values: dailyQueries.slice(-days),
  };
}