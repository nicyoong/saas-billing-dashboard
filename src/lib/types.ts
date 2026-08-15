export type SubscriptionStatus =
  | "active"
  | "past-due"
  | "canceled"
  | "churned"
  | "trial"
  | "paused";

export type InvoiceStatus = "paid" | "pending" | "failed" | "refunded" | "void";

export type DunningStage =
  | "none"
  | "failed-payment"
  | "retry-scheduled"
  | "email-1"
  | "email-2"
  | "email-3"
  | "account-suspended";

export interface Customer extends Record<string, unknown> {
  id: string;
  name: string;
  email: string;
  company: string;
  avatar?: string;
  country: string;
  mrr: number;
  status: SubscriptionStatus;
  plan: string;
  created_at: string;
  next_billing_date: string;
  lifetime_value: number;
  days_overdue: number;
  payment_method: string;
}

export interface Invoice extends Record<string, unknown> {
  id: string;
  customer_id: string;
  customer_name: string;
  amount: number;
  currency: string;
  status: InvoiceStatus;
  issued_date: string;
  due_date: string;
  paid_date?: string;
  line_items: InvoiceLineItem[];
  tax: number;
  subtotal: number;
  total: number;
}

export interface InvoiceLineItem {
  description: string;
  quantity: number;
  unit_price: number;
  amount: number;
}

export interface DunningRecord extends Record<string, unknown> {
  id: string;
  customer_id: string;
  customer_name: string;
  subscription_id: string;
  plan: string;
  amount: number;
  currency: string;
  failed_at: string;
  stage: DunningStage;
  next_retry_date: string;
  last_error: string;
  attempts: number;
}

export interface MRRSnapshot {
  period: string;
  mrr: number;
  arr: number;
  new_mrr: number;
  expansion_mrr: number;
  contraction_mrr: number;
  churned_mrr: number;
  net_change: number;
}

export interface CohortData {
  cohort: string;
  month: number;
  retained: number;
  total: number;
  rate: number;
  data: number[];
}

export const STATUS_COLORS: Record<SubscriptionStatus, string> = {
  active: "text-primary bg-primary-subtle border border-primary/20",
  "past-due": "text-amber-amber-600 bg-amber-subtle border border-amber/20",
  canceled:
    "text-red-500 bg-red-subtle border border-red/20",
  churned: "text-red-500 bg-red-subtle border border-red/20",
  trial: "text-blue-400 bg-blue-subtle border border-blue/20",
  paused: "text-gray-400 bg-gray-700 border border-gray-600",
};

export const INVOICE_STATUS_COLORS: Record<InvoiceStatus, string> = {
  paid: "text-primary bg-primary-subtle border border-primary/20",
  pending: "text-blue-400 bg-blue-subtle border border-blue/20",
  failed: "text-red-500 bg-red-subtle border border-red/20",
  refunded: "text-amber-500 bg-amber-subtle border border-amber/20",
  void: "text-gray-400 bg-gray-700 border border-gray-600",
};

export const DUNNING_STAGE_LABELS: Record<DunningStage, string> = {
  none: "No Action Needed",
  "failed-payment": "Payment Failed",
  "retry-scheduled": "Retry Scheduled",
  "email-1": "Dunning Email 1",
  "email-2": "Dunning Email 2",
  "email-3": "Dunning Email 3",
  "account-suspended": "Account Suspended",
};

export function formatCurrency(amount: number, currency = "USD"): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatCompactNumber(num: number): string {
  if (Math.abs(num) >= 1_000_000) {
    return (num / 1_000_000).toFixed(1) + "M";
  }
  if (Math.abs(num) >= 1_000) {
    return (num / 1_000).toFixed(1) + "K";
  }
  return num.toLocaleString("en-US");
}

export function formatDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(new Date(date));
}

export function formatDateShort(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
  }).format(new Date(date));
}
