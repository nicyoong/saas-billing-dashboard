"use client";

import { StatCard } from "@/components/data/StatCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { SubscriptionStatusBadge } from "@/components/ui/Badge";
import { DataTable } from "@/components/data/DataTable";
import { CohortHeatmap } from "@/components/data/CohortHeatmap";
import {
  ArrowUpRight,
  DollarSign,
  Activity,
  TrendingDown,
  ShieldAlert,
} from "lucide-react";
import {
  MOCK_CUSTOMERS,
  MOCK_INVOICES,
  MOCK_DUNNING,
  MOCK_MRR_SNAPSHOTS,
  MOCK_COHORTS,
} from "@/mock/data";
import type { Customer } from "@/lib/types";
import { formatCurrency, formatCompactNumber } from "@/lib/types";

export default function DashboardContent() {
  const activeCustomers = MOCK_CUSTOMERS.filter((c) => c.status === "active");
  const totalMRR = activeCustomers.reduce((s, c) => s + c.mrr, 0);
  const totalARR = totalMRR * 12;
  const pastDueCount = MOCK_CUSTOMERS.filter((c) => c.status === "past-due").length;
  const churnedCount = MOCK_CUSTOMERS.filter((c) => c.status === "churned").length;
  const failedInvoices = MOCK_INVOICES.filter((i) => i.status === "failed").length;
  const failedAmount = MOCK_INVOICES.filter((i) => i.status === "failed").reduce((s, i) => s + i.total, 0);
  const churnRate = 4.2;
  const lastMRR = MOCK_MRR_SNAPSHOTS[MOCK_MRR_SNAPSHOTS.length - 2]?.mrr || 0;
  const mrrChangePercent = lastMRR > 0 ? ((totalMRR - lastMRR) / lastMRR) * 100 : 0;

  const recentCustomers = MOCK_CUSTOMERS.slice(0, 5);

  const customerColumns = [
    { key: "name", header: "Customer", sortable: true },
    { key: "company", header: "Company", sortable: true },
    { key: "plan", header: "Plan", sortable: true },
    {
      key: "mrr",
      header: "MRR",
      sortable: true,
      render: (v: unknown) => formatCurrency(v as number),
    },
    {
      key: "status",
      header: "Status",
      render: (v: unknown) => <SubscriptionStatusBadge status={v as any} />,
    },
    {
      key: "lifetime_value",
      header: "LTV",
      sortable: true,
      render: (v: unknown) => formatCurrency(v as number),
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-screen-2xl mx-auto">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Revenue Overview</h1>
          <p className="text-sm text-gray-400 mt-1">
            Fiscal period: <span className="text-gray-300">FY2026 Q3 (Jul–Sep)</span> · Last updated Aug 15, 2026 at 9:42 AM UTC
          </p>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">MRR trend:</span>
          <span className={`text-sm font-mono font-medium ${mrrChangePercent >= 0 ? "text-emerald-400" : "text-red-400"}`}>
            {mrrChangePercent >= 0 ? "+" : ""}{mrrChangePercent.toFixed(1)}%
          </span>
          <span className="text-xs text-gray-500">vs last month</span>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          title="Monthly Recurring Revenue"
          value={totalMRR.toString()}
          compareValue={lastMRR}
          description="from $64,800 last month"
          icon={<DollarSign className="h-5 w-5 text-primary" />}
          currency="USD"
        />
        <StatCard
          title="Annual Run Rate"
          value={totalARR.toString()}
          description="projected based on current MRR"
          icon={<Activity className="h-5 w-5 text-blue-400" />}
          currency="USD"
        />
        <StatCard
          title="Churn Rate"
          value={churnRate.toString()}
          description="gross churn · target &lt;5%"
          icon={<TrendingDown className="h-5 w-5 text-red-400" />}
          currency="USD"
          compact
        />
        <StatCard
          title="At-Risk Revenue"
          value={pastDueCount.toString()}
          compareValue={3}
          description={`${formatCompactNumber(failedAmount)} in failed invoices`}
          icon={<ShieldAlert className="h-5 w-5 text-amber-500" />}
          currency="USD"
        />
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* MRR trend mini-chart area */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>MRR Trajectory — Last 8 Months</span>
              <span className={`text-sm font-mono ${mrrChangePercent >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                {mrrChangePercent >= 0 ? "↑" : "↓"} {formatCompactNumber(totalMRR)}
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-52 flex items-end gap-2">
              {MOCK_MRR_SNAPSHOTS.map((snap) => {
                const maxMRR = Math.max(...MOCK_MRR_SNAPSHOTS.map((s) => s.mrr));
                const height = (snap.mrr / maxMRR) * 100;
                return (
                  <div
                    key={snap.period}
                    className="flex-1 flex flex-col items-center gap-1"
                  >
                    <span className="text-[10px] font-mono text-gray-400">
                      {formatCompactNumber(snap.mrr)}
                    </span>
                    <div
                      className="w-full rounded-t bg-primary/70 hover:bg-primary transition-colors cursor-pointer"
                      style={{ height: `${height * 1.5}px`, minHeight: "4px" }}
                      title={`${snap.period}: ${formatCurrency(snap.mrr)}`}
                    />
                    <span className="text-[10px] text-gray-500">
                      {snap.period.split(" ")[0]}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Dunning at a glance */}
        <Card>
          <CardHeader>
            <CardTitle>Dunning Pipeline</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {MOCK_DUNNING.map((d) => (
              <div
                key={d.id}
                className="flex items-center justify-between py-2 border-b border-border last:border-0"
              >
                <div>
                  <p className="text-sm font-medium text-foreground">{d.customer_name}</p>
                  <p className="text-xs text-gray-500">{d.plan} · {d.amount} {d.currency}</p>
                </div>
                <span className="text-xs text-amber-500 font-mono">{d.stage.replace("-", " ")}</span>
              </div>
            ))}
            <div className="pt-2">
              <p className="text-xs text-gray-500">
                Total at-risk: <span className="font-mono text-foreground">{formatCurrency(failedAmount)}</span>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Cohort heatmap */}
      <Card>
        <CardHeader>
          <CardTitle>Customer Retention Cohort Heatmap</CardTitle>
          <p className="text-sm text-gray-400">
            Percentage of cohort retained per month since signup
          </p>
        </CardHeader>
        <CardContent>
          <CohortHeatmap data={MOCK_COHORTS} />
        </CardContent>
      </Card>

      {/* Recent customers table */}
      <SectionHeading
        eyebrow="Customer Overview"
        title="Recent Subscriptions"
        subtitle="Latest customer records across all plans"
        action={
          <a
            href="/subscriptions"
            className="text-sm text-primary hover:text-primary-dark flex items-center gap-1 transition-colors"
          >
            View all <ArrowUpRight className="h-3 w-3" />
          </a>
        }
      />
      <DataTable<Customer>
        data={recentCustomers}
        columns={customerColumns as any}
        searchKey="name"
        pageSize={5}
      />
    </div>
  );
}
