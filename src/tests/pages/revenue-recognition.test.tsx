import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import RevenueRecognitionPage from "@/app/reports/revenue/page";

describe("RevenueRecognitionPage", () => {
  it("renders page title", () => {
    render(<RevenueRecognitionPage />);
    const titles = screen.getAllByText("Revenue Recognition");
    expect(titles.length).toBeGreaterThan(0);
  });

  it("renders KPI cards", () => {
    render(<RevenueRecognitionPage />);
    expect(screen.getByText("Total Recognized")).toBeInTheDocument();
    expect(screen.getByText("Total Deferred")).toBeInTheDocument();
    expect(screen.getByText("Current MRR")).toBeInTheDocument();
    expect(screen.getByText("Recognition Ratio")).toBeInTheDocument();
  });

  it("renders revenue table", () => {
    render(<RevenueRecognitionPage />);
    expect(screen.getByText("Jan 2026")).toBeInTheDocument();
    expect(screen.getByText("Aug 2026")).toBeInTheDocument();
  });

  it("shows revenue waterfall", () => {
    render(<RevenueRecognitionPage />);
    expect(screen.getByText("Beginning Balance")).toBeInTheDocument();
    expect(screen.getByText("New Revenue")).toBeInTheDocument();
    expect(screen.getByText("Expansion")).toBeInTheDocument();
    expect(screen.getByText("Contraction")).toBeInTheDocument();
    expect(screen.getByText("Churn")).toBeInTheDocument();
    expect(screen.getByText("Ending Balance")).toBeInTheDocument();
  });

  it("shows compliance indicators", () => {
    render(<RevenueRecognitionPage />);
    expect(screen.getByText("ASC 606 Compliant")).toBeInTheDocument();
    expect(screen.getByText("Revenue Recognition Policy")).toBeInTheDocument();
    expect(screen.getByText("Deferred Revenue Tracking")).toBeInTheDocument();
    expect(screen.getByText("Audit Trail")).toBeInTheDocument();
  });

  it("has export button", () => {
    render(<RevenueRecognitionPage />);
    expect(screen.getByText("Export for Accounting")).toBeInTheDocument();
  });

  it("has period selector", () => {
    render(<RevenueRecognitionPage />);
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });
});
