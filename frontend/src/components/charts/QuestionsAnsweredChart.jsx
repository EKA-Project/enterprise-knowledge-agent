import { useState } from "react";

/**
 * ============================================================
 * QUESTIONS ANSWERED CHART
 * ============================================================
 *
 * Displays question-answer activity over time.
 *
 * Features:
 * - Share of members active + total query count
 * - Status badge
 * - 4-tier green bars (each bar has a `tier` from 1 to 4)
 * - Hover: active bar turns dark pine with a glow,
 *   all other bars dim to 45% opacity
 * - Leaving the chart resets everything
 *
 * The data is kept separate from the visual structure so it
 * can later be replaced with backend/API data.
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

/*
 * Props (built by dashboard/admin/adminTrends.js, nothing is typed here):
 *   data           [{ label, queries, activeShare, tier }], one item per bar.
 *                  label is a date range ("Nov 28–30"), queries the questions
 *                  asked in it, activeShare the % of members who asked at least
 *                  one question in it, tier 1 to 4 picks the bar colour.
 *   defaultMetric  { activeShare, queries, change } shown when nothing is
 *                  hovered. queries is already formatted ("4,820"); change is
 *                  the % vs the previous 30 days, or null if it cannot be
 *                  calculated.
 *   range          { start, end } the date labels under the chart.
 */

function QuestionsAnsweredChart({ data = [], defaultMetric, range }) {
  // Index of the bar currently hovered (null = none).
  const [hoveredIndex, setHoveredIndex] = useState(null);

  /*
   * Largest bar value, so every bar scales proportionally.
   */
  const maxValue = Math.max(...data.map((item) => item.queries), 1);

  const hoveredItem = hoveredIndex !== null ? data[hoveredIndex] : null;

  const displayedActiveShare = hoveredItem
    ? hoveredItem.activeShare
    : defaultMetric.activeShare;

  const displayedQueryText = hoveredItem
    ? `${hoveredItem.label}: ${hoveredItem.queries} queries`
    : `${defaultMetric.queries} queries`;

  return (
    <div onMouseLeave={() => setHoveredIndex(null)}>
      {/* ======================================================
          METRIC HEADER
          ====================================================== */}
      <div className="mt-3 flex items-start justify-between">
        <div className="flex items-baseline gap-2">
          {/* Answer percentage */}
          <span className="mt-4 font-serif  text-[50px] font-bold leading-none text-[#14352b]">
            {displayedActiveShare}
          </span>

          {/* Percent symbol */}
          <span className="font-serif text-[14px] font-medium text-[#3f6d57]">
            % active
          </span>

          {/* Query info: muted when idle, dark + bold on hover */}
          <span
            className={`ml-1 whitespace-nowrap font-mono text-[11px] transition-colors duration-200 ${
              hoveredItem
                ? "font-bold text-[#163830]"
                : "font-normal text-[#527363]"
            }`}
          >
            ({displayedQueryText})
          </span>
        </div>

        {/* Questions vs the previous 30 days (hidden when it cannot be calculated) */}
        {typeof defaultMetric.change === "number" && (
          <span
            title="Questions asked, compared with the previous 30 days"
            className="rounded-full bg-[#d6eae0] px-4 py-1.5 text-[11px] font-semibold text-[#254a39]"
          >
            {defaultMetric.change >= 0 ? "+" : ""}
            {defaultMetric.change}% vs prior
          </span>
        )}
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
                {/* Floating value above the active bar */}
                {isHovered && (
                  <span
                    className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-semibold text-[#163830]"
                    style={{ bottom: `calc(${height}% + 7px)` }}
                  >
                    {item.activeShare}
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
