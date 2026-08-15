"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CurrencyDisplay } from "@/components/data/CurrencyDisplay";
import { MOCK_CUSTOMERS } from "@/mock/data";
import { formatCurrency, formatCompactNumber } from "@/lib/types";
import {
  Download,
  TrendingDown,
  Users,
  AlertTriangle,
  Mail,
  TrendingUp,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";

// Mock churn data
const churnData = {
  churnRate: 4.2,
  churnRateChange: -0.5,
  mrrLost: 2499,
  customersChurned: 3,
  winBackRate: 12.5,
};

const churnReasons = [
  { reason: "Price too high", count: 5, percentage: 35 },
  { reason: "Missing features", count: 4, percentage: 28 },
  { reason: "Poor support", count: 3, percentage: 21 },
  { reason: "Switched competitor", count: 2, percentage: 14 },
  { reason: "Other", count: 1, percentage: 2 },
];

const churnedCustomers = MOCK_CUSTOMERS.filter((c) => c.status === "churned");

export default function ChurnAnalysisPage() {
  const [dateRange, setDateRange] = useState("last-30-days");

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-screen-2xl mx-auto">
      <SectionHeading
        eyebrow="Churn Analysis"
        title="Customer Churn"
        subtitle="Analyze churn patterns and retention metrics"
        action={
          <div className="flex items-center gap-2">
            <select
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
              className="bg-surface border border-border rounded-md px-3 py-1.5 text-sm text-foreground"
            >
              <option value="last-7-days">Last 7 days</option>
              <option value="last-30-days">Last 30 days</option>
              <option value="last-90-days">Last 90 days</option>
              <option value="this-year">This year</option>
            </select>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Export Report
            </Button>
          </div>
        }
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                <TrendingDown className="h-5 w-5 text-red-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Churn Rate</p>
                <p className="text-2xl font-mono font-bold text-red-400">
                  {churnData.churnRate}%
                </p>
                <p className="text-xs text-emerald-400">
                  ↓ {churnData.churnRateChange}% vs last month
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                <Users className="h-5 w-5 text-red-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Customers Churned</p>
                <p className="text-2xl font-mono font-bold text-red-400">
                  {churnData.customersChurned}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                <TrendingDown className="h-5 w-5 text-red-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500">MRR Lost</p>
                <p className="text-2xl font-mono font-bold text-red-400">
                  {formatCompactNumber(churnData.mrrLost)}
                </p>
                <p className="text-xs text-gray-500">{formatCurrency(churnData.mrrLost)}</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-emerald-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Win-Back Rate</p>
                <p className="text-2xl font-mono font-bold text-emerald-400">
                  {churnData.winBackRate}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Churn by Reason */}
        <Card>
          <CardHeader>
            <CardTitle>Churn by Reason</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {churnReasons.map((item) => (
                <div key={item.reason} className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-foreground">{item.reason}</span>
                      <span className="text-sm text-gray-400">{item.count} ({item.percentage}%)</span>
                    </div>
                    <div className="h-2 bg-surface-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-red-500 rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Churn Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Churn Rate Trend (Last 12 Months)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-48 flex items-end gap-2">
              {[5.2, 4.8, 5.1, 4.9, 4.7, 4.5, 4.3, 4.6, 4.4, 4.3, 4.2, 4.2].map((rate, idx) => {
                const maxRate = 6;
                const height = (rate / maxRate) * 100;
                return (
                  <div
                    key={idx}
                    className="flex-1 flex flex-col items-center gap-1"
                  >
                    <div
                      className="w-full rounded-t bg-red-500/70 hover:bg-red-500 transition-colors"
                      style={{ height: `${height * 1.5}px`, minHeight: "4px" }}
                      title={`Month ${idx + 1}: ${rate}%`}
                    />
                    <span className="text-[10px] text-gray-500">
                      {["J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D"][idx]}
                    </span>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Churned Customers Table */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="h-5 w-5 text-red-400" />
            Churned Customers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {["Customer", "Plan", "MRR Lost", "Churn Date", "Reason", "Win-Back Status"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {churnedCustomers.map((customer) => (
                  <tr key={customer.id} className="hover:bg-surface-muted/30">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-surface-muted flex items-center justify-center text-xs font-mono font-bold text-red-400">
                          {customer.name.slice(0, 2).toUpperCase()}
                        </div>
                        <div>
                          <p className="font-medium text-foreground">{customer.name}</p>
                          <p className="text-xs text-gray-500">{customer.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-foreground">{customer.plan}</td>
                    <td className="px-4 py-3 font-mono text-red-400">
                      {formatCurrency(customer.mrr)}
                    </td>
                    <td className="px-4 py-3 text-gray-400">
                      {new Date(customer.created_at).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </td>
                    <td className="px-4 py-3 text-gray-400">Price sensitive</td>
                    <td className="px-4 py-3">
                      <Badge variant="outline" className="text-gray-400">
                        Not contacted
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Win-Back Campaign */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Mail className="h-5 w-5 text-primary" />
            Win-Back Campaign
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-lg bg-surface-muted">
              <p className="text-xs text-gray-500">Eligible Customers</p>
              <p className="text-2xl font-mono font-bold text-foreground mt-1">
                {churnedCustomers.length}
              </p>
            </div>
            <div className="p-4 rounded-lg bg-surface-muted">
              <p className="text-xs text-gray-500">Emails Sent</p>
              <p className="text-2xl font-mono font-bold text-primary mt-1">0</p>
            </div>
            <div className="p-4 rounded-lg bg-surface-muted">
              <p className="text-xs text-gray-500">Response Rate</p>
              <p className="text-2xl font-mono font-bold text-emerald-400 mt-1">—</p>
            </div>
          </div>
          <div className="mt-4 flex gap-2">
            <Button variant="primary" size="sm">
              Send Win-Back Email
            </Button>
            <Button variant="outline" size="sm">
              View Campaign Results
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
