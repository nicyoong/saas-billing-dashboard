"use client";

import { useState } from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Card, CardContent } from "@/components/ui/Card";
import { InvoiceStatusBadge } from "@/components/ui/Badge";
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
import { MOCK_INVOICES } from "@/mock/data";
import { formatDate, formatCurrency } from "@/lib/types";
import type { Invoice, InvoiceStatus } from "@/lib/types";
import {
  Plus,
  Download,
  Mail,
  FileText,
  DollarSign,
  Clock,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

export default function InvoicesPage() {
  const [statusFilter, setStatusFilter] = useState<InvoiceStatus | "all">("all");
  const [search, setSearch] = useState("");

  const filtered = MOCK_INVOICES.filter((inv) => {
    const matchesStatus = statusFilter === "all" || inv.status === statusFilter;
    const matchesSearch =
      !search ||
      inv.id.toLowerCase().includes(search.toLowerCase()) ||
      inv.customer_name.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const stats = {
    total: MOCK_INVOICES.length,
    paid: MOCK_INVOICES.filter((i) => i.status === "paid").length,
    pending: MOCK_INVOICES.filter((i) => i.status === "pending").length,
    failed: MOCK_INVOICES.filter((i) => i.status === "failed").length,
    totalAmount: MOCK_INVOICES.reduce((s, i) => s + i.total, 0),
    pendingAmount: MOCK_INVOICES.filter((i) => i.status === "pending").reduce((s, i) => s + i.total, 0),
    failedAmount: MOCK_INVOICES.filter((i) => i.status === "failed").reduce((s, i) => s + i.total, 0),
    collectedThisMonth: MOCK_INVOICES.filter((i) => i.status === "paid").reduce((s, i) => s + i.total, 0),
  };

  const columns = [
    {
      key: "id",
      header: "Invoice ID",
      sortable: true,
      render: (v: unknown) => (
        <span className="font-mono text-xs text-primary">{String(v)}</span>
      ),
    },
    {
      key: "customer_name",
      header: "Customer",
      sortable: true,
    },
    {
      key: "total",
      header: "Total",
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
      key: "status",
      header: "Status",
      render: (v: unknown) => (
        <InvoiceStatusBadge status={v as InvoiceStatus} />
      ),
    },
    {
      key: "issued_date",
      header: "Issued",
      sortable: true,
      render: (v: unknown) => formatDate(v as string),
    },
    {
      key: "due_date",
      header: "Due Date",
      sortable: true,
      render: (v: unknown) => formatDate(v as string),
    },
    {
      key: "paid_date",
      header: "Paid Date",
      render: (v: unknown) => v ? formatDate(v as string) : <span className="text-gray-500">—</span>,
    },
    {
      key: "actions",
      header: "Actions",
      render: (_: unknown, row: Invoice) => (
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0" aria-label={`View ${row.id}`}>
            <FileText className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0" aria-label={`Download ${row.id}`}>
            <Download className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" className="h-8 w-8 p-0" aria-label={`Send reminder for ${row.id}`}>
            <Mail className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-screen-2xl mx-auto">
      <SectionHeading
        eyebrow="Invoice Management"
        title="Invoices"
        subtitle={`${stats.total} invoices · ${formatCurrency(stats.totalAmount)} total volume`}
        action={
          <Button variant="primary" size="sm">
            <Plus className="h-4 w-4" />
            Create Invoice
          </Button>
        }
      />

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <DollarSign className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Total Invoiced</p>
                <p className="text-xl font-mono font-bold text-foreground">
                  ${stats.totalAmount.toLocaleString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Collected This Month</p>
                <p className="text-xl font-mono font-bold text-primary">
                  ${stats.collectedThisMonth.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">{stats.paid} invoices</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center">
                <Clock className="h-5 w-5 text-blue-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Pending</p>
                <p className="text-xl font-mono font-bold text-blue-400">
                  ${stats.pendingAmount.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">{stats.pending} invoices</p>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-red-500/10 flex items-center justify-center">
                <AlertCircle className="h-5 w-5 text-red-400" />
              </div>
              <div>
                <p className="text-xs text-gray-500">Outstanding</p>
                <p className="text-xl font-mono font-bold text-red-400">
                  ${stats.failedAmount.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500">{stats.failed} invoices</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <Input
          placeholder="Search by invoice ID or customer…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="max-w-xs"
        />
        <Select
          value={statusFilter}
          onValueChange={(v) => setStatusFilter(v as InvoiceStatus | "all")}
        >
          <SelectTrigger className="w-[160px]">
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Statuses</SelectItem>
            <SelectItem value="paid">Paid</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="failed">Failed</SelectItem>
            <SelectItem value="refunded">Refunded</SelectItem>
            <SelectItem value="void">Void</SelectItem>
          </SelectContent>
        </Select>
        <div className="flex-1" />
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Export CSV
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Mail className="h-4 w-4" />
            Send Reminders
          </Button>
        </div>
      </div>

      {/* Table */}
      <DataTable<Invoice>
        data={filtered}
        columns={columns}
        searchKey="id"
        pageSize={10}
      />
    </div>
  );
}
