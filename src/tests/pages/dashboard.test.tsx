import { describe, it, expect } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import DashboardContent from "@/app/dashboard/_components/DashboardContent";

describe("DashboardContent", () => {
  it("renders the page title", () => {
    render(<DashboardContent />);
    expect(screen.getByText("Revenue Overview")).toBeInTheDocument();
  });

  it("renders fiscal period info", () => {
    render(<DashboardContent />);
    expect(screen.getByText(/FY2026 Q3/i)).toBeInTheDocument();
  });

  it("renders MRR stat card with value", () => {
    render(<DashboardContent />);
    expect(screen.getByText("Monthly Recurring Revenue")).toBeInTheDocument();
  });

  it("renders ARR stat card", () => {
    render(<DashboardContent />);
    expect(screen.getByText("Annual Run Rate")).toBeInTheDocument();
  });

  it("renders Churn Rate stat card", () => {
    render(<DashboardContent />);
    expect(screen.getByText("Churn Rate")).toBeInTheDocument();
  });

  it("renders At-Risk Revenue stat card", () => {
    render(<DashboardContent />);
    expect(screen.getByText("At-Risk Revenue")).toBeInTheDocument();
  });

  it("renders MRR trajectory chart title", () => {
    render(<DashboardContent />);
    expect(screen.getByText(/MRR Trajectory/i)).toBeInTheDocument();
  });

  it("renders Dunning Pipeline section", () => {
    render(<DashboardContent />);
    expect(screen.getByText("Dunning Pipeline")).toBeInTheDocument();
  });

  it("renders Cohort Heatmap section", () => {
    render(<DashboardContent />);
    expect(screen.getByText(/Customer Retention Cohort/i)).toBeInTheDocument();
  });

  it("renders Recent Subscriptions section", () => {
    render(<DashboardContent />);
    expect(screen.getByText("Recent Subscriptions")).toBeInTheDocument();
  });

  it("renders customer table with first customer", () => {
    render(<DashboardContent />);
    expect(screen.getByText("Acme Corporation")).toBeInTheDocument();
  });

  it("displays MRR trend indicator", () => {
    render(<DashboardContent />);
    // MRR went from 64800 to 67200 = +3.7%
    expect(screen.getByText(/3\.7%/i)).toBeInTheDocument();
  });

  it("shows at least 5 customer rows in table", () => {
    render(<DashboardContent />);
    const rows = screen.getAllByRole("row");
    // Header + 5 data rows = 6
    expect(rows.length).toBeGreaterThanOrEqual(6);
  });
});
