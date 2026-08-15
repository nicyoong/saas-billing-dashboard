import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Skeleton } from "@/components/ui/Skeleton";

describe("Skeleton", () => {
  it("renders a skeleton placeholder", () => {
    const { container } = render(<Skeleton className="w-32 h-8" />);
    expect(container.querySelector("div")).toBeInTheDocument();
    expect(container.querySelector("div")).toHaveClass("animate-pulse");
  });

  it("applies custom className", () => {
    const { container } = render(<Skeleton className="my-skeleton" />);
    expect(container.querySelector("div")).toHaveClass("my-skeleton");
  });

  it("has default bg-surface-muted class", () => {
    const { container } = render(<Skeleton />);
    expect(container.querySelector("div")).toHaveClass("bg-surface-muted");
  });

  it("applies shimmer variant when shimmer prop is true", () => {
    const { container } = render(<Skeleton shimmer />);
    expect(container.querySelector("div")).toHaveClass("bg-gradient-to-r");
    expect(container.querySelector("div")).toHaveClass("animate-\\[shimmer_2s_infinite\\]");
  });

  it("does not apply shimmer when shimmer is false", () => {
    const { container } = render(<Skeleton shimmer={false} />);
    expect(container.querySelector("div")).not.toHaveClass("bg-gradient-to-r");
  });
});
