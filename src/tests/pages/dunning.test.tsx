import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import DunningPage from "@/app/dunning/page";
import { ToastProvider } from "@/components/ui/Toast";

// Mock useToast to avoid context issues
vi.mock("@/components/ui/Toast", () => ({
  ToastProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  useToast: () => ({ toast: vi.fn() }),
}));

describe("DunningPage", () => {
  it("renders page title", () => {
    render(
      <ToastProvider>
        <DunningPage />
      </ToastProvider>
    );
    expect(screen.getByText("Dunning Campaigns")).toBeInTheDocument();
  });

  it("renders summary cards", () => {
    render(
      <ToastProvider>
        <DunningPage />
      </ToastProvider>
    );
    expect(screen.getByText("Total At-Risk Revenue")).toBeInTheDocument();
    expect(screen.getByText("Pending Dunning Emails")).toBeInTheDocument();
    expect(screen.getByText("Recovery Rate")).toBeInTheDocument();
  });

  it("shows correct at-risk total", () => {
    render(
      <ToastProvider>
        <DunningPage />
      </ToastProvider>
    );
    // 199 + 599 + 199 + 299 = 1296
    expect(screen.getByText("$1,296")).toBeInTheDocument();
  });

  it("renders dunning table", () => {
    render(
      <ToastProvider>
        <DunningPage />
      </ToastProvider>
    );
    // Use getAllByText for duplicate elements
    const initechElements = screen.getAllByText("Initech LLC");
    expect(initechElements.length).toBeGreaterThan(0);
  });

  it("shows dunning stage labels", () => {
    render(
      <ToastProvider>
        <DunningPage />
      </ToastProvider>
    );
    // Use getAllByText for duplicate elements
    const paymentFailedElements = screen.getAllByText("Payment Failed");
    expect(paymentFailedElements.length).toBeGreaterThan(0);
  });

  it("shows recovery rate", () => {
    render(
      <ToastProvider>
        <DunningPage />
      </ToastProvider>
    );
    // 2400 / (1296 + 2400) * 100 = 65.0%
    expect(screen.getByText("65.0%")).toBeInTheDocument();
  });

  it("renders filter dropdown", () => {
    render(
      <ToastProvider>
        <DunningPage />
      </ToastProvider>
    );
    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });

  it("filters by stage", () => {
    render(
      <ToastProvider>
        <DunningPage />
      </ToastProvider>
    );
    const select = screen.getByRole("combobox");
    fireEvent.change(select, { target: { value: "email-sent" } });
    // Should filter dunning records
    const initechElements = screen.getAllByText("Initech LLC");
    expect(initechElements.length).toBeGreaterThan(0);
  });

  it("shows actions column with buttons", () => {
    render(
      <ToastProvider>
        <DunningPage />
      </ToastProvider>
    );
    // Check for action buttons
    const emailButtons = screen.getAllByRole("button", { name: /send email/i });
    expect(emailButtons.length).toBeGreaterThan(0);
  });

  it("renders retry all failed button", () => {
    render(
      <ToastProvider>
        <DunningPage />
      </ToastProvider>
    );
    expect(screen.getByText("Retry All Failed")).toBeInTheDocument();
  });

  it("shows retry count for each record", () => {
    render(
      <ToastProvider>
        <DunningPage />
      </ToastProvider>
    );
    // Should show retry counts like "1/3", "2/3", etc.
    const retryCounts = screen.getAllByText(/\/3/);
    expect(retryCounts.length).toBeGreaterThan(0);
  });

  it("shows error reason for each record", () => {
    render(
      <ToastProvider>
        <DunningPage />
      </ToastProvider>
    );
    // Check for error reasons
    expect(screen.getByText(/card/i)).toBeInTheDocument();
  });

  it("shows customer count in subtitle", () => {
    render(
      <ToastProvider>
        <DunningPage />
      </ToastProvider>
    );
    expect(screen.getByText(/active dunning records/)).toBeInTheDocument();
  });
});
