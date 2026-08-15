import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { CurrencyDisplay } from "@/components/data/CurrencyDisplay";

describe("CurrencyDisplay", () => {
  it("renders dollar amount with USD symbol", () => {
    render(<CurrencyDisplay amount={1234.5} />);
    expect(screen.getByText("$1,234.50")).toBeInTheDocument();
  });

  it("renders EUR amount with euro symbol", () => {
    render(<CurrencyDisplay amount={999} currency="EUR" />);
    expect(screen.getByText("€999.00")).toBeInTheDocument();
  });

  it("hides symbol when showSymbol is false", () => {
    render(<CurrencyDisplay amount={500} showSymbol={false} />);
    expect(screen.getByText("500.00")).toBeInTheDocument();
    expect(screen.queryByText("$")).not.toBeInTheDocument();
  });

  it("formats in compact mode", () => {
    render(<CurrencyDisplay amount={1500000} format="compact" />);
    expect(screen.getByText("$1.5M")).toBeInTheDocument();
  });

  it("formats in compact K mode", () => {
    render(<CurrencyDisplay amount={2500} format="compact" />);
    expect(screen.getByText("$2.5K")).toBeInTheDocument();
  });

  it("formats in decimals mode", () => {
    render(<CurrencyDisplay amount={999.9} format="decimals" />);
    expect(screen.getByText("999.90")).toBeInTheDocument();
  });

  it("handles negative amounts", () => {
    render(<CurrencyDisplay amount={-500} />);
    expect(screen.getByText("-$500.00")).toBeInTheDocument();
  });

  it("handles zero", () => {
    render(<CurrencyDisplay amount={0} />);
    expect(screen.getByText("$0.00")).toBeInTheDocument();
  });

  it("handles MYR currency", () => {
    render(<CurrencyDisplay amount={1500} currency="MYR" />);
    // MYR uses RM as symbol
    expect(screen.getByText("RM1,500.00")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <CurrencyDisplay amount={500} className="custom-text" />
    );
    expect(container.querySelector("span")).toHaveClass("custom-text");
  });

  it("compact mode handles exact millions", () => {
    render(<CurrencyDisplay amount={2000000} format="compact" />);
    expect(screen.getByText("$2.0M")).toBeInTheDocument();
  });

  it("compact mode handles negative thousands", () => {
    render(<CurrencyDisplay amount={-1500} format="compact" />);
    expect(screen.getByText("-$1.5K")).toBeInTheDocument();
  });
});
