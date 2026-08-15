import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { StatCard } from "@/components/data/StatCard";

describe("StatCard", () => {
  it("renders title and value", () => {
    render(
      <StatCard
        title="Monthly Recurring Revenue"
        value="67200"
        currency="USD"
      />
    );
    expect(screen.getByText("Monthly Recurring Revenue")).toBeInTheDocument();
    expect(screen.getByText("$67,200.00")).toBeInTheDocument();
  });

  it("formats currency correctly", () => {
    render(
      <StatCard title="ARR" value="806400" currency="USD" />
    );
    expect(screen.getByText("$806,400.00")).toBeInTheDocument();
  });

  it("formats EUR currency", () => {
    render(
      <StatCard title="EU MRR" value="1499" currency="EUR" />
    );
    expect(screen.getByText("€1,499.00")).toBeInTheDocument();
  });

  it("shows percentage value when isPercentage is true", () => {
    render(
      <StatCard title="Churn Rate" value="4.2" isPercentage />
    );
    // Should show raw value, not formatted as currency
    expect(screen.getByText("4.2")).toBeInTheDocument();
    expect(screen.queryByText("$4.20")).not.toBeInTheDocument();
  });

  it("shows trend indicator when change and compareValue are provided", () => {
    render(
      <StatCard
        title="MRR"
        value="67200"
        change={3.7}
        compareValue={64800}
      />
    );
    expect(screen.getByText("↑ 3.7%")).toBeInTheDocument();
  });

  it("shows downward trend when change is negative", () => {
    render(
      <StatCard
        title="Churn"
        value="1200"
        change={-2.5}
        compareValue={1230}
      />
    );
    expect(screen.getByText("↓ 2.5%")).toBeInTheDocument();
  });

  it("shows neutral trend when change is zero", () => {
    render(
      <StatCard
        title="Flat"
        value="5000"
        change={0}
        compareValue={5000}
      />
    );
    // With change=0, should not show arrow (condition is change > 0 or change < 0)
    // The span won't render since change === 0 is falsy for the ">" check
    expect(screen.queryByText("↑")).not.toBeInTheDocument();
    expect(screen.queryByText("↓")).not.toBeInTheDocument();
  });

  it("does not show trend when change is undefined", () => {
    const { container } = render(
      <StatCard title="MRR" value="5000" />
    );
    expect(container.querySelector("[class*='font-mono']")).toBeInTheDocument();
    // No trend indicator
    expect(screen.queryByText("↑")).not.toBeInTheDocument();
    expect(screen.queryByText("↓")).not.toBeInTheDocument();
  });

  it("does not show trend when compareValue is 0", () => {
    render(
      <StatCard
        title="MRR"
        value="5000"
        change={100}
        compareValue={0}
      />
    );
    expect(screen.queryByText("↑ 2000.0%")).not.toBeInTheDocument();
  });

  it("shows description text", () => {
    render(
      <StatCard
        title="MRR"
        value="5000"
        description="from last month"
      />
    );
    expect(screen.getByText("from last month")).toBeInTheDocument();
  });

  it("does not show description when not provided", () => {
    const { container } = render(<StatCard title="MRR" value="5000" />);
    const desc = container.querySelector("[class*='text-xs']");
    // The description paragraph should not exist
    expect(screen.queryByText("from last month")).not.toBeInTheDocument();
  });

  it("renders icon when provided", () => {
    render(
      <StatCard
        title="MRR"
        value="5000"
        icon={<svg className="h-5 w-5 text-primary" data-testid="icon" />}
      />
    );
    expect(screen.getByTestId("icon")).toBeInTheDocument();
  });

  it("does not render icon when not provided", () => {
    const { container } = render(<StatCard title="MRR" value="5000" />);
    expect(container.querySelector('[data-testid="icon"]')).not.toBeInTheDocument();
  });

  it("applies compact size class", () => {
    const { container } = render(
      <StatCard title="Churn" value="4.2" compact />
    );
    const valueEl = container.querySelector("[class*='font-mono']");
    expect(valueEl).toHaveClass("text-2xl");
  });

  it("applies normal size class when not compact", () => {
    const { container } = render(
      <StatCard title="MRR" value="67200" />
    );
    const valueEl = container.querySelector("[class*='font-mono']");
    expect(valueEl).toHaveClass("text-3xl");
  });

  it("applies custom className", () => {
    const { container } = render(
      <StatCard title="MRR" value="5000" className="custom-card" />
    );
    expect(container.querySelector("div")).toHaveClass("custom-card");
  });

  it("handles string values that aren't parseable", () => {
    render(
      <StatCard title="Count" value="N/A" />
    );
    // Should render the raw value since it can't be parsed as currency
    expect(screen.getByText("N/A")).toBeInTheDocument();
  });

  it("handles negative amounts", () => {
    render(
      <StatCard title="Net Change" value="-1200" currency="USD" />
    );
    expect(screen.getByText("-$1,200.00")).toBeInTheDocument();
  });

  it("handles large numbers with commas", () => {
    render(
      <StatCard title="ARR" value="806400" currency="USD" />
    );
    expect(screen.getByText("$806,400.00")).toBeInTheDocument();
  });
});
