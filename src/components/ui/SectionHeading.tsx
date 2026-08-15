import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
  className,
  ...props
}: SectionHeadingProps) {
  return (
    <div
      className={cn("flex items-start justify-between gap-4 mb-6", className)}
      {...props}
    >
      <div>
        {eyebrow && (
          <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1">
            {eyebrow}
          </p>
        )}
        <h2 className="text-xl font-semibold text-foreground">{title}</h2>
        {subtitle && (
          <p className="text-sm text-gray-400 mt-1">{subtitle}</p>
        )}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}
