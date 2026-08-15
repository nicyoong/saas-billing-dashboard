"use client";

import { useState } from "react";
import { notFound } from "next/navigation";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Badge, SubscriptionStatusBadge } from "@/components/ui/Badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { CurrencyDisplay } from "@/components/data/CurrencyDisplay";
import { MOCK_CUSTOMERS } from "@/mock/data";
import { formatCurrency, formatDate } from "@/lib/types";
import type { Customer } from "@/lib/types";
import {
  ArrowLeft,
  Edit,
  Mail,
  CreditCard,
  FileText,
  Activity,
  CircleDot,
  Pause,
  Trash2,
  Download,
  Send,
  TrendingUp,
  TrendingDown,
  MessageSquare,
} from "lucide-react";
import Link from "next/link";

interface SubscriptionDetailPageProps {
  params: { id: string };
}

export default function SubscriptionDetailPage({ params }: SubscriptionDetailPageProps) {
  const customer = MOCK_CUSTOMERS.find((c) => c.id === params.id);
  
  if (!customer) {
    notFound();
  }

  const [activeTab, setActiveTab] = useState("overview");

  const tabs = [
    { id: "overview", label: "Overview" },
    { id: "billing", label: "Billing History" },
    { id: "usage", label: "Usage" },
    { id: "invoices", label: "Invoices" },
    { id: "activity", label: "Activity" },
    { id: "notes", label: "Notes" },
  ];

  const breadcrumbs = [
    { label: "Subscriptions", href: "/subscriptions" },
    { label: customer.name },
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-6 max-w-screen-2xl mx-auto">
      {/* Breadcrumbs */}
      <Breadcrumbs items={breadcrumbs} />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="flex items-center gap-4">
          <Link href="/subscriptions">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
          </Link>
          <div className="w-12 h-12 rounded-full bg-surface-muted flex items-center justify-center text-lg font-mono font-bold text-primary">
            {customer.name.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">{customer.name}</h1>
            <p className="text-sm text-gray-400">{customer.company}</p>
          </div>
          <SubscriptionStatusBadge status={customer.status as any} />
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" className="gap-2">
            <Edit className="h-4 w-4" />
            Edit Plan
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Mail className="h-4 w-4" />
            Send Invoice
          </Button>
          <Button variant="outline" size="sm" className="gap-2">
            <Pause className="h-4 w-4" />
            Pause
          </Button>
          <Button variant="destructive" size="sm" className="gap-2">
            <Trash2 className="h-4 w-4" />
            Cancel
          </Button>
        </div>
      </div>

      {/* Customer Info Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Subscription Summary */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Subscription Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg bg-surface-muted">
                <p className="text-xs text-gray-500">Plan</p>
                <p className="font-medium text-foreground mt-1">{customer.plan}</p>
              </div>
              <div className="p-4 rounded-lg bg-surface-muted">
                <p className="text-xs text-gray-500">MRR</p>
                <p className="font-mono font-medium text-primary mt-1">
                  {formatCurrency(customer.mrr)}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface-muted">
                <p className="text-xs text-gray-500">Billing Cycle</p>
                <p className="font-medium text-foreground mt-1">Monthly</p>
              </div>
              <div className="p-4 rounded-lg bg-surface-muted">
                <p className="text-xs text-gray-500">Next Billing</p>
                <p className="font-medium text-foreground mt-1">
                  {customer.next_billing_date ? formatDate(customer.next_billing_date) : "—"}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface-muted">
                <p className="text-xs text-gray-500">Started</p>
                <p className="font-medium text-foreground mt-1">
                  {formatDate(customer.created_at)}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface-muted">
                <p className="text-xs text-gray-500">Payment Method</p>
                <p className="font-medium text-foreground mt-1">{customer.payment_method}</p>
              </div>
              <div className="p-4 rounded-lg bg-surface-muted">
                <p className="text-xs text-gray-500">Lifetime Value</p>
                <p className="font-mono font-medium text-foreground mt-1">
                  {formatCurrency(customer.lifetime_value)}
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface-muted">
                <p className="text-xs text-gray-500">Days Overdue</p>
                <p className={`font-medium mt-1 ${customer.days_overdue > 0 ? "text-red-400" : "text-foreground"}`}>
                  {customer.days_overdue > 0 ? `${customer.days_overdue} days` : "Current"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Customer Contact Info */}
        <Card>
          <CardHeader>
            <CardTitle>Contact Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <p className="text-xs text-gray-500">Contact Person</p>
              <p className="font-medium text-foreground">{customer.name}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Email</p>
              <p className="font-mono text-sm text-foreground">{customer.email}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Company</p>
              <p className="font-medium text-foreground">{customer.company}</p>
            </div>
            <div>
              <p className="text-xs text-gray-500">Country</p>
              <p className="font-medium text-foreground">{customer.country}</p>
            </div>
            <div className="pt-3 border-t border-border">
              <Button variant="outline" size="sm" className="w-full gap-2">
                <Mail className="h-4 w-4" />
                Send Email
              </Button>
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

        {/* Tab Content */}
        <div className="py-6">
          {activeTab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="h-5 w-5 text-primary" />
                      Add-ons
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-400">No add-ons currently active</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingDown className="h-5 w-5 text-amber-500" />
                      Discounts
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-400">No active discounts</p>
                  </CardContent>
                </Card>
              </div>
              <Card>
                <CardHeader>
                  <CardTitle>Contract Terms</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-gray-400">Contract Type</span>
                      <span className="font-medium text-foreground">Monthly</span>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-gray-400">Auto-Renewal</span>
                      <Badge variant="outline" className="text-primary">Enabled</Badge>
                    </div>
                    <div className="flex justify-between py-2 border-b border-border">
                      <span className="text-gray-400">Commitment End</span>
                      <span className="font-medium text-foreground">—</span>
                    </div>
                    <div className="flex justify-between py-2">
                      <span className="text-gray-400">Terms & Conditions</span>
                      <Link href="#" className="text-primary hover:underline text-sm">
                        View
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          {activeTab === "billing" && (
            <Card>
              <CardHeader>
                <CardTitle>Billing History</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-400">Billing history will be displayed here</p>
              </CardContent>
            </Card>
          )}

          {activeTab === "usage" && (
            <Card>
              <CardHeader>
                <CardTitle>Usage Metrics</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-400">Usage metrics will be displayed here</p>
              </CardContent>
            </Card>
          )}

          {activeTab === "invoices" && (
            <Card>
              <CardHeader>
                <CardTitle>Invoices</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-400">Invoice history will be displayed here</p>
              </CardContent>
            </Card>
          )}

          {activeTab === "activity" && (
            <Card>
              <CardHeader>
                <CardTitle>Activity Log</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-400">Activity history will be displayed here</p>
              </CardContent>
            </Card>
          )}

          {activeTab === "notes" && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageSquare className="h-5 w-5" />
                  Internal Notes
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-400 mb-4">No notes yet</p>
                <Button variant="outline" size="sm">
                  Add Note
                </Button>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
