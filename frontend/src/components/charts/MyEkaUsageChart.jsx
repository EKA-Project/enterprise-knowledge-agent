import { useState } from "react";

// Color configuration for categories using high-contrast tones (Violet / Cyan / Coral)
const USAGE_METRIC_COLORS = {
  questions: {
    label: "Questions",
    color: "#0f172a", // Rose / Vivid Coral
  },
  documents: {
    label: "Documents",
    color: "#0284c7", // Bright Cyan / Aqua
  },
  searches: {
    label: "Searches",
    color: "#38bdf8", // Indigo / Violet
  },
};

// One fixed 7-day window. data: { subtext, totalText, trendText, maxValue,
// data: [{ label, questions, documents, searches }] }, built by the page.
function MyEkaUsageChart({ data: rangeData }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  return (
    <section
      className="rounded-[18px] border border-(--border-subtle) bg-(--bg-surface) p-[1.5rem_1.65rem] shadow-(--shadow-sm)"
      onMouseLeave={() => setHoveredIndex(null)}
    >
      {/* Header */}
      <div>
        <div className="flex items-center justify-between">
          <div>
            <h3 className="font-serif text-[1.2rem] font-bold text-(--text-primary)">
              My EKA Usage ⭐
            </h3>

            <p className="mt-1 text-[0.78rem] text-(--text-muted)">
              {rangeData.subtext}
            </p>
          </div>

          <span className="rounded-full border border-(--border-subtle) bg-(--bg-surface-subtle) px-[0.65rem] py-[0.2rem] font-mono text-[0.6rem] font-semibold text-(--text-muted)">
            Last 7 days
          </span>
        </div>

        {/* Legend */}
        <div className="mt-[0.85rem] flex items-center gap-[1.1rem] border-b border-(--border-subtle) pb-2 font-sans text-[0.76rem]">
          {Object.entries(USAGE_METRIC_COLORS).map(([key, item]) => (
            <div
              key={key}
              className="flex items-center gap-2 text-(--text-secondary)"
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{ backgroundColor: item.color }}
              />
              {item.label}
            </div>
          ))}
        </div>
      </div>

      {/* Stacked Bar Chart */}
      <div className="mt-8 flex h-40 w-full items-end justify-between gap-[0.65rem] border-b border-(--border-subtle) px-1 pb-[0.4rem] pt-2">
        {rangeData.data.map((item, index) => {
          const total = item.questions + item.documents + item.searches;
          const barHeight = (total / rangeData.maxValue) * 100;
          const isSelected = hoveredIndex === index;

          return (
            <div
              key={item.label}
              className="flex h-full flex-1 cursor-pointer flex-col items-center justify-end"
              onMouseEnter={() => setHoveredIndex(index)}
            >
              {/* Total label */}
              <span className="mb-1 whitespace-nowrap font-mono text-[0.64rem] font-bold text-(--text-primary)">
                {total}
              </span>

              {/* Stacked segment container */}
              <div
                className="w-full max-w-6.5 overflow-hidden rounded-[8px_8px_0_0] transition-all duration-200"
                style={{
                  height: `${barHeight}%`,
                  opacity:
                    hoveredIndex === null
                      ? index === rangeData.data.length - 1
                        ? 1
                        : 0.85
                      : isSelected
                        ? 1
                        : 0.35,
                  filter: isSelected
                    ? `drop-shadow(0 4px 12px ${USAGE_METRIC_COLORS.questions.color}55)`
                    : "none",
                }}
              >
                {/* Searches segment */}
                <div
                  style={{
                    backgroundColor: USAGE_METRIC_COLORS.searches.color,
                    height: `${(item.searches / total) * 100}%`,
                  }}
                  title={`Searches: ${item.searches}`}
                />

                {/* Documents segment */}
                <div
                  style={{
                    backgroundColor: USAGE_METRIC_COLORS.documents.color,
                    height: `${(item.documents / total) * 100}%`,
                  }}
                  title={`Documents: ${item.documents}`}
                />

                {/* Questions segment */}
                <div
                  style={{
                    backgroundColor: USAGE_METRIC_COLORS.questions.color,
                    height: `${(item.questions / total) * 100}%`,
                  }}
                  title={`Questions: ${item.questions}`}
                />
              </div>

              {/* Date / label */}
              <span className="mt-[0.2rem] whitespace-nowrap font-sans text-[0.65rem] font-semibold text-(--text-muted)">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Footer / Summary line */}
      <div
        className={`mt-6 flex items-center justify-between gap-4 font-sans text-[0.74rem] transition-colors duration-150 ${
          hoveredIndex !== null ? "text-(--primary)" : "text-(--text-muted)"
        }`}
      >
        <span>
          {hoveredIndex !== null ? (
            <>
              <strong>{rangeData.data[hoveredIndex].label}:</strong>{" "}
              {rangeData.data[hoveredIndex].questions} Questions •{" "}
              {rangeData.data[hoveredIndex].documents} Docs •{" "}
              {rangeData.data[hoveredIndex].searches} Searches
            </>
          ) : (
            rangeData.totalText
          )}
        </span>

        {rangeData.trendText && (
          <span className="shrink-0 font-semibold text-(--primary)">
            {rangeData.trendText}
          </span>
        )}
      </div>
    </section>
  );
}

export default MyEkaUsageChart;
