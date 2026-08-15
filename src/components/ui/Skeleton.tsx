import { cn } from "@/lib/utils";
import { forwardRef } from "react";

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  shimmer?: boolean;
}

const Skeleton = forwardRef<HTMLDivElement, SkeletonProps>(
  ({ className, shimmer = false, ...props }, ref) => {
    return (
      <div
        ref={ref}
        className={cn(
          "rounded-md bg-surface-muted animate-pulse",
          shimmer && "bg-gradient-to-r from-surface-muted via-surface-elevated to-surface-muted bg-[length:200%_100%] animate-[shimmer_2s_infinite]",
          className
        )}
        {...props}
      />
    );
  }
);
Skeleton.displayName = "Skeleton";

export { Skeleton };
