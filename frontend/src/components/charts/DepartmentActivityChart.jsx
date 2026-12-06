import { useState } from "react";

/**
 * ============================================================
 * DEPARTMENT ACTIVITY CHART
 * ============================================================
 *
 * One bar per department. A department's score is the average of
 * its share of the questions asked in the last 30 days and its
 * share of the ready documents, so the scores add up to about 100%.
 *
 * Features:
 * - Big number: the leading department's score and name. Idle: how
 *   that score moved in points vs the 30 days before. Hovering a
 *   bar: that department's score, name and the two shares.
 * - 4-tier green bars (each bar has a `tier` from 1 to 4)
 * - Hover: active bar turns dark pine with a glow, all other bars
 *   dim to 45% opacity. Leaving the chart resets everything.
 *
 * Nothing is typed here: the data is built by
 * dashboard/admin/adminTrends.js.
 *
 * Props:
 *   data           [{ label, name, score, questionShare, documentShare, tier }],
 *                  one per bar, highest score first. label is the department
 *                  code, score the average of the two shares in whole % (null
 *                  when there is no activity at all), questionShare and
 *                  documentShare the two shares in whole % (null when that
 *                  kind of activity does not exist), tier 1 to 4 the bar colour.
 *   defaultMetric  { score, name, change, comparison } shown when nothing is
 *                  hovered. change is the leader's move in points vs the period
 *                  before (null when there is nothing to compare with),
 *                  comparison says what it is compared with ("vs prior 30d").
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

// "+2 pts vs prior 30d", or a note when there is nothing to compare with.
function formatChange(change, comparison) {
  if (typeof change !== "number") return "no earlier data";
  if (change === 0) return `no change ${comparison}`;
  return `${change > 0 ? "+" : ""}${change} pts ${comparison}`;
}

// "47%" or "—" when that share does not exist.
const formatShare = (share) => (typeof share === "number" ? `${share}%` : "—");

function DepartmentActivityChart({ data = [], defaultMetric }) {
  // Index of the bar currently hovered (null = none).
  const [hoveredIndex, setHoveredIndex] = useState(null);

  // Largest score, so every bar scales proportionally.
  const maxScore = Math.max(...data.map((item) => item.score ?? 0), 1);

  const hoveredItem = hoveredIndex !== null ? data[hoveredIndex] : null;

  // What the header shows: the hovered department, or the leader.
  const shown = hoveredItem ?? defaultMetric;
  const hasScore = typeof shown.score === "number";

  if (data.length === 0) {
    return <p className="mt-8 text-[12px] text-(--text-muted)">No departments yet.</p>;
  }

  return (
    <div onMouseLeave={() => setHoveredIndex(null)}>
      {/* ======================================================
          METRIC HEADER

          The big number, and next to it two short lines. On a
          narrow card the lines drop under the number instead of
          squeezing it.
          ====================================================== */}
      <div className="mt-3 flex flex-wrap items-end gap-x-3 gap-y-1">
        <div
          className="flex items-baseline gap-1"
          title="Average of the department's share of the questions asked (30 days) and its share of the ready documents"
        >
          <span className="mt-4 font-serif text-[50px] font-bold leading-none text-[#14352b]">
            {hasScore ? shown.score : "—"}
          </span>

          {hasScore && (
            <span className="font-serif text-[14px] font-medium text-[#3f6d57]">
              %
            </span>
          )}
        </div>

        <div className="min-w-0 pb-1 font-mono text-[11px] leading-snug">
          {/* The department behind the big number */}
          <p className="truncate font-semibold text-[#163830]">
            {shown.name ?? "No activity yet"}
          </p>

          {/* Idle: how the score moved. Hovering: where it comes from. */}
          <p className="truncate font-normal text-[#527363]">
            {hoveredItem
              ? `${formatShare(hoveredItem.questionShare)} of questions · ${formatShare(hoveredItem.documentShare)} of docs`
              : `of activity · ${formatChange(defaultMetric.change, defaultMetric.comparison)}`}
          </p>
        </div>
      </div>

      {/* ======================================================
          BARS AND DEPARTMENT CODES
          ====================================================== */}
      <div className="mt-3">
        <div className="flex h-[120px] items-end gap-[10px] border-b-[1.2px] border-[#b8d7c7] px-2">
          {data.map((item, index) => {
            const height = ((item.score ?? 0) / maxScore) * 65;

            const isHovered = index === hoveredIndex;
            const isDimmed = hoveredIndex !== null && !isHovered;

            return (
              <div
                key={item.label}
                title={`${item.name}: ${formatShare(item.score)}`}
                className="relative flex h-full flex-1 cursor-pointer items-end justify-center"
                onMouseEnter={() => setHoveredIndex(index)}
              >
                {/* Floating score above the active bar */}
                {isHovered && (
                  <span
                    className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap text-[11px] font-semibold text-[#163830]"
                    style={{ bottom: `calc(${height}% + 7px)` }}
                  >
                    {formatShare(item.score)}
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

        {/* Department codes: same gap and padding as the bars, so each sits under its bar */}
        <div className="mt-2 flex gap-[10px] px-2">
          {data.map((item, index) => (
            <span
              key={item.label}
              className={`flex-1 truncate text-center font-mono text-[9px] font-medium tracking-[0.04em] transition-colors duration-200 ${
                index === hoveredIndex ? "font-bold text-[#163830]" : "text-[#527363]"
              }`}
            >
              {item.label}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default DepartmentActivityChart;