import { useState } from "react";

/**
 * ============================================================
 * QUESTIONS CHART
 * ============================================================
 *
 * Displays how many questions were asked over the last 30 days,
 * and which department asked the most.
 *
 * Features:
 * - Big number: the busiest department's share of all department
 *   questions, with its name and how that share moved in points
 *   (the whole 30 days vs the 30 before; a hovered bar vs the 3
 *   days before it)
 * - 4-tier green bars (each bar has a `tier` from 1 to 4)
 * - Hover: active bar turns dark pine with a glow,
 *   all other bars dim to 45% opacity
 * - Leaving the chart resets everything
 *
 * Nothing is typed here: the data is built by
 * dashboard/admin/adminTrends.js.
 *
 * Props:
 *   data           [{ label, queries, share, departmentName, change,
 *                    comparison, tier }], one per bar. label is a date range
 *                  ("Nov 28–30"), queries the questions asked in it, share the
 *                  busiest department's % of them (null when nobody asked),
 *                  change that share's move in points vs the period before
 *                  (null when there is nothing to compare with), comparison
 *                  the text that says what it is compared with, tier 1 to 4
 *                  the bar colour.
 *   defaultMetric  { queries, share, departmentName, change, comparison } shown
 *                  when nothing is hovered. queries is already formatted ("1,501").
 *   range          { start, end } the date labels under the chart.
 */

/*
 * Bar colors by tier.
 * 1 = Soft Mint, 2 = Medium Sage, 3 = Forest Green, 4 = Deep Emerald
 */
const TIER_COLORS = {
  1: "#a4cbb7",
  2: "#6ca88b",
  3: "#588b70",
  4: "#3d7a5d",
};

const ACTIVE_BAR_COLOR = "#163830";

// "+2 pts vs previous 30 days", or a note when there is nothing to compare with.
function formatChange(change, comparison) {
  if (typeof change !== "number") return "no earlier data";
  if (change === 0) return `no change ${comparison}`;
  return `${change > 0 ? "+" : ""}${change} pts ${comparison}`;
}

function QuestionsAnsweredChart({ data = [], defaultMetric, range }) {
  // Index of the bar currently hovered (null = none).
  const [hoveredIndex, setHoveredIndex] = useState(null);

  /*
   * Largest bar value, so every bar scales proportionally.
   */
  const maxValue = Math.max(...data.map((item) => item.queries), 1);

  const hoveredItem = hoveredIndex !== null ? data[hoveredIndex] : null;

  // What the header shows: the hovered bar, or the whole 30 days.
  const shown = hoveredItem ?? defaultMetric;
  const hasShare = typeof shown.share === "number";

  const queryText = hoveredItem
    ? `${hoveredItem.label}: ${hoveredItem.queries} queries`
    : `${defaultMetric.queries} queries`;

  return (
    <div onMouseLeave={() => setHoveredIndex(null)}>
      {/* ======================================================
          METRIC HEADER

          The big number, and next to it three short lines that
          never wrap. On a narrow card the lines drop under the
          number instead of squeezing it.
          ====================================================== */}
      <div className="mt-3 flex flex-wrap items-end gap-x-3 gap-y-1">
        {/* Busiest department's share */}
        <div
          className="flex items-baseline gap-1"
          title="Share of all department questions asked by the busiest department"
        >
          <span className="mt-4 font-serif text-[50px] font-bold leading-none text-[#14352b]">
            {hasShare ? shown.share : "—"}
          </span>

          {hasShare && (
            <span className="font-serif text-[14px] font-medium text-[#3f6d57]">
              %
            </span>
          )}
        </div>

        <div className="min-w-0 pb-1 font-mono text-[11px] leading-snug">
          {/* Which department, and how its share moved */}
          <p className="max-w-[210px] truncate font-semibold text-[#163830]">
            {shown.departmentName
              ? `from ${shown.departmentName}`
              : "no questions in this period"}
          </p>

          <p className="whitespace-nowrap font-normal text-[#527363]">
            {formatChange(shown.change, shown.comparison)}
          </p>

          {/* Queries (dark + bold on hover) */}
          <p
            className={`whitespace-nowrap transition-colors duration-200 ${
              hoveredItem
                ? "font-bold text-[#163830]"
                : "font-normal text-[#527363]"
            }`}
          >
            {queryText}
          </p>
        </div>
      </div>

      {/* ======================================================
          ACTIVITY BAR CHART
          ====================================================== */}
      <div className="mt-3">
        <div className="flex h-[120px] items-end gap-[10px] border-b-[1.2px] border-[#b8d7c7] px-2">
          {data.map((item, index) => {
            const height = (item.queries / maxValue) * 65;

            const isHovered = index === hoveredIndex;
            const isDimmed = hoveredIndex !== null && !isHovered;

            return (
              <div
                key={item.label}
                className="relative flex h-full flex-1 cursor-pointer items-end justify-center"
                onMouseEnter={() => setHoveredIndex(index)}
              >
                {/* Floating share above the active bar */}
                {isHovered && (
                  <span
                    className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-semibold text-[#163830]"
                    style={{ bottom: `calc(${height}% + 7px)` }}
                  >
                    {typeof item.share === "number" ? `${item.share}%` : "—"}
                  </span>
                )}

                {/* Bar */}
                <div
                  className="w-full max-w-[23px] rounded-t-[5px] transition-all duration-200"
                  style={{
                    height: `${height}%`,
                    backgroundColor: isHovered
                      ? ACTIVE_BAR_COLOR
                      : TIER_COLORS[item.tier],
                    opacity: isDimmed ? 0.45 : 1,
                    filter: isHovered
                      ? "drop-shadow(0 4px 10px rgba(22, 56, 48, 0.35))"
                      : "none",
                  }}
                />
              </div>
            );
          })}
        </div>

        {/* ======================================================
            DATE RANGE
            ====================================================== */}
        <div className="mt-3 flex items-center justify-between">
          <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#527363]">
            {range.start}
          </span>

          <span className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#527363]">
            {range.end}
          </span>
        </div>
      </div>
    </div>
  );
}

export default QuestionsAnsweredChart;