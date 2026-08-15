import { cn } from "@/lib/utils";
import {
  ArrowUpRight,
  ArrowDownRight,
  Minus,
} from "lucide-react";
import { forwardRef } from "react";

interface TrendIndicatorProps {
  value: number;
  compareValue?: number;
  label?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
}

export function TrendIndicator({
  value,
  compareValue,
  label,
  className,
  size = "md",
}: TrendIndicatorProps) {
  const change = compareValue !== undefined
    ? ((value - compareValue) / Math.abs(compareValue)) * 100
    : value;

  const isPositive = change > 0;
  const isNegative = change < 0;
  const isNeutral = change === 0;

  const sizes = {
    sm: {
      wrapper: "px-1.5 py-0.5 text-xs",
      icon: "h-3 w-3",
    },
    md: {
      wrapper: "px-2 py-1 text-xs",
      icon: "h-4 w-4",
    },
    lg: {
      wrapper: "px-3 py-1.5 text-sm",
      icon: "h-5 w-5",
    },
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-0.5 font-medium",
        isPositive && "text-emerald-400",
        isNegative && "text-red-400",
        isNeutral && "text-gray-400",
        sizes[size].wrapper,
        className
      )}
    >
      {isPositive && <ArrowUpRight className={cn(sizes[size].icon)} />}
      {isNegative && <ArrowDownRight className={cn(sizes[size].icon)} />}
      {isNeutral && <Minus className={cn(sizes[size].icon)} />}
      <span className="font-mono">
        {Math.abs(change).toFixed(1)}%
      </span>
      {label && (
        <span className="text-gray-500 ml-0.5">{label}</span>
      )}
    </span>
  );
}
