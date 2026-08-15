"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardContent } from "@/components/ui/Card";
import { Badge, SubscriptionStatusBadge } from "@/components/ui/Badge";
import { DataTable } from "@/components/data/DataTable";
import { Button } from "@/components/ui/Button";
import { CurrencyDisplay } from "@/components/data/CurrencyDisplay";
import { Input } from "@/components/ui/Input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/Select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/Dialog";
import { MOCK_CUSTOMERS } from "@/mock/data";
import { formatCurrency, formatDate } from "@/lib/types";
import type { Customer, SubscriptionStatus } from "@/lib/types";
import {
  Plus,
  Download,
  Mail,
  Tag,
  Eye,
  Edit,
  Trash2,
  AlertTriangle,
  Users,
  TrendingUp,
  TrendingDown,
  Pause,
  CheckCircle,
  XCircle,
} from "lucide-react";

export default function SubscriptionsPage() {
  const [filter, setFilter] = useState<SubscriptionStatus | "all">("all");
  const [search, setSearch] = useState("");
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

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
    totalMRR: MOCK_CUSTOMERS.filter((c) => c.status === "active").reduce((s, c) => s + c.mrr, 0),
  };

  const columns = [
    {
      key: "name",
      header: "Customer",
      sortable: true,
      render: (v: unknown, row: Customer) => (
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-surface-muted flex items-center justify-center text-xs font-mono font-bold text-primary">
            {row.name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <p className="font-medium text-foreground">{String(v)}</p>
            <p className="text-xs text-gray-500 font-mono">{row.email}</p>
          </div>
        </div>
      ),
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
        v ? formatDate(v as string) : "—",
    },
    {
      key: "actions",
      header: "Actions",
      render: (_: unknown, row: Customer) => (
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
            onClick={() => {
              setSelectedCustomer(row);
              setIsDetailOpen(true);
            }}
            aria-label={`View ${row.name}`}
          >
            <Eye className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
            aria-label={`Edit ${row.name}`}
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0 text-red-400 hover:text-red-300"
            aria-label={`Cancel ${row.name}`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-screen-2xl mx-auto">
      <SectionHeading
        eyebrow="Subscription Management"
        title="Subscriptions"
        subtitle={`${stats.total} total subscriptions · ${formatCurrency(stats.totalMRR)} MRR`}
        action={
          <Button variant="primary" size="sm">
            <Plus className="h-4 w-4" />
            Add Subscription
          </Button>
        }
      />

      {/* Stats Overview */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {[
          { label: "Total", value: stats.total, icon: Users, color: "text-foreground" },
          { label: "Active", value: stats.active, icon: CheckCircle, color: "text-primary" },
          { label: "Trial", value: stats.trial, icon: TrendingUp, color: "text-blue-400" },
          { label: "Past Due", value: stats.pastDue, icon: AlertTriangle, color: "text-amber-500" },
          { label: "Churned", value: stats.churned, icon: XCircle, color: "text-red-400" },
          { label: "Paused", value: stats.paused, icon: Pause, color: "text-gray-400" },
        ].map(({ label, value, icon: Icon, color }) => (
          <Card key={label}>
            <CardContent className="p-4 text-center">
              <Icon className={`h-5 w-5 mx-auto mb-2 ${color}`} />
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
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Export
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Mail className="h-4 w-4" />
            Send Reminder
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Tag className="h-4 w-4" />
            Apply Discount
          </Button>
        </div>
      </div>

      {/* Table */}
      <DataTable<Customer>
        data={filtered}
        columns={columns}
        searchKey="name"
        pageSize={10}
      />

      {/* Detail Drawer */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Subscription Details</DialogTitle>
          </DialogHeader>
          {selectedCustomer && (
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-surface-muted flex items-center justify-center text-lg font-mono font-bold text-primary">
                  {selectedCustomer.name.slice(0, 2).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{selectedCustomer.name}</h3>
                  <p className="text-sm text-gray-400">{selectedCustomer.company}</p>
                  <p className="text-xs text-gray-500 font-mono">{selectedCustomer.email}</p>
                </div>
                <div className="ml-auto">
                  <SubscriptionStatusBadge status={selectedCustomer.status as SubscriptionStatus} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-surface-muted">
                  <p className="text-xs text-gray-500">Plan</p>
                  <p className="font-medium text-foreground">{selectedCustomer.plan}</p>
                </div>
                <div className="p-3 rounded-lg bg-surface-muted">
                  <p className="text-xs text-gray-500">MRR</p>
                  <p className="font-mono font-medium text-primary">
                    {formatCurrency(selectedCustomer.mrr)}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-surface-muted">
                  <p className="text-xs text-gray-500">Started</p>
                  <p className="font-medium text-foreground">{formatDate(selectedCustomer.created_at)}</p>
                </div>
                <div className="p-3 rounded-lg bg-surface-muted">
                  <p className="text-xs text-gray-500">Next Billing</p>
                  <p className="font-medium text-foreground">
                    {selectedCustomer.next_billing_date ? formatDate(selectedCustomer.next_billing_date) : "—"}
                  </p>
                </div>
                <div className="p-3 rounded-lg bg-surface-muted">
                  <p className="text-xs text-gray-500">Payment Method</p>
                  <p className="font-medium text-foreground">{selectedCustomer.payment_method}</p>
                </div>
                <div className="p-3 rounded-lg bg-surface-muted">
                  <p className="text-xs text-gray-500">Lifetime Value</p>
                  <p className="font-mono font-medium text-foreground">
                    {formatCurrency(selectedCustomer.lifetime_value)}
                  </p>
                </div>
              </div>

              <div className="flex gap-2 pt-4">
                <Button variant="primary" size="sm">Edit Plan</Button>
                <Button variant="outline" size="sm">Send Invoice</Button>
                <Button variant="outline" size="sm">Pause Subscription</Button>
                <Button variant="destructive" size="sm" className="ml-auto">Cancel Subscription</Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
