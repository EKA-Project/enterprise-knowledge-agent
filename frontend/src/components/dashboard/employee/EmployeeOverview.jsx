import { Link } from "react-router-dom";

import PageHero from "../../common/PageHero.jsx";

import MetricCard from "../shared/MetricCard.jsx";
import pageMetadata from "../../../config/pageMetadata.js";

import { semanticSearches } from "./employeeDashboardData.js";
import { buildTopicsChartData } from "./employeeTopics.jsx";
import useEmployeeDashboard from "../../../hooks/useEmployeeDashboard.js";
import { formatGreeting } from "../../../utils/greeting.js";
import { buildEmployeeMetrics } from "./employeeMetrics.js";
import {
  buildUsageChartData,
  buildVelocityChartData,
} from "./employeeUsageView.js";
import LineAreaChart from "../../charts/LineAreaChart.jsx";
import MyEkaUsageChart from "../../charts/MyEkaUsageChart.jsx";
import RankedBarList from "../../charts/RankedBarList.jsx";

import PinnedDocumentsPanel from "../shared/PinnedDocumentsPanel.jsx";
import BookmarkedDocumentsPanel from "../shared/BookmarkedDocumentsPanel.jsx";
import SemanticSearchSuggestions from "./SemanticSearchSuggestions.jsx";
import EmployeeFaqCard from "./EmployeeFaqCard.jsx";

function EmployeeOverview() {
  // ─────────────────────────────────────────────
  // Page metadata
  // ─────────────────────────────────────────────

  const hero = pageMetadata.dashboard.employee;

  // One request for the signed-in employee's own numbers (see
  // useEmployeeDashboard). While it loads or after it failed, data is null and
  // the cards show "—".
  const { data, error, reload } = useEmployeeDashboard();
  const metrics = buildEmployeeMetrics(data);

  // ─────────────────────────────────────────────
  // Render
  // ─────────────────────────────────────────────

  return (
    <div className="min-h-full">
      {/* ─────────────────────────────────────────
          Hero section
      ───────────────────────────────────────── */}
      <PageHero
        eyebrow={hero.eyebrow}
        title={data ? formatGreeting(data.user.name) : "Welcome back."}
        description={hero.description}
        status={hero.status}
      />
      {/* ─────────────────────────────────────────
          Overview metrics
      ───────────────────────────────────────── */}
      {error && (
        <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-(--border-medium) bg-(--bg-surface) px-5 py-3 shadow-(--shadow-sm)">
          <p className="text-[0.85rem] text-(--text-secondary)">
            Could not load your dashboard numbers.
          </p>
          <button
            type="button"
            onClick={reload}
            className="cursor-pointer text-[0.85rem] font-semibold text-(--primary) hover:underline"
          >
            Try again
          </button>
        </div>
      )}

      <div className="mt-6 grid grid-cols-4 gap-5">
        {metrics.map((metric) => (
          <MetricCard
            key={metric.label}
            label={metric.label}
            value={metric.value}
            supportingText={metric.supportingText}
            supportingType={metric.supportingType}
            icon={metric.icon}
            iconColor={metric.iconColor}
          />
        ))}
      </div>
      {/* ─────────────────────────────────────────
          Velocity Graph
      ───────────────────────────────────────── */}
      <div className="mt-6">
        {data ? (
          <LineAreaChart
            data={buildVelocityChartData(data.usage.dailyQueries)}
          />
        ) : (
          // LineAreaChart cannot draw an empty list of values, so while the data
          // loads (or failed) this keeps the space. h-64 is an estimate of the
          // chart's height: adjust it if the page jumps when the data arrives.
          <div
            aria-hidden="true"
            className="h-64 rounded-[18px] border border-(--border-subtle) bg-(--bg-surface) shadow-(--shadow-sm)"
          />
        )}
      </div>
      {/* ─────────────────────────────────────────
          Usage  Graph
      ───────────────────────────────────────── */}
      <div className="mt-6 grid grid-cols-[1.15fr_1fr] gap-6 max-[900px]:grid-cols-1">
        {data ? (
          <MyEkaUsageChart data={buildUsageChartData(data.usage)} />
        ) : (
          // Keeps the space while the data loads. h-72 is an estimate of the
          // chart's height: adjust it if the page jumps when the data arrives.
          <div
            aria-hidden="true"
            className="h-72 rounded-[18px] border border-(--border-subtle) bg-(--bg-surface) shadow-(--shadow-sm)"
          />
        )}

        {data ? (
          <RankedBarList data={buildTopicsChartData(data.topics)} />
        ) : (
          <div
            aria-hidden="true"
            className="h-72 rounded-[18px] border border-(--border-subtle) bg-(--bg-surface) shadow-(--shadow-sm)"
          />
        )}
      </div>
      <div className="mt-6 grid grid-cols-2 gap-6 max-[900px]:grid-cols-1">
        <PinnedDocumentsPanel />

        <BookmarkedDocumentsPanel />
      </div>

      {/* Recent Searches & Frequently Asked Questions */}
      <div className="mt-6 grid grid-cols-2 gap-6 max-[900px]:grid-cols-1">
        <SemanticSearchSuggestions data={semanticSearches} />
        <EmployeeFaqCard />
      </div>
    </div>
  );
}

export default EmployeeOverview;
