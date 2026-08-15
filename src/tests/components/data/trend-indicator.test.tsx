import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { TrendIndicator } from "@/components/data/TrendIndicator";

describe("TrendIndicator", () => {
  it("shows upward arrow and percentage for positive change", () => {
    render(<TrendIndicator value={110} compareValue={100} />);
    // The component renders the percentage in a span with font-mono class
    expect(screen.getByText("10.0%")).toBeInTheDocument();
  });

  it("shows downward arrow for negative change", () => {
    render(<TrendIndicator value={90} compareValue={100} />);
    expect(screen.getByText("10.0%")).toBeInTheDocument();
  });

  it("shows neutral indicator when change is zero", () => {
    render(<TrendIndicator value={100} compareValue={100} />);
    // change is 0, so it should show 0.0%
    expect(screen.getByText("0.0%")).toBeInTheDocument();
  });

  it("shows label when provided", () => {
    render(<TrendIndicator value={110} compareValue={100} label="vs last month" />);
    expect(screen.getByText("vs last month")).toBeInTheDocument();
  });

  it("does not show label when not provided", () => {
    const { container } = render(<TrendIndicator value={110} compareValue={100} />);
    expect(container.textContent).not.toContain("vs last month");
  });

  it("applies size classes", () => {
    const { container: sm } = render(<TrendIndicator value={110} compareValue={100} size="sm" />);
    expect(sm.querySelector("span")).toHaveClass("text-xs");

    const { container: lg } = render(<TrendIndicator value={110} compareValue={100} size="lg" />);
    expect(lg.querySelector("span")).toHaveClass("text-sm");
  });

  it("applies custom className", () => {
    const { container } = render(
      <TrendIndicator value={110} compareValue={100} className="custom" />
    );
    expect(container.querySelector("span")).toHaveClass("custom");
  });

  it("uses absolute value for percentage display", () => {
    render(<TrendIndicator value={80} compareValue={100} />);
    expect(screen.getByText("20.0%")).toBeInTheDocument();
  });

  it("handles very small percentage changes", () => {
    render(<TrendIndicator value={100.1} compareValue={100} />);
    expect(screen.getByText("0.1%")).toBeInTheDocument();
  });

  it("handles large percentage changes", () => {
    render(<TrendIndicator value={500} compareValue={100} />);
    expect(screen.getByText("400.0%")).toBeInTheDocument();
  });

  it("shows value as percentage when no compareValue", () => {
    const { container } = render(<TrendIndicator value={100} />);
    expect(container.textContent).toContain("100.0%");
  });

  it("colors positive trend emerald", () => {
    const { container } = render(<TrendIndicator value={110} compareValue={100} />);
    expect(container.querySelector("span")).toHaveClass("text-emerald-400");
  });

  it("colors negative trend red", () => {
    const { container } = render(<TrendIndicator value={90} compareValue={100} />);
    expect(container.querySelector("span")).toHaveClass("text-red-400");
  });
});
