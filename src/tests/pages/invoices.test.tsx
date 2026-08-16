import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import InvoicesPage from "@/app/invoices/page";
import { ToastProvider } from "@/components/ui/Toast";

// Mock useToast to avoid context issues
vi.mock("@/components/ui/Toast", () => ({
  ToastProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  useToast: () => ({ toast: vi.fn() }),
}));

describe("InvoicesPage", () => {
  it("renders page title", () => {
    render(
      <ToastProvider>
        <InvoicesPage />
      </ToastProvider>
    );
    expect(screen.getByText("Invoices")).toBeInTheDocument();
  });

  it("renders stats cards", () => {
    render(
      <ToastProvider>
        <InvoicesPage />
      </ToastProvider>
    );
    expect(screen.getByText("Total Invoiced")).toBeInTheDocument();
    expect(screen.getByText("Collected This Month")).toBeInTheDocument();
    expect(screen.getByText("Pending")).toBeInTheDocument();
    expect(screen.getByText("Outstanding")).toBeInTheDocument();
  });

  it("renders search input", () => {
    render(
      <ToastProvider>
        <InvoicesPage />
      </ToastProvider>
    );
    expect(screen.getByPlaceholderText(/search by invoice/i)).toBeInTheDocument();
  });

  it("renders status filter dropdown", () => {
    render(
      <ToastProvider>
        <InvoicesPage />
      </ToastProvider>
    );
    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });

  it("renders invoice table with data", () => {
    render(
      <ToastProvider>
        <InvoicesPage />
      </ToastProvider>
    );
    expect(screen.getByText("INV-2026-0001")).toBeInTheDocument();
    expect(screen.getByText("Acme Corporation")).toBeInTheDocument();
  });

  it("filters by search term", () => {
    render(
      <ToastProvider>
        <InvoicesPage />
      </ToastProvider>
    );
    fireEvent.change(screen.getByPlaceholderText(/search by invoice/i), {
      target: { value: "Globex" },
    });
    expect(screen.getByText("Globex Industries")).toBeInTheDocument();
    expect(screen.queryByText("Acme Corporation")).not.toBeInTheDocument();
  });

  it("shows correct total invoiced amount", () => {
    render(
      <ToastProvider>
        <InvoicesPage />
      </ToastProvider>
    );
    // Total from mock data: 499 + 1299 + 199 + 2499 + 1999 + 599 + 1783.81 + 0 = 8878.81
    expect(screen.getByText("$8,878.81")).toBeInTheDocument();
  });

  it("shows actions column with buttons", () => {
    render(
      <ToastProvider>
        <InvoicesPage />
      </ToastProvider>
    );
    // Check for action buttons
    const viewButtons = screen.getAllByRole("button", { name: /view/i });
    expect(viewButtons.length).toBeGreaterThan(0);
  });

  it("renders export button", () => {
    render(
      <ToastProvider>
        <InvoicesPage />
      </ToastProvider>
    );
    expect(screen.getByText("Export CSV")).toBeInTheDocument();
  });

  it("renders send reminders button", () => {
    render(
      <ToastProvider>
        <InvoicesPage />
      </ToastProvider>
    );
    expect(screen.getByText("Send Reminders")).toBeInTheDocument();
  });

  it("filters by status", () => {
    render(
      <ToastProvider>
        <InvoicesPage />
      </ToastProvider>
    );
    const select = screen.getByRole("combobox");
    fireEvent.change(select, { target: { value: "paid" } });
    // Should show only paid invoices
    expect(screen.getByText("Acme Corporation")).toBeInTheDocument();
  });

  it("shows invoice count in subtitle", () => {
    render(
      <ToastProvider>
        <InvoicesPage />
      </ToastProvider>
    );
    expect(screen.getByText(/invoices/i)).toBeInTheDocument();
  });
});
