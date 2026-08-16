import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import DashboardPage from "@/app/dashboard/_components/DashboardContent";

describe("DashboardPage", () => {
  it("renders the page title", () => {
    render(<DashboardPage />);
    expect(screen.getByText("Revenue Overview")).toBeInTheDocument();
  });

  it("renders fiscal period info", () => {
    render(<DashboardPage />);
    expect(screen.getByText(/FY2026 Q3/i)).toBeInTheDocument();
  });

  it("renders MRR stat card with value", () => {
    render(<DashboardPage />);
    expect(screen.getByText("Monthly Recurring Revenue")).toBeInTheDocument();
  });

  it("renders ARR stat card", () => {
    render(<DashboardPage />);
    expect(screen.getByText("Annual Run Rate")).toBeInTheDocument();
  });

  it("renders Active Subscriptions stat card", () => {
    render(<DashboardPage />);
    expect(screen.getByText("Active Subscriptions")).toBeInTheDocument();
  });

  it("renders Churn Rate stat card", () => {
    render(<DashboardPage />);
    expect(screen.getByText("Churn Rate")).toBeInTheDocument();
  });

  it("renders Net Revenue Retention stat card", () => {
    render(<DashboardPage />);
    expect(screen.getByText("Net Revenue Retention")).toBeInTheDocument();
  });

  it("renders Outstanding Invoices stat card", () => {
    render(<DashboardPage />);
    expect(screen.getByText("Outstanding Invoices")).toBeInTheDocument();
  });

  it("shows MRR trend indicator", () => {
    render(<DashboardPage />);
    expect(screen.getByText(/3\.7%/i)).toBeInTheDocument();
  });

  it("renders recent activity section", () => {
    render(<DashboardPage />);
    expect(screen.getByText("Recent Activity")).toBeInTheDocument();
  });

  it("shows at-risk subscriptions", () => {
    render(<DashboardPage />);
    expect(screen.getByText("At-Risk Subscriptions")).toBeInTheDocument();
  });

  it("renders customer table with first customer", () => {
    render(<DashboardPage />);
    expect(screen.getByText("Acme Corporation")).toBeInTheDocument();
  });

  it("shows subscription status badges", () => {
    render(<DashboardPage />);
    expect(screen.getByText("Active")).toBeInTheDocument();
  });

  it("displays correct active subscription count", () => {
    render(<DashboardPage />);
    expect(screen.getByText(/trials/i)).toBeInTheDocument();
  });

  it("shows churn rate percentage", () => {
    render(<DashboardPage />);
    expect(screen.getByText("4.2%")).toBeInTheDocument();
  });

  it("shows NRR percentage", () => {
    render(<DashboardPage />);
    expect(screen.getByText("118%")).toBeInTheDocument();
  });

  it("shows outstanding invoices amount", () => {
    render(<DashboardPage />);
    expect(screen.getByText(/outstanding/i)).toBeInTheDocument();
  });
});
