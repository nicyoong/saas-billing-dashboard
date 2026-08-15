import { cn } from "@/lib/utils";
import { formatCurrency } from "@/lib/types";

interface CurrencyDisplayProps {
  amount: number;
  currency?: string;
  showSymbol?: boolean;
  className?: string;
  format?: "compact" | "full" | "decimals";
}

export function CurrencyDisplay({
  amount,
  currency = "USD",
  showSymbol = true,
  className,
  format = "full",
}: CurrencyDisplayProps) {
  const formatted = formatCurrency(amount, currency);

  if (format === "compact") {
    const absAmount = Math.abs(amount);
    let compactValue: string;
    if (absAmount >= 1_000_000) {
      compactValue = `${(amount / 1_000_000).toFixed(1)}M`;
    } else if (absAmount >= 1_000) {
      compactValue = `${(amount / 1_000).toFixed(1)}K`;
    } else {
      compactValue = amount.toLocaleString("en-US");
    }
    return (
      <span className={cn("font-mono", className)}>
        {showSymbol && (
          <span className="text-gray-400">{currency === "USD" ? "$" : currency}</span>
        )}
        {amount < 0 && "-"}{compactValue}
      </span>
    );
  }

  if (format === "decimals") {
    return (
      <span className={cn("font-mono", className)}>
        {amount.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        })}
      </span>
    );
  }

  return (
    <span className={cn("font-mono", className)}>
      {showSymbol && (
        <span className="text-gray-400 mr-0.5">{currency === "USD" ? "$" : currency}</span>
      )}
      {formatted.replace(/[^0-9.,-]/g, "").replace(/^\$/, "$")}
    </span>
  );
}
