import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import ChurnAnalysisPage from "@/app/reports/churn/page";

describe("ChurnAnalysisPage", () => {
  it("renders page title", () => {
    render(<ChurnAnalysisPage />);
    expect(screen.getByText("Customer Churn")).toBeInTheDocument();
  });

  it("renders KPI cards", () => {
    render(<ChurnAnalysisPage />);
    expect(screen.getByText("Churn Rate")).toBeInTheDocument();
    expect(screen.getByText("Customers Churned")).toBeInTheDocument();
    expect(screen.getByText("MRR Lost")).toBeInTheDocument();
    expect(screen.getByText("Win-Back Rate")).toBeInTheDocument();
  });

  it("shows churn rate", () => {
    render(<ChurnAnalysisPage />);
    expect(screen.getByText("4.2%")).toBeInTheDocument();
  });

  it("shows churn rate change", () => {
    render(<ChurnAnalysisPage />);
    // The change is shown as "↓ 0.5% vs last month"
    expect(screen.getByText(/0\.5%/)).toBeInTheDocument();
  });

  it("shows MRR lost", () => {
    render(<ChurnAnalysisPage />);
    // formatCompactNumber(2499) = "2.5K"
    expect(screen.getByText("2.5K")).toBeInTheDocument();
  });

  it("shows customers churned count", () => {
    render(<ChurnAnalysisPage />);
    expect(screen.getByText("3")).toBeInTheDocument();
  });

  it("shows win-back rate", () => {
    render(<ChurnAnalysisPage />);
    expect(screen.getByText("12.5%")).toBeInTheDocument();
  });

  it("renders churn reasons table", () => {
    render(<ChurnAnalysisPage />);
    expect(screen.getByText("Price too high")).toBeInTheDocument();
    expect(screen.getByText("Missing features")).toBeInTheDocument();
    expect(screen.getByText("Poor support")).toBeInTheDocument();
    expect(screen.getByText("Switched competitor")).toBeInTheDocument();
    expect(screen.getByText("Other")).toBeInTheDocument();
  });

  it("shows churn reason percentages", () => {
    render(<ChurnAnalysisPage />);
    expect(screen.getByText("35%")).toBeInTheDocument();
    expect(screen.getByText("28%")).toBeInTheDocument();
    expect(screen.getByText("21%")).toBeInTheDocument();
    expect(screen.getByText("14%")).toBeInTheDocument();
    expect(screen.getByText("2%")).toBeInTheDocument();
  });

  it("renders churned customers table", () => {
    render(<ChurnAnalysisPage />);
    expect(screen.getByText("Churned Customers")).toBeInTheDocument();
  });

  it("shows churned customer names", () => {
    render(<ChurnAnalysisPage />);
    // Check for churned customers from mock data
    expect(screen.getByText("Cyberdyne Systems")).toBeInTheDocument();
  });

  it("has date range selector", () => {
    render(<ChurnAnalysisPage />);
    expect(screen.getByRole("listbox")).toBeInTheDocument();
  });

  it("has export button", () => {
    render(<ChurnAnalysisPage />);
    expect(screen.getByText("Export Report")).toBeInTheDocument();
  });

  it("shows retention score", () => {
    render(<ChurnAnalysisPage />);
    // Retention score should be 95.8 (100 - 4.2)
    expect(screen.getByText("95.8")).toBeInTheDocument();
  });

  it("shows churn reason counts", () => {
    render(<ChurnAnalysisPage />);
    expect(screen.getByText("5 (35%)")).toBeInTheDocument();
    expect(screen.getByText("4 (28%)")).toBeInTheDocument();
  });
});
