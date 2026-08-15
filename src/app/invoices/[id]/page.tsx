"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge, InvoiceStatusBadge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CurrencyDisplay } from "@/components/data/CurrencyDisplay";
import { MOCK_INVOICES } from "@/mock/data";
import { formatCurrency, formatDate } from "@/lib/types";
import type { Invoice } from "@/lib/types";
import {
  ArrowLeft,
  Download,
  Mail,
  CreditCard,
  FileText,
  Activity,
  Plus,
  Check,
  X,
} from "lucide-react";
import Link from "next/link";

interface InvoiceDetailPageProps {
  params: { id: string };
}

export default function InvoiceDetailPage({ params }: InvoiceDetailPageProps) {
  const invoice = MOCK_INVOICES.find((i) => i.id === params.id);
  
  if (!invoice) {
    notFound();
  }

  const [activeTab, setActiveTab] = useState("details");

  const tabs = [
    { id: "details", label: "Invoice Details" },
    { id: "payment", label: "Payment History" },
    { id: "activity", label: "Activity Log" },
  ];

  const breadcrumbs = [
    { label: "Invoices", href: "/invoices" },
    { label: invoice.id },
  ];

  const balanceDue = invoice.total - (invoice.paid_date ? invoice.total : 0);

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-screen-2xl mx-auto">
      {/* Breadcrumbs */}
      <Breadcrumbs items={breadcrumbs} />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/invoices">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-foreground">{invoice.id}</h1>
            <p className="text-sm text-gray-400">{invoice.customer_name}</p>
          </div>
          <InvoiceStatusBadge status={invoice.status} />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Download className="h-4 w-4" />
            Download PDF
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Mail className="h-4 w-4" />
            Send to Customer
          </Button>
          {invoice.status === "pending" && (
            <Button variant="primary" size="sm" className="gap-2">
              <CreditCard className="h-4 w-4" />
              Record Payment
            </Button>
          )}
          {invoice.status === "paid" && (
            <Button variant="outline" size="sm" className="gap-2">
              <FileText className="h-4 w-4" />
              Issue Refund
            </Button>
          )}
          {(invoice.status === "pending" || invoice.status === "failed") && (
            <Button variant="destructive" size="sm" className="gap-2">
              <X className="h-4 w-4" />
              Void Invoice
            </Button>
          )}
        </div>
      </div>

      {/* Invoice Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Invoice Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg bg-surface-muted">
                <p className="text-xs text-gray-500">Subtotal</p>
                <p className="font-mono font-medium text-foreground mt-1">
                  {formatCurrency(invoice.subtotal)}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface-muted">
                <p className="text-xs text-gray-500">Tax</p>
                <p className="font-mono font-medium text-foreground mt-1">
                  {formatCurrency(invoice.tax)}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface-muted">
                <p className="text-xs text-gray-500">Total</p>
                <p className="font-mono font-bold text-primary mt-1">
                  {formatCurrency(invoice.total)}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface-muted">
                <p className="text-xs text-gray-500">Balance Due</p>
                <p className={`font-mono font-bold mt-1 ${balanceDue > 0 ? "text-red-400" : "text-primary"}`}>
                  {formatCurrency(balanceDue)}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Invoice Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-xs text-gray-500">Issue Date</p>
              <p className="font-medium text-foreground">{formatDate(invoice.issued_date)}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Due Date</p>
              <p className="font-medium text-foreground">{formatDate(invoice.due_date)}</p>
            </div>
            {invoice.paid_date && (
              <div>
                <p className="text-xs text-gray-500">Paid Date</p>
                <p className="font-medium text-primary">{formatDate(invoice.paid_date)}</p>
              </div>
            )}
            <div>
              <p className="text-xs text-gray-500">Currency</p>
              <p className="font-mono font-medium text-foreground">{invoice.currency}</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <div>
        <div className="border-b border-border">
          <nav className="flex gap-1 -mb-px" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? "border-b-2 border-primary text-primary"
                    : "text-gray-400 hover:text-foreground"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>

        <div className="py-6">
          {activeTab === "details" && (
            <Card>
              <CardHeader>
                <CardTitle>Line Items</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="px-4 py-3 text-left text-xs font-semibold text-gray-400 uppercase">Description</th>
                        <th className="px-4 py-3 text-right text-xs font-semibold text-gray-400 uppercase">Qty</th>
                        <th className="px-4 py-3 text-right text-xs font-semibold text-gray-400 uppercase">Unit Price</th>
                        <th className="px-4 py-3 text-right text-xs font-semibold text-gray-400 uppercase">Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {invoice.line_items.map((item, idx) => (
                        <tr key={idx}>
                          <td className="px-4 py-3 text-foreground">{item.description}</td>
                          <td className="px-4 py-3 text-right font-mono text-gray-400">{item.quantity}</td>
                          <td className="px-4 py-3 text-right font-mono text-gray-400">
                            {formatCurrency(item.unit_price)}
                          </td>
                          <td className="px-4 py-3 text-right font-mono font-medium text-foreground">
                            {formatCurrency(item.amount)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t border-border">
                        <td colSpan={3} className="px-4 py-3 text-right text-gray-400">Subtotal</td>
                        <td className="px-4 py-3 text-right font-mono text-foreground">
                          {formatCurrency(invoice.subtotal)}
                        </td>
                      </tr>
                      {invoice.tax > 0 && (
                        <tr className="border-t border-border">
                          <td colSpan={3} className="px-4 py-3 text-right text-gray-400">Tax</td>
                          <td className="px-4 py-3 text-right font-mono text-foreground">
                            {formatCurrency(invoice.tax)}
                          </td>
                        </tr>
                      )}
                      <tr className="border-t-2 border-border">
                        <td colSpan={3} className="px-4 py-3 text-right font-semibold text-foreground">Total</td>
                        <td className="px-4 py-3 text-right font-mono font-bold text-primary">
                          {formatCurrency(invoice.total)}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "payment" && (
            <Card>
              <CardHeader>
                <CardTitle>Payment History</CardTitle>
              </CardHeader>
              <CardContent>
                {invoice.paid_date ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-3 p-3 rounded-lg bg-primary/10">
                      <Check className="h-5 w-5 text-primary" />
                      <div>
                        <p className="font-medium text-foreground">Payment Received</p>
                        <p className="text-sm text-gray-400">{formatDate(invoice.paid_date)}</p>
                      </div>
                      <p className="ml-auto font-mono font-medium text-primary">
                        {formatCurrency(invoice.total)}
                      </p>
                    </div>
                  </div>
                ) : (
                  <p className="text-sm text-gray-400">No payment history available</p>
                )}
              </CardContent>
            </Card>
          )}

          {activeTab === "activity" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Activity className="h-5 w-5" />
                  Activity Log
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-400">Activity history will be displayed here</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
