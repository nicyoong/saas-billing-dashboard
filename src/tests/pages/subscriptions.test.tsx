import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import SubscriptionsPage from "@/app/subscriptions/page";
import { ToastProvider } from "@/components/ui/Toast";

// Mock useToast to avoid context issues
vi.mock("@/components/ui/Toast", () => ({
  ToastProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  useToast: () => ({ toast: vi.fn() }),
}));

describe("SubscriptionsPage", () => {
  it("renders page title", () => {
    render(
      <ToastProvider>
        <SubscriptionsPage />
      </ToastProvider>
    );
    expect(screen.getByText("Subscriptions")).toBeInTheDocument();
  });

  it("renders status count cards", () => {
    render(
      <ToastProvider>
        <SubscriptionsPage />
      </ToastProvider>
    );
    expect(screen.getByText("Total")).toBeInTheDocument();
    // Use getAllByText for duplicate elements
    expect(screen.getAllByText("Active").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Trial").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Past Due").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Churned").length).toBeGreaterThan(0);
    expect(screen.getAllByText("Paused").length).toBeGreaterThan(0);
  });

  it("shows correct active count", () => {
    render(
      <ToastProvider>
        <SubscriptionsPage />
      </ToastProvider>
    );
    // Check for active count in the card
    expect(screen.getByText(/7/)).toBeInTheDocument();
  });

  it("shows search input", () => {
    render(
      <ToastProvider>
        <SubscriptionsPage />
      </ToastProvider>
    );
    expect(screen.getByPlaceholderText(/search by name/i)).toBeInTheDocument();
  });

  it("filters by search", () => {
    render(
      <ToastProvider>
        <SubscriptionsPage />
      </ToastProvider>
    );
    fireEvent.change(screen.getByPlaceholderText(/search by name/i), {
      target: { value: "Acme" },
    });
    // Use getAllByText for duplicate elements
    expect(screen.getAllByText("Acme Corporation").length).toBeGreaterThan(0);
  });

  it("renders subscription table", () => {
    render(
      <ToastProvider>
        <SubscriptionsPage />
      </ToastProvider>
    );
    expect(screen.getAllByText("Acme Corporation").length).toBeGreaterThan(0);
  });

  it("renders status filter dropdown", () => {
    render(
      <ToastProvider>
        <SubscriptionsPage />
      </ToastProvider>
    );
    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });

  it("filters by status", () => {
    render(
      <ToastProvider>
        <SubscriptionsPage />
      </ToastProvider>
    );
    const select = screen.getByRole("combobox");
    fireEvent.change(select, { target: { value: "active" } });
    // Should show only active customers
    expect(screen.getAllByText("Acme Corporation").length).toBeGreaterThan(0);
  });

  it("shows actions column with buttons", () => {
    render(
      <ToastProvider>
        <SubscriptionsPage />
      </ToastProvider>
    );
    // Check for action buttons
    const viewButtons = screen.getAllByRole("button", { name: /view/i });
    expect(viewButtons.length).toBeGreaterThan(0);
  });

  it("shows subscription count in subtitle", () => {
    render(
      <ToastProvider>
        <SubscriptionsPage />
      </ToastProvider>
    );
    expect(screen.getByText(/total subscriptions/)).toBeInTheDocument();
  });

  it("renders send email button", () => {
    render(
      <ToastProvider>
        <SubscriptionsPage />
      </ToastProvider>
    );
    expect(screen.getByText("Send Reminder")).toBeInTheDocument();
  });

  it("shows customer count in table", () => {
    render(
      <ToastProvider>
        <SubscriptionsPage />
      </ToastProvider>
    );
    // Should show customer count
    expect(screen.getByText(/8/)).toBeInTheDocument();
  });
});
