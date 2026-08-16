import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import InvoiceDetailPage from "@/app/invoices/[id]/page";
import { ToastProvider } from "@/components/ui/Toast";

// Mock useToast to avoid context issues
vi.mock("@/components/ui/Toast", () => ({
  ToastProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  useToast: () => ({ toast: vi.fn() }),
}));

describe("InvoiceDetailPage", () => {
  const renderPage = () => {
    return render(
      <ToastProvider>
        <InvoiceDetailPage params={{ id: "INV-2026-0001" }} />
      </ToastProvider>
    );
  };

  it("renders page title with invoice ID", () => {
    renderPage();
    // Invoice ID appears multiple times
    const invoiceIds = screen.getAllByText("INV-2026-0001");
    expect(invoiceIds.length).toBeGreaterThan(0);
  });

  it("shows customer name", () => {
    renderPage();
    expect(screen.getByText("Acme Corporation")).toBeInTheDocument();
  });

  it("renders invoice status badge", () => {
    renderPage();
    expect(screen.getByText("Paid")).toBeInTheDocument();
  });

  it("renders invoice summary section", () => {
    renderPage();
    expect(screen.getByText("Invoice Summary")).toBeInTheDocument();
  });

  it("shows subtotal", () => {
    renderPage();
    // Subtotal appears multiple times
    const subtotals = screen.getAllByText("$499.00");
    expect(subtotals.length).toBeGreaterThan(0);
  });

  it("shows tax", () => {
    renderPage();
    expect(screen.getByText("$39.92")).toBeInTheDocument();
  });

  it("shows total", () => {
    renderPage();
    expect(screen.getByText("$538.92")).toBeInTheDocument();
  });

  it("shows balance due as zero for paid invoice", () => {
    renderPage();
    // Balance due appears multiple times
    const balances = screen.getAllByText("$0.00");
    expect(balances.length).toBeGreaterThan(0);
  });

  it("renders invoice information section", () => {
    renderPage();
    expect(screen.getByText("Invoice Information")).toBeInTheDocument();
  });

  it("shows issue date", () => {
    renderPage();
    expect(screen.getByText("Aug 1, 2026")).toBeInTheDocument();
  });

  it("shows due date", () => {
    renderPage();
    expect(screen.getByText("Aug 31, 2026")).toBeInTheDocument();
  });

  it("shows paid date", () => {
    renderPage();
    expect(screen.getByText("Aug 15, 2026")).toBeInTheDocument();
  });

  it("renders tabs", () => {
    renderPage();
    expect(screen.getByText("Invoice Details")).toBeInTheDocument();
    expect(screen.getByText("Payment History")).toBeInTheDocument();
    expect(screen.getByText("Activity Log")).toBeInTheDocument();
  });

  it("renders back button", () => {
    renderPage();
    expect(screen.getByText("Back")).toBeInTheDocument();
  });

  it("renders download PDF button", () => {
    renderPage();
    expect(screen.getByText("Download PDF")).toBeInTheDocument();
  });

  it("renders send to customer button", () => {
    renderPage();
    expect(screen.getByText("Send to Customer")).toBeInTheDocument();
  });

  it("shows breadcrumbs", () => {
    renderPage();
    expect(screen.getByText("Invoices")).toBeInTheDocument();
  });

  it("renders line items table", () => {
    renderPage();
    expect(screen.getByText("Line Items")).toBeInTheDocument();
  });

  it("shows line item description", () => {
    renderPage();
    expect(screen.getByText("Enterprise Plan - Monthly")).toBeInTheDocument();
  });

  it("shows line item quantity", () => {
    renderPage();
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  it("shows line item amount", () => {
    renderPage();
    const amounts = screen.getAllByText("$499.00");
    expect(amounts.length).toBeGreaterThan(0);
  });

  it("renders issue refund button for paid invoice", () => {
    renderPage();
    expect(screen.getByText("Issue Refund")).toBeInTheDocument();
  });
});
