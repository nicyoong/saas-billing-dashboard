import { cn } from "@/lib/utils";
import type { SubscriptionStatus, InvoiceStatus } from "@/lib/types";

interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: "default" | "secondary" | "outline";
}

export function Badge({ className, variant = "default", children, ...props }: BadgeProps) {
  const variantClasses = {
    default: "bg-surface-muted text-foreground",
    secondary: "bg-surface text-gray-400 border border-border",
    outline: "border border-border text-foreground bg-transparent",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium transition-colors",
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}

interface StatusBadgeProps {
  status: SubscriptionStatus;
  className?: string;
}

const SUBSCRIPTION_STATUS_LABELS: Record<SubscriptionStatus, string> = {
  active: "Active",
  "past-due": "Past Due",
  canceled: "Canceled",
  churned: "Churned",
  trial: "Trial",
  paused: "Paused",
};

export function SubscriptionStatusBadge({ status, className }: StatusBadgeProps) {
  return (
    <Badge
      className={cn(
        "gap-1 capitalize",
        status === "active" && "bg-primary/10 text-primary border border-primary/20",
        status === "past-due" && "bg-amber-500/10 text-amber-500 border border-amber-500/20",
        (status === "canceled" || status === "churned") && "bg-red-500/10 text-red-400 border border-red-500/20",
        status === "trial" && "bg-blue-400/10 text-blue-400 border border-blue-400/20",
        status === "paused" && "bg-gray-600/20 text-gray-400 border border-gray-600",
        className
      )}
    >
      <span
        className={cn(
          "w-1.5 h-1.5 rounded-full",
          status === "active" && "bg-primary",
          status === "past-due" && "bg-amber-500",
          (status === "canceled" || status === "churned") && "bg-red-500",
          status === "trial" && "bg-blue-400",
          status === "paused" && "bg-gray-500"
        )}
      />
      {SUBSCRIPTION_STATUS_LABELS[status]}
    </Badge>
  );
}

interface InvoiceStatusBadgeProps {
  status: InvoiceStatus;
  className?: string;
}

const INVOICE_STATUS_LABELS: Record<InvoiceStatus, string> = {
  paid: "Paid",
  pending: "Pending",
  failed: "Failed",
  refunded: "Refunded",
  void: "Void",
};

export function InvoiceStatusBadge({ status, className }: InvoiceStatusBadgeProps) {
  return (
    <Badge
      className={cn(
        "gap-1 capitalize",
        status === "paid" && "bg-primary/10 text-primary border border-primary/20",
        status === "pending" && "bg-blue-400/10 text-blue-400 border border-blue-400/20",
        status === "failed" && "bg-red-500/10 text-red-400 border border-red-500/20",
        status === "refunded" && "bg-amber-500/10 text-amber-500 border border-amber-500/20",
        status === "void" && "bg-gray-600/20 text-gray-400 border border-gray-600",
        className
      )}
    >
      <span
        className={cn(
          "w-1.5 h-1.5 rounded-full",
          status === "paid" && "bg-primary",
          status === "pending" && "bg-blue-400",
          status === "failed" && "bg-red-500",
          status === "refunded" && "bg-amber-500",
          status === "void" && "bg-gray-500"
        )}
      />
      {INVOICE_STATUS_LABELS[status]}
    </Badge>
  );
}
