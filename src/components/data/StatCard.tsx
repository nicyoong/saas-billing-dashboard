import { cn } from "@/lib/utils";
import {
  Card,
  CardContent,
} from "@/components/ui/Card";
import { formatCurrency } from "@/lib/types";

interface StatCardProps {
  title: string;
  value: string;
  change?: number;
  compareValue?: number;
  description?: string;
  icon?: React.ReactNode;
  className?: string;
  currency?: string;
  compact?: boolean;
  isPercentage?: boolean;
}

export function StatCard({
  title,
  value,
  change,
  compareValue,
  description,
  icon,
  className,
  currency = "USD",
  compact = false,
  isPercentage = false,
}: StatCardProps) {
  const numericValue = parseFloat(value.replace(/[^0-9.-]/g, ""));

  let displayValue: string;
  if (isPercentage) {
    displayValue = value;
  } else if (!isNaN(numericValue)) {
    displayValue = formatCurrency(numericValue, currency);
  } else {
    displayValue = value;
  }

  return (
    <Card className={cn("hover:border-border-muted", className)}>
      <CardContent className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-400">{title}</p>
            <p className={cn(
              "font-mono font-semibold text-foreground mt-1 truncate",
              compact ? "text-2xl" : "text-3xl"
            )}>
              {displayValue}
            </p>
            <div className="flex items-center gap-2 mt-1.5">
              {change !== undefined && compareValue !== undefined && compareValue !== 0 && (
                <span className={cn(
                  "text-xs font-medium font-mono",
                  change > 0 ? "text-emerald-400" : change < 0 ? "text-red-400" : "text-gray-500"
                )}>
                  {change > 0 ? "↑" : "↓"} {Math.abs(change).toFixed(1)}%
                </span>
              )}
              {description && (
                <p className="text-xs text-gray-500">{description}</p>
              )}
            </div>
          </div>
          {icon && (
            <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-surface-muted flex items-center justify-center">
              {icon}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
