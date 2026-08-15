"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CurrencyDisplay } from "@/components/data/CurrencyDisplay";
import { MOCK_MRR_SNAPSHOTS } from "@/mock/data";
import { formatCurrency } from "@/lib/types";
import {
  Download,
  FileText,
  TrendingUp,
  TrendingDown,
  Calendar,
  AlertCircle,
} from "lucide-react";
import { Badge } from "@/components/ui/Badge";

// Mock revenue recognition data
const revenueData = [
  { month: "Jan 2026", recognized: 42500, deferred: 5000, total: 47500 },
  { month: "Feb 2026", recognized: 47800, deferred: 5300, total: 53100 },
  { month: "Mar 2026", recognized: 51200, deferred: 4900, total: 56100 },
  { month: "Apr 2026", recognized: 54900, deferred: 5100, total: 60000 },
  { month: "May 2026", recognized: 58100, deferred: 4800, total: 62900 },
  { month: "Jun 2026", recognized: 61500, deferred: 5200, total: 66700 },
  { month: "Jul 2026", recognized: 64800, deferred: 4600, total: 69400 },
  { month: "Aug 2026", recognized: 67200, deferred: 4900, total: 72100 },
];

const revenueWaterfall = [
  { label: "Beginning Balance", value: 42500 },
  { label: "New Revenue", value: 43800 },
  { label: "Expansion", value: 17300 },
  { label: "Contraction", value: -9300 },
  { label: "Churn", value: -12700 },
  { label: "Ending Balance", value: 67200 },
];

const complianceIndicators = [
  { label: "ASC 606 Compliant", status: "compliant" },
  { label: "Revenue Recognition Policy", status: "compliant" },
  { label: "Deferred Revenue Tracking", status: "compliant" },
  { label: "Audit Trail", status: "warning" },
];

export default function RevenueRecognitionPage() {
  const [selectedPeriod, setSelectedPeriod] = useState("all");

  const totalRecognized = revenueData.reduce((s, r) => s + r.recognized, 0);
  const totalDeferred = revenueData.reduce((s, r) => s + r.deferred, 0);
  const latestMonth = revenueData[revenueData.length - 1];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-screen-2xl mx-auto">
      <SectionHeading
        eyebrow="Revenue Recognition"
        title="Revenue Recognition"
        subtitle="Monthly revenue recognition and deferred revenue tracking"
        action={
          <div className="flex items-center gap-2">
            <select
              value={selectedPeriod}
              onChange={(e) => setSelectedPeriod(e.target.value)}
              className="bg-surface border border-border rounded-md px-3 py-1.5 text-sm text-foreground"
            >
              <option value="all">All Periods</option>
              <option value="q3">Q3 2026</option>
              <option value="q2">Q2 2026</option>
              <option value="q1">Q1 2026</option>
            </select>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Export for Accounting
            </Button>
          </div>
        }
      />

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Total Recognized</p>
                <p className="text-xl font-mono font-bold text-primary">
                  {formatCurrency(totalRecognized).replace("$", "")}K
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Calendar className="h-5 w-5 text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Deferred Revenue</p>
                <p className="text-xl font-mono font-bold text-blue-400">
                  {formatCurrency(totalDeferred).replace("$", "")}K
                </p>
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
                <p className="text-xs text-gray-500">Latest MRR</p>
                <p className="text-xl font-mono font-bold text-emerald-400">
                  {formatCurrency(latestMonth.recognized).replace("$", "")}K
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
                <FileText className="h-5 w-5 text-amber-500" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Total Revenue</p>
                <p className="text-xl font-mono font-bold text-foreground">
                  {formatCurrency(totalRecognized + totalDeferred).replace("$", "")}K
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Recognition Table */}
      <Card>
        <CardHeader>
          <CardTitle>Monthly Revenue Recognition</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {["Period", "Recognized Revenue", "Deferred Revenue", "Total", "MRR"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {revenueData.map((row) => (
                  <tr key={row.month} className="hover:bg-surface-muted/30">
                    <td className="px-4 py-3 font-medium text-foreground">{row.month}</td>
                    <td className="px-4 py-3 font-mono text-primary">
                      {formatCurrency(row.recognized)}
                    </td>
                    <td className="px-4 py-3 font-mono text-blue-400">
                      {formatCurrency(row.deferred)}
                    </td>
                    <td className="px-4 py-3 font-mono font-medium text-foreground">
                      {formatCurrency(row.total)}
                    </td>
                    <td className="px-4 py-3 font-mono text-gray-400">
                      {formatCurrency(row.recognized)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-border font-semibold">
                  <td className="px-4 py-3 text-foreground">Total</td>
                  <td className="px-4 py-3 font-mono text-primary">
                    {formatCurrency(totalRecognized)}
                  </td>
                  <td className="px-4 py-3 font-mono text-blue-400">
                    {formatCurrency(totalDeferred)}
                  </td>
                  <td className="px-4 py-3 font-mono text-foreground">
                    {formatCurrency(totalRecognized + totalDeferred)}
                  </td>
                  <td className="px-4 py-3"></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Waterfall */}
        <Card>
          <CardHeader>
            <CardTitle>Revenue Waterfall</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {revenueWaterfall.map((item, idx) => (
                <div key={item.label} className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-sm text-foreground">{item.label}</span>
                      <span className={`text-sm font-mono ${item.value >= 0 ? "text-emerald-400" : "text-red-400"}`}>
                        {item.value >= 0 ? "+" : ""}{formatCurrency(item.value)}
                      </span>
                    </div>
                    <div className="h-2 bg-surface-muted rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${item.value >= 0 ? "bg-emerald-500" : "bg-red-500"}`}
                        style={{ width: `${Math.min(Math.abs(item.value) / 700, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Compliance Indicators */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              ASC 606 Compliance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {complianceIndicators.map((indicator) => (
                <div key={indicator.label} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <span className="text-sm text-foreground">{indicator.label}</span>
                  <div className="flex items-center gap-2">
                    {indicator.status === "compliant" ? (
                      <span className="flex items-center gap-1 text-xs text-emerald-400">
                        <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
                        Compliant
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 text-xs text-amber-500">
                        <AlertCircle className="h-3 w-3" />
                        Warning
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 rounded-lg bg-amber-500/10 border border-amber-500/20">
              <p className="text-xs text-amber-400">
                <AlertCircle className="h-3 w-3 inline mr-1" />
                Audit trail documentation pending for Q2 2026
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Deferred Revenue Schedule */}
      <Card>
        <CardHeader>
          <CardTitle>Deferred Revenue Schedule</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {["Period", "Deferred Revenue", "Recognition Schedule", "Status"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  { period: "Sep 2026", amount: 4900, schedule: "Monthly", status: "Active" },
                  { period: "Oct 2026", amount: 4600, schedule: "Monthly", status: "Scheduled" },
                  { period: "Nov 2026", amount: 5100, schedule: "Monthly", status: "Scheduled" },
                  { period: "Dec 2026", amount: 4800, schedule: "Monthly", status: "Scheduled" },
                ].map((row) => (
                  <tr key={row.period} className="hover:bg-surface-muted/30">
                    <td className="px-4 py-3 font-medium text-foreground">{row.period}</td>
                    <td className="px-4 py-3 font-mono text-blue-400">
                      {formatCurrency(row.amount)}
                    </td>
                    <td className="px-4 py-3 text-gray-400">{row.schedule}</td>
                    <td className="px-4 py-3">
                      <Badge variant="outline" className="text-xs">
                        {row.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
