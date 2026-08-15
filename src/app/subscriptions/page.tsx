"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardContent } from "@/components/ui/Card";
import { SubscriptionStatusBadge } from "@/components/ui/Badge";
import { DataTable } from "@/components/data/DataTable";
import { Button } from "@/components/ui/Button";
import { CurrencyDisplay } from "@/components/data/CurrencyDisplay";
import { MOCK_CUSTOMERS } from "@/mock/data";
import { formatCurrency } from "@/lib/types";
import type { Customer, SubscriptionStatus } from "@/lib/types";
import { Download, Plus } from "lucide-react";
import { Input } from "@/components/ui/Input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";

export default function SubscriptionsPage() {
  const [filter, setFilter] = useState<SubscriptionStatus | "all">("all");
  const [search, setSearch] = useState("");

  const filtered = MOCK_CUSTOMERS.filter((c) => {
    const matchesFilter = filter === "all" || c.status === filter;
    const matchesSearch =
      !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.company.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const stats = {
    total: MOCK_CUSTOMERS.length,
    active: MOCK_CUSTOMERS.filter((c) => c.status === "active").length,
    trial: MOCK_CUSTOMERS.filter((c) => c.status === "trial").length,
    pastDue: MOCK_CUSTOMERS.filter((c) => c.status === "past-due").length,
    churned: MOCK_CUSTOMERS.filter((c) => c.status === "churned").length,
    paused: MOCK_CUSTOMERS.filter((c) => c.status === "paused").length,
  };

  const columns: any[] = [
    {
      key: "name",
      header: "Customer Name",
      sortable: true,
      render: (v: unknown, row: unknown) => {
        const r = row as Customer;
        return (
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-surface-muted flex items-center justify-center text-xs font-mono font-bold text-primary">
              {r.name.slice(0, 2).toUpperCase()}
            </div>
            <div>
              <p className="font-medium text-foreground">{String(v)}</p>
              <p className="text-xs text-gray-500 font-mono">{r.email}</p>
            </div>
          </div>
        );
      },
    },
    {
      key: "company",
      header: "Company",
      sortable: true,
    },
    {
      key: "plan",
      header: "Plan",
      sortable: true,
    },
    {
      key: "mrr",
      header: "MRR",
      sortable: true,
      render: (v: unknown) => <CurrencyDisplay amount={v as number} />,
    },
    {
      key: "lifetime_value",
      header: "LTV",
      sortable: true,
      render: (v: unknown) => <CurrencyDisplay amount={v as number} />,
    },
    {
      key: "status",
      header: "Status",
      render: (v: unknown) => (
        <SubscriptionStatusBadge status={v as SubscriptionStatus} />
      ),
    },
    {
      key: "days_overdue",
      header: "Days Overdue",
      sortable: true,
      render: (v: unknown) => {
        if (!v) return null;
        return (
          <span className="text-xs px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
            {String(v)}d
          </span>
        );
      },
    },
    {
      key: "payment_method",
      header: "Payment Method",
      render: (v: unknown) => (
        <span className="text-xs text-gray-400 font-mono">{String(v)}</span>
      ),
    },
    {
      key: "next_billing_date",
      header: "Next Billing",
      sortable: true,
      render: (v: unknown) =>
        v
          ? new Date(v as string).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
            })
          : "—",
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-screen-2xl mx-auto">
      <SectionHeading
        eyebrow="Subscription Management"
        title="Subscriptions"
        subtitle={`${stats.total} total subscriptions`}
        action={
          <Button variant="primary" size="sm">
            <Plus className="h-4 w-4" />
            Add Subscription
          </Button>
        }
      />

      {/* Stats overview */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: "Total", value: stats.total, color: "text-foreground" },
          { label: "Active", value: stats.active, color: "text-primary" },
          { label: "Trial", value: stats.trial, color: "text-blue-400" },
          { label: "Past Due", value: stats.pastDue, color: "text-amber-500" },
          { label: "Churned", value: stats.churned, color: "text-red-400" },
          { label: "Paused", value: stats.paused, color: "text-gray-400" },
        ].map(({ label, value, color }) => (
          <Card key={label} className="text-center">
            <CardContent className="p-4">
              <p className={`text-2xl font-mono font-bold ${color}`}>{value}</p>
              <p className="text-xs text-gray-500 mt-1">{label}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          placeholder="Search by name, company, or email…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
        />
        <Select
          value={filter}
          onValueChange={(v) => setFilter(v as SubscriptionStatus | "all")}
        >
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="active">Active</SelectItem>
            <SelectItem value="trial">Trial</SelectItem>
            <SelectItem value="past-due">Past Due</SelectItem>
            <SelectItem value="paused">Paused</SelectItem>
            <SelectItem value="canceled">Canceled</SelectItem>
            <SelectItem value="churned">Churned</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex-1" />
        <Button variant="outline" size="sm" className="gap-2">
          <Download className="h-4 w-4" />
          Export CSV
        </Button>
      </div>

      {/* Table */}
      <DataTable<Customer>
        data={filtered}
        columns={columns}
        searchKey="name"
        pageSize={10}
      />
    </div>
  );
}
