import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import RevenueRecognitionPage from "@/app/reports/revenue/page";

describe("RevenueRecognitionPage", () => {
  it("renders page title", () => {
    render(<RevenueRecognitionPage />);
    // Title appears twice (eyebrow and heading), use getAllByText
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

  it("shows total recognized revenue", () => {
    render(<RevenueRecognitionPage />);
    // Sum of all recognized: 42500 + 47800 + 51200 + 54900 + 58100 + 61500 + 64800 + 67200 = 448000
    // Displayed as 448K
    expect(screen.getByText("448K")).toBeInTheDocument();
  });

  it("shows total deferred revenue", () => {
    render(<RevenueRecognitionPage />);
    // Sum of all deferred: 5000 + 5300 + 4900 + 5100 + 4800 + 5200 + 4600 + 4900 = 39800
    // Displayed as 39.8K
    expect(screen.getByText("39.8K")).toBeInTheDocument();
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

  it("shows latest month revenue", () => {
    render(<RevenueRecognitionPage />);
    // Latest month (Aug 2026) recognized: 67200
    expect(screen.getByText("67.2K")).toBeInTheDocument();
  });

  it("shows recognition ratio", () => {
    render(<RevenueRecognitionPage />);
    // Recognition ratio for latest month: 67200 / 72100 = 93.2%
    expect(screen.getByText("93.2%")).toBeInTheDocument();
  });
});
