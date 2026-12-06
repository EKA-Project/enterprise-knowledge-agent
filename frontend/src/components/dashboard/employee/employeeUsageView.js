import { sumLastDays, sumPreviousDays } from "../../../utils/usageTotals.js";

// Turns the signed-in employee's daily usage series into the values the
// employee dashboard shows. Everything is calculated from the daily counts;
// nothing here is stored or typed in. Series are oldest first, last = today.

// The dashboard looks at one fixed window: the last 7 days, compared with the
// 7 days before. Every card and chart on this page uses it.
export const DASHBOARD_DAYS = 7;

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
export function buildVelocityChartData(dailyQueries, days = DASHBOARD_DAYS) {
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

const weekdayFormatter = new Intl.DateTimeFormat("en-US", { weekday: "short" });

/**
 * Data for MyEkaUsageChart: one stacked bar per day for the last 7 days
 * (questions, documents opened, searches), oldest first, the last bar "Today".
 * The trend compares all three added together with the 7 days before.
 * @param {{dailyQueries: number[], dailyDocumentsOpened: number[], dailySearches: number[]}} usage
 * @param {number} [days]
 */
export function buildUsageChartData(usage, days = DASHBOARD_DAYS) {
  const questions = usage.dailyQueries.slice(-days);
  const documents = usage.dailyDocumentsOpened.slice(-days);
  const searches = usage.dailySearches.slice(-days);

  const bars = questions.map((count, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (days - 1 - index));
    return {
      label: index === days - 1 ? "Today" : weekdayFormatter.format(date),
      questions: count,
      documents: documents[index],
      searches: searches[index],
    };
  });

  const sum = (list) => list.reduce((total, n) => total + n, 0);

  const combined = usage.dailyQueries.map(
    (n, day) => n + usage.dailyDocumentsOpened[day] + usage.dailySearches[day],
  );
  const change = percentChange(
    sumLastDays(combined, days),
    sumPreviousDays(combined, days),
  );
  const busiestDay = Math.max(...bars.map((b) => b.questions + b.documents + b.searches));

  return {
    subtext: `Your activity over the last ${days} days`,
    totalText: `Total Activity: ${sum(questions)} Questions • ${sum(documents)} Docs • ${sum(searches)} Searches`,
    trendText:
      change === null
        ? ""
        : `${change >= 0 ? "+" : ""}${change.toFixed(1)}% vs previous ${days} days`,
    // Headroom above the tallest bar, so its total label fits inside the chart
    maxValue: Math.max(1, Math.ceil(busiestDay * 1.15)),
    data: bars,
  };
}