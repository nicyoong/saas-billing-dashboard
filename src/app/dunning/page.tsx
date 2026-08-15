"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DataTable } from "@/components/data/DataTable";
import { Button } from "@/components/ui/Button";
import { CurrencyDisplay } from "@/components/data/CurrencyDisplay";
import { MOCK_DUNNING } from "@/mock/data";
import { formatDate, DUNNING_STAGE_LABELS } from "@/lib/types";
import type { DunningRecord } from "@/lib/types";
import {
  RefreshCw,
  Mail,
  Phone,
  FileText,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  XCircle,
} from "lucide-react";

export default function DunningPage() {
  const [filter, setFilter] = useState<string>("all");

  const totalAtRisk = MOCK_DUNNING.reduce((s, d) => s + d.amount, 0);
  const totalRecovered = 2400;
  const recoveryRate = ((totalRecovered / (totalAtRisk + totalRecovered)) * 100).toFixed(1);

  const filtered = MOCK_DUNNING.filter((d) => {
    if (filter === "all") return true;
    return d.stage.includes(filter);
  });

  const columns = [
    {
      key: "customer_name",
      header: "Customer",
      sortable: true,
    },
    {
      key: "plan",
      header: "Plan",
      sortable: true,
    },
    {
      key: "amount",
      header: "Amount",
      sortable: true,
      render: (v: unknown) => <CurrencyDisplay amount={v as number} />,
    },
    {
      key: "currency",
      header: "Currency",
      render: (v: unknown) => (
        <span className="text-xs text-gray-400 font-mono">{String(v)}</span>
      ),
    },
    {
      key: "stage",
      header: "Dunning Stage",
      sortable: true,
      render: (v: unknown) => (
        <Badge className="bg-amber-500/10 text-amber-400 border border-amber-500/20 capitalize">
          {DUNNING_STAGE_LABELS[v as keyof typeof DUNNING_STAGE_LABELS] || String(v)}
        </Badge>
      ),
    },
    {
      key: "failed_at",
      header: "Failed Date",
      sortable: true,
      render: (v: unknown) => formatDate(v as string),
    },
    {
      key: "next_retry_date",
      header: "Next Retry",
      render: (v: unknown) => v ? formatDate(v as string) : <span className="text-gray-500">—</span>,
    },
    {
      key: "last_error",
      header: "Error Reason",
      render: (v: unknown) => (
        <span className="text-xs text-gray-400 max-w-[200px] truncate" title={String(v)}>
          {String(v)}
        </span>
      ),
    },
    {
      key: "attempts",
      header: "Attempts",
      sortable: true,
      render: (v: unknown) => {
        const n = v as number;
        return (
          <span className={`text-xs font-mono ${n >= 3 ? "text-red-400" : "text-gray-400"}`}>
            {n}/3
          </span>
        );
      },
    },
    {
      key: "actions",
      header: "Actions",
      render: (_: unknown, row: DunningRecord) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0" aria-label={`Send email to ${row.customer_name}`}>
            <Mail className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0" aria-label={`Call ${row.customer_name}`}>
            <Phone className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0" aria-label={`View ${row.customer_name}`}>
            <FileText className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-screen-2xl mx-auto">
      <SectionHeading
        eyebrow="Payment Recovery"
        title="Dunning Campaigns"
        subtitle={`${MOCK_DUNNING.length} active dunning records`}
        action={
          <Button variant="primary" size="sm">
            <RefreshCw className="h-4 w-4" />
            Retry All Failed
          </Button>
        }
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
              <AlertTriangle className="h-5 w-5 text-red-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Total At-Risk Revenue</p>
              <p className="text-2xl font-mono font-bold text-red-400">
                ${totalAtRisk.toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
              <TrendingUp className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Total Recovered</p>
              <p className="text-2xl font-mono font-bold text-primary">
                ${totalRecovered.toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Mail className="h-5 w-5 text-blue-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Pending Dunning Emails</p>
              <p className="text-2xl font-mono font-bold text-blue-400">
                {MOCK_DUNNING.filter((d) => d.stage.includes("email")).length}
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-emerald-500/10 flex items-center justify-center">
              <CheckCircle className="h-5 w-5 text-emerald-400" />
            </div>
            <div>
              <p className="text-xs text-gray-500">Recovery Rate</p>
              <p className="text-2xl font-mono font-bold text-emerald-400">
                {recoveryRate}%
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-400">Filter by stage:</span>
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="bg-surface border border-border rounded-md px-3 py-1.5 text-sm text-foreground"
          >
            <option value="all">All Stages</option>
            <option value="failed">Failed Payment</option>
            <option value="email">Email Sent</option>
            <option value="suspended">Account Suspended</option>
          </select>
        </div>
        <div className="flex-1" />
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <FileText className="h-4 w-4" />
            Export At-Risk List
          </Button>
        </div>
      </div>

      {/* Dunning Workflow Visualization */}
      <Card>
        <CardHeader>
          <CardTitle>Dunning Workflow</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 bg-surface-muted rounded-lg">
            <div className="flex items-center gap-4">
              <div className="text-center">
                <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-2">
                  <XCircle className="h-5 w-5 text-red-400" />
                </div>
                <p className="text-xs text-gray-400">Day 0</p>
                <p className="text-xs font-medium text-foreground">Payment Failed</p>
              </div>
              <div className="h-0.5 w-16 bg-border"></div>
              <div className="text-center">
                <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-2">
                  <Mail className="h-5 w-5 text-amber-400" />
                </div>
                <p className="text-xs text-gray-400">Day 1</p>
                <p className="text-xs font-medium text-foreground">Email 1</p>
              </div>
              <div className="h-0.5 w-16 bg-border"></div>
              <div className="text-center">
                <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-2">
                  <Mail className="h-5 w-5 text-amber-400" />
                </div>
                <p className="text-xs text-gray-400">Day 3</p>
                <p className="text-xs font-medium text-foreground">Email 2</p>
              </div>
              <div className="h-0.5 w-16 bg-border"></div>
              <div className="text-center">
                <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center mx-auto mb-2">
                  <Mail className="h-5 w-5 text-amber-400" />
                </div>
                <p className="text-xs text-gray-400">Day 7</p>
                <p className="text-xs font-medium text-foreground">Email 3</p>
              </div>
              <div className="h-0.5 w-16 bg-border"></div>
              <div className="text-center">
                <div className="w-10 h-10 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-2">
                  <AlertTriangle className="h-5 w-5 text-red-400" />
                </div>
                <p className="text-xs text-gray-400">Day 14</p>
                <p className="text-xs font-medium text-foreground">Suspend Account</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <DataTable<DunningRecord>
        data={filtered}
        columns={columns}
        searchKey="customer_name"
        pageSize={10}
      />
    </div>
  );
}
