"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { MOCK_MRR_SNAPSHOTS } from "@/mock/data";
import { formatCurrency, formatCompactNumber } from "@/lib/types";
import { Download, RefreshCw } from "lucide-react";

export default function ReportsPage() {
  const latest = MOCK_MRR_SNAPSHOTS[MOCK_MRR_SNAPSHOTS.length - 1];
  const previous = MOCK_MRR_SNAPSHOTS[MOCK_MRR_SNAPSHOTS.length - 2];
  const mrrChange = latest && previous
    ? ((latest.mrr - previous.mrr) / previous.mrr) * 100
    : 0;

  const totalNewMRR = MOCK_MRR_SNAPSHOTS.reduce((s, m) => s + m.new_mrr, 0);
  const totalExpansion = MOCK_MRR_SNAPSHOTS.reduce((s, m) => s + m.expansion_mrr, 0);
  const totalContraction = Math.abs(MOCK_MRR_SNAPSHOTS.reduce((s, m) => s + m.contraction_mrr, 0));
  const totalChurned = Math.abs(MOCK_MRR_SNAPSHOTS.reduce((s, m) => s + m.churned_mrr, 0));

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-screen-2xl mx-auto">
      <SectionHeading
        eyebrow="Revenue Analytics"
        title="MRR & Revenue Reports"
        subtitle="Monthly recurring revenue breakdown across the last 8 months"
        action={
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" className="gap-2">
              <RefreshCw className="h-4 w-4" />
              Refresh
            </Button>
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
          <CardContent className="p-5">
            <p className="text-xs text-gray-500 uppercase tracking-wider">Current MRR</p>
            <p className="text-3xl font-mono font-bold text-primary mt-2">
              {latest ? formatCompactNumber(latest.mrr) : "—"}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {formatCurrency(latest?.mrr || 0)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-xs text-gray-500 uppercase tracking-wider">Projected ARR</p>
            <p className="text-3xl font-mono font-bold text-blue-400 mt-2">
              {latest ? formatCompactNumber(latest.arr) : "—"}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {formatCurrency(latest?.arr || 0)}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-xs text-gray-500 uppercase tracking-wider">MoM Growth</p>
            <p className={`text-3xl font-mono font-bold mt-2 ${mrrChange >= 0 ? "text-emerald-400" : "text-red-400"}`}>
              {mrrChange >= 0 ? "+" : ""}{mrrChange.toFixed(1)}%
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {formatCurrency(latest?.net_change || 0)} net change
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-5">
            <p className="text-xs text-gray-500 uppercase tracking-wider">Net Revenue Retention</p>
            <p className="text-3xl font-mono font-bold text-primary mt-2">118%</p>
            <p className="text-xs text-gray-500 mt-1">
              Industry benchmark: 120%
            </p>
          </CardContent>
        </Card>
      </div>

      {/* MRR Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>MRR Breakdown — Rolling 8 Months</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {["Period", "MRR", "ARR", "New", "Expansion", "Contraction", "Churned", "Net Change"].map((h) => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wider">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {MOCK_MRR_SNAPSHOTS.map((snap) => (
                  <tr key={snap.period} className="hover:bg-surface-muted/30">
                    <td className="px-4 py-3 font-medium text-foreground">{snap.period}</td>
                    <td className="px-4 py-3 font-mono text-primary">{formatCurrency(snap.mrr)}</td>
                    <td className="px-4 py-3 font-mono text-blue-400">{formatCurrency(snap.arr)}</td>
                    <td className="px-4 py-3 font-mono text-emerald-400">+{formatCurrency(snap.new_mrr)}</td>
                    <td className="px-4 py-3 font-mono text-emerald-400">+{formatCurrency(snap.expansion_mrr)}</td>
                    <td className="px-4 py-3 font-mono text-amber-400">{formatCurrency(snap.contraction_mrr)}</td>
                    <td className="px-4 py-3 font-mono text-red-400">{formatCurrency(snap.churned_mrr)}</td>
                    <td className="px-4 py-3 font-mono font-semibold text-foreground">{formatCurrency(snap.net_change)}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t-2 border-border bg-surface-muted/50 font-semibold">
                  <td className="px-4 py-3 text-foreground">Totals</td>
                  <td className="px-4 py-3 font-mono text-foreground">—</td>
                  <td className="px-4 py-3 font-mono text-foreground">—</td>
                  <td className="px-4 py-3 font-mono text-emerald-400">+{formatCurrency(totalNewMRR)}</td>
                  <td className="px-4 py-3 font-mono text-emerald-400">+{formatCurrency(totalExpansion)}</td>
                  <td className="px-4 py-3 font-mono text-amber-400">−{formatCurrency(totalContraction)}</td>
                  <td className="px-4 py-3 font-mono text-red-400">−{formatCurrency(totalChurned)}</td>
                  <td className="px-4 py-3 font-mono text-primary">
                    +{formatCurrency(MOCK_MRR_SNAPSHOTS.reduce((s, m) => s + m.net_change, 0))}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
