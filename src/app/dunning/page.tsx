"use client";

import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DataTable } from "@/components/data/DataTable";
import { Button } from "@/components/ui/Button";
import { CurrencyDisplay } from "@/components/data/CurrencyDisplay";
import { MOCK_DUNNING } from "@/mock/data";
import { formatDate, DUNNING_STAGE_LABELS } from "@/lib/types";
import type { DunningRecord } from "@/lib/types";
import { RefreshCw } from "lucide-react";

export default function DunningPage() {
  const totalAtRisk = MOCK_DUNNING.reduce((s, d) => s + d.amount, 0);

  const columns: any[] = [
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
      render: (v: unknown) =>
        v ? formatDate(v as string) : <span className="text-gray-500">—</span>,
    },
    {
      key: "last_error",
      header: "Error Reason",
      render: (v: unknown) => (
        <span
          className="text-xs text-gray-400 max-w-[200px] truncate block"
          title={String(v)}
        >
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
          <span
            className={`text-xs font-mono ${
              n >= 3 ? "text-red-400" : "text-gray-400"
            }`}
          >
            {n}/3
          </span>
        );
      },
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

      {/* Summary cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
              <svg
                className="h-5 w-5 text-red-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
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
            <div className="w-10 h-10 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <svg
                className="h-5 w-5 text-amber-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Pending Dunning Emails</p>
              <p className="text-2xl font-mono font-bold text-amber-400">
                {
                  MOCK_DUNNING.filter((d) => d.stage.includes("email")).length
                }
              </p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <svg
                className="h-5 w-5 text-blue-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                />
              </svg>
            </div>
            <div>
              <p className="text-xs text-gray-500">Suspended Accounts</p>
              <p className="text-2xl font-mono font-bold text-blue-400">
                {
                  MOCK_DUNNING.filter(
                    (d) => d.stage === "account-suspended"
                  ).length
                }
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Table */}
      <DataTable<DunningRecord>
        data={MOCK_DUNNING}
        columns={columns}
        searchKey="customer_name"
        pageSize={10}
      />
    </div>
  );
}
