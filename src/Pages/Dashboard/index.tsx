import React, { useEffect, useState } from "react";
import { useAppDispatch } from "../../Store/hooks";
import { setHeaderTitle } from "../../Store/Slices/ThemeSlice";
import {
  MoreVertRounded,
  FilterListRounded,
  TrendingUpRounded,
  TrendingDownRounded,
  InsertChartOutlinedRounded,
} from "@mui/icons-material";

const Dashboard: React.FC = () => {
  const dispatch = useAppDispatch();
  const [timeframe, setTimeframe] = useState<"Weekly" | "Monthly" | "Yearly">("Weekly");
  const [productTab, setProductTab] = useState<"Daily Sales" | "Online Sales" | "New Users">("Daily Sales");

  useEffect(() => {
    dispatch(setHeaderTitle("Overview"));
  }, [dispatch]);

  return (
    <div className="space-y-6">
      {/* Overview Top Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-xl sm:text-2xl font-bold text-[var(--text-main)] tracking-tight">
          Overview
        </h2>

        <div className="flex items-center gap-3 self-start sm:self-auto">
          {/* Timeframe selector pills */}
          <div className="inline-flex items-center p-1 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-medium shadow-xs">
            {(["Weekly", "Monthly", "Yearly"] as const).map((period) => (
              <button
                key={period}
                onClick={() => setTimeframe(period)}
                className={`px-3 py-1.5 rounded-lg transition-all ${
                  timeframe === period
                    ? "bg-[var(--color-neutral-100)] text-[var(--text-main)] font-semibold shadow-xs"
                    : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                }`}
              >
                {period}
              </button>
            ))}
          </div>

          {/* Filter button */}
          <button className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-[var(--bg-card)] border border-[var(--border-color)] text-xs font-medium text-[var(--text-main)] hover:bg-[var(--color-neutral-100)] transition-colors shadow-xs">
            <FilterListRounded className="text-sm text-[var(--text-muted)]" />
            <span>Filter</span>
          </button>
        </div>
      </div>

      {/* Top 4 KPI Metrics Grid / Box */}
      <div className="card p-0 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl overflow-hidden shadow-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[var(--border-color)]">
          {/* Total Revenue */}
          <div className="p-6 space-y-2">
            <p className="text-xs font-medium text-[var(--text-muted)]">Total Revenue</p>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold text-[var(--text-main)]">
                $200,45.87
              </span>
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
                <TrendingUpRounded className="text-xs" /> +2.5%
              </span>
            </div>
          </div>

          {/* Active Users */}
          <div className="p-6 space-y-2">
            <p className="text-xs font-medium text-[var(--text-muted)]">Active Users</p>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold text-[var(--text-main)]">
                9,528
              </span>
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
                <TrendingUpRounded className="text-xs" /> +9.5%
              </span>
            </div>
          </div>

          {/* Customer Lifetime Value */}
          <div className="p-6 space-y-2">
            <p className="text-xs font-medium text-[var(--text-muted)]">Customer Lifetime Value</p>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold text-[var(--text-main)]">
                $849.54
              </span>
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-500 dark:bg-rose-950/40 dark:text-rose-400">
                <TrendingDownRounded className="text-xs" /> -1.6%
              </span>
            </div>
          </div>

          {/* Customer Acquisition Cost */}
          <div className="p-6 space-y-2">
            <p className="text-xs font-medium text-[var(--text-muted)]">Customer Acquisition Cost</p>
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-2xl sm:text-3xl font-extrabold text-[var(--text-main)]">
                9,528
              </span>
              <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-emerald-600 dark:bg-emerald-950/40 dark:text-emerald-400">
                <TrendingUpRounded className="text-xs" /> +3.5%
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Middle Row: Churn Rate & User Growth Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Churn Rate Card */}
        <div className="card bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-base font-bold text-[var(--text-main)]">Churn Rate</h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">Downgrade to Free plan</p>
            </div>
            <button className="text-[var(--text-muted)] hover:text-[var(--text-main)] p-1 rounded-lg">
              <MoreVertRounded className="text-base" />
            </button>
          </div>

          <div className="mt-6 flex items-end justify-between gap-4">
            <div>
              <span className="text-2xl font-extrabold text-[var(--text-main)]">4.26%</span>
              <p className="text-xs text-rose-500 font-medium mt-1">0.31% than last Week</p>
            </div>

            {/* Sparkline / Chart placeholder box */}
            <div className="w-48 h-16 rounded-xl bg-[var(--color-neutral-50)] border border-[var(--border-color)] flex items-center justify-center relative overflow-hidden">
              <svg className="absolute inset-0 w-full h-full opacity-40 text-rose-400" viewBox="0 0 100 40" preserveAspectRatio="none">
                <path d="M0 30 Q 25 10, 50 25 T 100 15" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span className="text-xs font-semibold text-[var(--text-muted)] z-10 bg-[var(--bg-card)]/80 px-2 py-0.5 rounded border border-[var(--border-color)]">
                Charts Here
              </span>
            </div>
          </div>
        </div>

        {/* User Growth Card */}
        <div className="card bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-xs flex flex-col justify-between">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-base font-bold text-[var(--text-main)]">User Growth</h3>
              <p className="text-xs text-[var(--text-muted)] mt-0.5">New signups website + mobile</p>
            </div>
            <button className="text-[var(--text-muted)] hover:text-[var(--text-main)] p-1 rounded-lg">
              <MoreVertRounded className="text-base" />
            </button>
          </div>

          <div className="mt-6 flex items-end justify-between gap-4">
            <div>
              <span className="text-2xl font-extrabold text-[var(--text-main)]">3,768</span>
              <p className="text-xs text-emerald-600 font-medium mt-1">+1.85% than last Week</p>
            </div>

            {/* Sparkline / Chart placeholder box */}
            <div className="w-48 h-16 rounded-xl bg-[var(--color-neutral-50)] border border-[var(--border-color)] flex items-center justify-center relative overflow-hidden">
              <svg className="absolute inset-0 w-full h-full opacity-40 text-[var(--color-primary)]" viewBox="0 0 100 40" preserveAspectRatio="none">
                <path d="M0 35 Q 30 20, 60 15 T 100 5" fill="none" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span className="text-xs font-semibold text-[var(--text-muted)] z-10 bg-[var(--bg-card)]/80 px-2 py-0.5 rounded border border-[var(--border-color)]">
                Charts Here
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Grid: Conversion Funnel (2/3) & Product Performance (1/3) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Conversion Funnel Card */}
        <div className="lg:col-span-2 card bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-xs flex flex-col justify-between min-h-[380px]">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[var(--text-main)]">Conversion Funnel</h3>
              <button className="text-[var(--text-muted)] hover:text-[var(--text-main)] p-1 rounded-lg">
                <MoreVertRounded className="text-base" />
              </button>
            </div>

            {/* Legend badges */}
            <div className="flex flex-wrap items-center gap-4 mt-4 text-xs font-medium text-[var(--text-muted)]">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-primary)] inline-block" />
                <span>Ad Impression</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-400 inline-block" />
                <span>Website Session</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-300 inline-block" />
                <span>App Download</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-indigo-100 dark:bg-indigo-900 inline-block" />
                <span>New Users</span>
              </div>
            </div>
          </div>

          {/* Chart Placeholder Box */}
          <div className="mt-6 flex-1 min-h-[220px] rounded-xl bg-[var(--color-neutral-50)] border border-[var(--border-color)] flex flex-col items-center justify-center relative p-6 group">
            {/* Visual background simulation bar columns */}
            <div className="absolute inset-[20px] flex items-end justify-between opacity-20 pointer-events-none px-4">
              {[60, 80, 75, 90, 45, 65, 85, 70].map((h, i) => (
                <div key={i} className="w-8 flex flex-col gap-1 items-center">
                  <div style={{ height: `${h}%` }} className="w-full rounded-t bg-[var(--color-primary)]" />
                </div>
              ))}
            </div>

            {/* Centered Charts Here Box */}
            <div className="z-10 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl px-6 py-4 shadow-sm flex items-center gap-3 text-center">
              <InsertChartOutlinedRounded className="text-[var(--color-primary)] text-2xl" />
              <div>
                <p className="text-sm font-bold text-[var(--text-main)]">Charts Here</p>
                <p className="text-xs text-[var(--text-muted)]">Conversion Funnel Visual Container</p>
              </div>
            </div>
          </div>
        </div>

        {/* Product Performance Card */}
        <div className="card bg-[var(--bg-card)] border border-[var(--border-color)] rounded-2xl p-6 shadow-xs flex flex-col justify-between min-h-[380px]">
          <div>
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-[var(--text-main)]">Product Performance</h3>
              <button className="text-[var(--text-muted)] hover:text-[var(--text-main)] p-1 rounded-lg">
                <MoreVertRounded className="text-base" />
              </button>
            </div>

            {/* Product Performance Tabs */}
            <div className="inline-flex items-center p-1 rounded-xl bg-[var(--color-neutral-50)] border border-[var(--border-color)] text-xs font-medium mt-4 w-full justify-between">
              {(["Daily Sales", "Online Sales", "New Users"] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setProductTab(tab)}
                  className={`px-2.5 py-1.5 rounded-lg transition-all text-center text-[11px] ${
                    productTab === tab
                      ? "bg-[var(--bg-card)] text-[var(--text-main)] font-semibold shadow-xs"
                      : "text-[var(--text-muted)] hover:text-[var(--text-main)]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 gap-4 mt-5 pt-4 border-t border-[var(--border-color)]">
              <div>
                <p className="text-[11px] text-[var(--text-muted)]">Digital Product</p>
                <p className="text-base font-bold text-[var(--text-main)] mt-0.5 flex items-center gap-1">
                  <span className="text-emerald-500 text-xs">↑</span> 790
                </p>
              </div>
              <div>
                <p className="text-[11px] text-[var(--text-muted)]">Physical Product</p>
                <p className="text-base font-bold text-[var(--text-main)] mt-0.5 flex items-center gap-1">
                  <span className="text-rose-500 text-xs">↓</span> 572
                </p>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-[var(--border-color)] flex items-center justify-between">
              <div>
                <p className="text-[11px] text-[var(--text-muted)]">Average Daily Sales</p>
                <p className="text-lg font-extrabold text-[var(--text-main)]">$2,950</p>
              </div>
              <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full">
                +0.52%
              </span>
            </div>
          </div>

          {/* Bar Chart Placeholder Box */}
          <div className="mt-5 h-36 rounded-xl bg-[var(--color-neutral-50)] border border-[var(--border-color)] flex items-center justify-center relative overflow-hidden p-4">
            <div className="z-10 bg-[var(--bg-card)] border border-[var(--border-color)] rounded-xl px-4 py-2.5 shadow-sm flex items-center gap-2 text-center">
              <InsertChartOutlinedRounded className="text-[var(--color-primary)] text-xl" />
              <span className="text-xs font-bold text-[var(--text-main)]">Charts Here</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
