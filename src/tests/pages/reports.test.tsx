import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ReportsPage from "@/app/reports/page";

describe("ReportsPage", () => {
  it("renders page title", () => {
    render(<ReportsPage />);
    expect(screen.getByText("MRR & Revenue Reports")).toBeInTheDocument();
  });

  it("renders KPI cards", () => {
    render(<ReportsPage />);
    expect(screen.getByText("Current MRR")).toBeInTheDocument();
    expect(screen.getByText("Projected ARR")).toBeInTheDocument();
    expect(screen.getByText("MoM Growth")).toBeInTheDocument();
    expect(screen.getByText("Net Revenue Retention")).toBeInTheDocument();
  });

  it("shows MRR value", () => {
    render(<ReportsPage />);
    // Latest MRR is 67,200 → compact: 67.2K
    expect(screen.getByText("67.2K")).toBeInTheDocument();
  });

  it("shows MoM growth percentage", () => {
    render(<ReportsPage />);
    // (67200 - 64800) / 64800 = 3.7%
    expect(screen.getByText("3.7%")).toBeInTheDocument();
  });

  it("renders MRR breakdown table", () => {
    render(<ReportsPage />);
    expect(screen.getByText("MRR Breakdown")).toBeInTheDocument();
  });

  it("shows all 8 months in table", () => {
    render(<ReportsPage />);
    expect(screen.getByText("Jan 2026")).toBeInTheDocument();
    expect(screen.getByText("Aug 2026")).toBeInTheDocument();
  });

  it("has export button", () => {
    render(<ReportsPage />);
    expect(screen.getByText("Export Report")).toBeInTheDocument();
  });
});
