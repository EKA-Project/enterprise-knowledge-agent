import { Link } from "react-router-dom";
import PageHero from "../../common/PageHero.jsx";
import MetricCard from "../shared/MetricCard.jsx";
import StorageMetric from "../shared/StorageMetric.jsx";

import AdminRecentQuestions from "./AdminRecentQuestions.jsx";
import AdminKnowledgeActivity from "./AdminKnowledgeActivity.jsx";
import PinnedDocumentsPanel from "../shared/PinnedDocumentsPanel.jsx";
import AdminGrowthTrends from "./AdminGrowthTrends.jsx";

import pageMetadata from "../../../config/pageMetadata.js";
import useAdminDashboard from "../../../hooks/useAdminDashboard.js";
import { formatGreeting, formatHeroDate } from "../../../utils/greeting.js";
import { buildAdminMetrics, STORAGE_LABEL } from "./adminMetrics.js";
import { buildAdminTrends } from "./adminTrends.js";
import { BrainCircuit } from "lucide-react";
function AdminOverview() {
  // ─────────────────────────────────────────────
  // Page metadata
  // ─────────────────────────────────────────────

  const hero = pageMetadata.dashboard.admin;

  // One request for everything the cards need (see useAdminDashboard). While it
  // loads or after it failed, data is null and the cards show "—".
  const { data, error, reload } = useAdminDashboard();
  const metrics = buildAdminMetrics(data);
  const trends = data ? buildAdminTrends(data) : null;

  // ─────────────────────────────────────────────
  // Render
  // ─────────────────────────────────────────────

  return (
    <div className="min-h-full">
      {/* ─────────────────────────────────────────
          Hero section
      ───────────────────────────────────────── */}
      <PageHero
        eyebrow={formatHeroDate()}
        title={data ? formatGreeting(data.user.name) : "Welcome back."}
        description={hero.description}
        status={
          <span className="flex items-center gap-2">
            <BrainCircuit
              size={15}
              strokeWidth={1.8}
              className="text-sky-600"
            />
            {hero.status}
          </span>
        }
      />

      {/* ─────────────────────────────────────────
          Overview metrics
      ───────────────────────────────────────── */}

      {error && (
        <div className="mt-6 flex items-center justify-between gap-4 rounded-2xl border border-(--border-medium) bg-(--bg-surface) px-5 py-3 shadow-(--shadow-sm)">
          <p className="text-[0.85rem] text-(--text-secondary)">
            Could not load the dashboard numbers.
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
        {metrics.map((metric) => {
          // Storage metric uses custom content.
          if (metric.label === STORAGE_LABEL) {
            return (
              <MetricCard
                key={metric.label}
                label={metric.label}
                icon={metric.icon}
                iconColor={metric.iconColor}
              >
                <StorageMetric
                  usedBytes={data?.storage.usedBytes ?? null}
                  quotaBytes={data?.storage.quotaBytes ?? null}
                />
              </MetricCard>
            );
          }

          // Standard metric card.
          return (
            <MetricCard
              key={metric.label}
              label={metric.label}
              value={metric.value}
              supportingText={metric.supportingText}
              supportingType={metric.supportingType}
              icon={metric.icon}
              iconColor={metric.iconColor}
            />
          );
        })}
      </div>

      {/* ─────────────────────────────────────────
          Recent questions & knowledge activity
      ───────────────────────────────────────── */}

      <div className="mt-8 grid grid-cols-[1.4fr_1fr] gap-6">
        {/* Recent questions */}
        <div>
          <div className="mb-4 flex items-baseline justify-between">
            <h2 className="font-serif text-[1.25rem] font-bold text-(--text-primary)">
              Recent questions
            </h2>

            <Link
              to="/ask-eka/history"
              className="cursor-pointer text-[0.78rem]! font-semibold text-(--primary) transition-colors hover:underline"
            >
              View all ›
            </Link>
          </div>

          <AdminRecentQuestions />
        </div>

        {/* Knowledge activity */}
        <div>
          <div className="mb-4 flex items-baseline justify-between">
            <h2 className="font-serif text-[1.25rem] font-bold text-(--text-primary)">
              Knowledge activity
            </h2>

            <Link
              to="/documents"
              className="cursor-pointer text-[0.78rem]! font-semibold text-(--primary) transition-colors hover:underline"
            >
              All documents ›
            </Link>
          </div>

          <AdminKnowledgeActivity
            items={data?.activity ?? null}
            failed={Boolean(error)}
          />
        </div>
      </div>

      {/* ─────────────────────────────────────────
          Pinned documents
      ───────────────────────────────────────── */}

      <PinnedDocumentsPanel layout="grid" className="mt-6" />

      {/* ─────────────────────────────────────────
          Growth trends
      ───────────────────────────────────────── */}

      <AdminGrowthTrends trends={trends} failed={Boolean(error)} />
    </div>
  );
}

export default AdminOverview;
