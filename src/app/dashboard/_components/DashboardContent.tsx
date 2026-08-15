"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { CurrencyDisplay } from "@/components/data/CurrencyDisplay";
import { TrendIndicator } from "@/components/data/TrendIndicator";
import { MOCK_CUSTOMERS, MOCK_INVOICES, MOCK_DUNNING, MOCK_MRR_SNAPSHOTS } from "@/mock/data";
import { formatCurrency, formatCompactNumber } from "@/lib/types";
import {
  Plus,
  Mail,
  Download,
  ArrowUpRight,
  ArrowDownRight,
  Users,
  TrendingUp,
  AlertTriangle,
  CreditCard,
  FileText,
  Percent,
} from "lucide-react";

// Mock subscription status counts
const subscriptionCounts = {
  active: MOCK_CUSTOMERS.filter((c) => c.status === "active").length,
  trial: MOCK_CUSTOMERS.filter((c) => c.status === "trial").length,
  pastDue: MOCK_CUSTOMERS.filter((c) => c.status === "past-due").length,
  churned: MOCK_CUSTOMERS.filter((c) => c.status === "churned").length,
  paused: MOCK_CUSTOMERS.filter((c) => c.status === "paused").length,
};

// Mock recent activity
const recentActivity = [
  { id: 1, type: "new", customer: "Acme Corporation", action: "New subscription", plan: "Enterprise", time: "2 hours ago" },
  { id: 2, type: "upgrade", customer: "Globex Industries", action: "Plan upgrade", plan: "Professional → Enterprise", time: "5 hours ago" },
  { id: 3, type: "downgrade", customer: "Initech LLC", action: "Plan downgrade", plan: "Enterprise → Professional", time: "1 day ago" },
  { id: 4, type: "cancellation", customer: "Cyberdyne Systems", action: "Subscription canceled", plan: "Professional", time: "2 days ago" },
  { id: 5, type: "failed", customer: "Soylent Corp", action: "Payment failed", plan: "Professional", time: "3 days ago" },
];

// Mock at-risk subscriptions
const atRiskSubscriptions = MOCK_CUSTOMERS.filter((c) => c.status === "past-due").slice(0, 3);

export default function DashboardPage() {
  const activeCustomers = MOCK_CUSTOMERS.filter((c) => c.status === "active");
  const totalMRR = activeCustomers.reduce((s, c) => s + c.mrr, 0);
  const totalARR = totalMRR * 12;
  const latestMRR = MOCK_MRR_SNAPSHOTS[MOCK_MRR_SNAPSHOTS.length - 1];
  const previousMRR = MOCK_MRR_SNAPSHOTS[MOCK_MRR_SNAPSHOTS.length - 2];
  const mrrChange = ((latestMRR.mrr - previousMRR.mrr) / previousMRR.mrr) * 100;
  
  const churnRate = 4.2;
  const nrr = 118;
  const outstandingInvoices = MOCK_INVOICES.filter((i) => i.status === "pending" || i.status === "failed")
    .reduce((s, i) => s + i.total, 0);

  const statCards = [
    {
      title: "Monthly Recurring Revenue",
      value: formatCompactNumber(totalMRR),
      description: formatCurrency(totalMRR),
      change: mrrChange,
      compareValue: previousMRR.mrr,
      icon: <TrendingUp className="h-5 w-5 text-primary" />,
      currency: "USD",
    },
    {
      title: "Annual Run Rate",
      value: formatCompactNumber(totalARR),
      description: formatCurrency(totalARR),
      icon: <ArrowUpRight className="h-5 w-5 text-blue-400" />,
      currency: "USD",
    },
    {
      title: "Active Subscriptions",
      value: subscriptionCounts.active.toString(),
      description: `${subscriptionCounts.trial} trials, ${subscriptionCounts.paused} paused`,
      icon: <Users className="h-5 w-5 text-primary" />,
    },
    {
      title: "Churn Rate",
      value: `${churnRate}%`,
      description: "Gross churn this month",
      icon: <ArrowDownRight className="h-5 w-5 text-red-400" />,
      isPercentage: true,
    },
    {
      title: "Net Revenue Retention",
      value: `${nrr}%`,
      description: "Industry benchmark: 120%",
      icon: <Percent className="h-5 w-5 text-primary" />,
      isPercentage: true,
    },
    {
      title: "Outstanding Invoices",
      value: formatCompactNumber(outstandingInvoices),
      description: formatCurrency(outstandingInvoices),
      change: -2.1,
      icon: <CreditCard className="h-5 w-5 text-amber-500" />,
      currency: "USD",
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-screen-2xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Revenue Overview</h1>
          <p className="text-sm text-gray-400 mt-1">
            Fiscal period: <span className="text-gray-300">FY2026 Q3 (Jul–Sep)</span> · USD · Last updated Aug 16, 2026
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Export Report
          </Button>
          <Button variant="primary" size="sm" className="gap-2">
            <Plus className="h-4 w-4" />
            Create Invoice
          </Button>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        {statCards.map((stat) => (
          <Card key={stat.title} className="hover:border-border-muted transition-colors">
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-500 truncate">{stat.title}</p>
                  <p className="text-xl font-mono font-bold text-foreground mt-1 truncate">
                    {stat.value}
                  </p>
                  {stat.description && (
                    <p className="text-xs text-gray-500 mt-0.5 truncate">{stat.description}</p>
                  )}
                  {stat.change !== undefined && (
                    <TrendIndicator
                      value={Math.abs(stat.change)}
                      compareValue={0}
                      size="sm"
                    />
                  )}
                </div>
                <div className="w-8 h-8 rounded-lg bg-surface-muted flex items-center justify-center flex-shrink-0">
                  {stat.icon}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* MRR Trend Chart */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>MRR Trajectory — Last 8 Months</span>
              <TrendIndicator value={mrrChange} compareValue={0} />
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 flex items-end gap-2">
              {MOCK_MRR_SNAPSHOTS.map((snap) => {
                const maxMRR = Math.max(...MOCK_MRR_SNAPSHOTS.map((s) => s.mrr));
                const height = (snap.mrr / maxMRR) * 100;
                return (
                  <div
                    key={snap.period}
                    className="flex-1 flex flex-col items-center gap-1 group cursor-pointer"
                  >
                    <div className="relative w-full">
                      <div
                        className="w-full rounded-t bg-primary/70 hover:bg-primary transition-all tooltip"
                        style={{ height: `${height * 1.5}px`, minHeight: "4px" }}
                        title={`${snap.period}: ${formatCurrency(snap.mrr)}`}
                      />
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1 hidden group-hover:block z-10">
                        <div className="bg-surface-elevated border border-border rounded px-2 py-1 text-xs whitespace-nowrap">
                          {snap.period}: {formatCurrency(snap.mrr)}
                        </div>
                      </div>
                    </div>
                    <span className="text-[10px] text-gray-500">{snap.period.split(" ")[0]}</span>
                  </div>
                );
              })}
            </div>
            
            {/* Chart Legend */}
            <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-border">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-primary"></div>
                <span className="text-xs text-gray-400">MRR</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                <span className="text-xs text-gray-400">New + Expansion</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <span className="text-xs text-gray-400">Contraction + Churn</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* At-Risk Subscriptions */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-amber-500" />
              At-Risk Subscriptions
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {atRiskSubscriptions.map((customer) => (
              <div
                key={customer.id}
                className="flex items-center justify-between p-3 rounded-lg bg-surface-muted border border-border"
              >
                <div>
                  <p className="font-medium text-foreground">{customer.name}</p>
                  <p className="text-xs text-gray-400">{customer.plan} · {customer.days_overdue} days overdue</p>
                </div>
                <div className="text-right">
                  <p className="font-mono font-medium text-amber-500">
                    {formatCurrency(customer.mrr)}
                  </p>
                  <Badge variant="outline" className="text-xs mt-1">
                    Past Due
                  </Badge>
                </div>
              </div>
            ))}
            <Button variant="outline" size="sm" className="w-full mt-4" asChild>
              <a href="/dunning">
                View All At-Risk
                <ArrowUpRight className="h-4 w-4 ml-2" />
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Activity */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-center justify-between py-3 border-b border-border last:border-0"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      activity.type === "new" ? "bg-primary/10" :
                      activity.type === "upgrade" ? "bg-blue-500/10" :
                      activity.type === "downgrade" ? "bg-amber-500/10" :
                      activity.type === "cancellation" ? "bg-red-500/10" :
                      "bg-red-500/10"
                    }`}>
                      {activity.type === "new" && <Plus className="h-4 w-4 text-primary" />}
                      {activity.type === "upgrade" && <ArrowUpRight className="h-4 w-4 text-blue-400" />}
                      {activity.type === "downgrade" && <ArrowDownRight className="h-4 w-4 text-amber-500" />}
                      {activity.type === "cancellation" && <FileText className="h-4 w-4 text-red-400" />}
                      {activity.type === "failed" && <AlertTriangle className="h-4 w-4 text-red-400" />}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{activity.customer}</p>
                      <p className="text-xs text-gray-400">{activity.action}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-mono text-gray-300">{activity.plan}</p>
                    <p className="text-xs text-gray-500">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start gap-3" asChild>
              <a href="/invoices">
                <Plus className="h-4 w-4" />
                Create Invoice
              </a>
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3" asChild>
              <a href="/dunning">
                <Mail className="h-4 w-4" />
                Send Dunning Email
              </a>
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3" asChild>
              <a href="/reports">
                <Download className="h-4 w-4" />
                Export Report
              </a>
            </Button>
            <Button variant="outline" className="w-full justify-start gap-3" asChild>
              <a href="/subscriptions">
                <Users className="h-4 w-4" />
                View Subscriptions
              </a>
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Subscription Status Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>Subscription Status Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {[
              { label: "Active", count: subscriptionCounts.active, color: "bg-primary", textColor: "text-primary" },
              { label: "Trial", count: subscriptionCounts.trial, color: "bg-blue-400", textColor: "text-blue-400" },
              { label: "Past Due", count: subscriptionCounts.pastDue, color: "bg-amber-500", textColor: "text-amber-500" },
              { label: "Churned", count: subscriptionCounts.churned, color: "bg-red-500", textColor: "text-red-400" },
              { label: "Paused", count: subscriptionCounts.paused, color: "bg-gray-500", textColor: "text-gray-400" },
              { label: "Canceled", count: MOCK_CUSTOMERS.filter(c => c.status === "canceled").length, color: "bg-gray-600", textColor: "text-gray-500" },
            ].map((status) => (
              <div key={status.label} className="text-center">
                <div className={`w-12 h-12 rounded-full ${status.color} flex items-center justify-center mx-auto mb-2`}>
                  <span className={`font-mono font-bold text-white`}>{status.count}</span>
                </div>
                <p className={`text-sm font-medium ${status.textColor}`}>{status.label}</p>
                <p className="text-xs text-gray-500">
                  {((status.count / MOCK_CUSTOMERS.length) * 100).toFixed(1)}%
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
