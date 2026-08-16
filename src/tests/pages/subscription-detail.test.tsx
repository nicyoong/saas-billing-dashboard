import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import SubscriptionDetailPage from "@/app/subscriptions/[id]/page";
import { ToastProvider } from "@/components/ui/Toast";

vi.mock("@/components/ui/Toast", () => ({
  ToastProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  useToast: () => ({ toast: vi.fn() }),
}));

describe("SubscriptionDetailPage", () => {
  const renderPage = () => {
    return render(
      <ToastProvider>
        <SubscriptionDetailPage params={{ id: "cus_001" }} />
      </ToastProvider>
    );
  };

  it("renders page title with customer name", () => {
    renderPage();
    const names = screen.getAllByText("Acme Corporation");
    expect(names.length).toBeGreaterThan(0);
  });

  it("renders subscription status badge", () => {
    renderPage();
    expect(screen.getByText("Active")).toBeInTheDocument();
  });

  it("renders subscription summary section", () => {
    renderPage();
    expect(screen.getByText("Subscription Summary")).toBeInTheDocument();
  });

  it("shows billing cycle", () => {
    renderPage();
    const months = screen.getAllByText("Monthly");
    expect(months.length).toBeGreaterThan(0);
  });

  it("shows next billing date", () => {
    renderPage();
    expect(screen.getByText("Sep 1, 2026")).toBeInTheDocument();
  });

  it("renders tabs", () => {
    renderPage();
    expect(screen.getByText("Overview")).toBeInTheDocument();
    expect(screen.getByText("Billing History")).toBeInTheDocument();
    expect(screen.getByText("Usage")).toBeInTheDocument();
    expect(screen.getByText("Invoices")).toBeInTheDocument();
    expect(screen.getByText("Activity")).toBeInTheDocument();
    expect(screen.getByText("Notes")).toBeInTheDocument();
  });

  it("renders back button", () => {
    renderPage();
    expect(screen.getByText("Back")).toBeInTheDocument();
  });

  it("renders edit plan button", () => {
    renderPage();
    expect(screen.getByText("Edit Plan")).toBeInTheDocument();
  });

  it("renders send invoice button", () => {
    renderPage();
    expect(screen.getByText("Send Invoice")).toBeInTheDocument();
  });

  it("renders pause button", () => {
    renderPage();
    expect(screen.getByText("Pause")).toBeInTheDocument();
  });

  it("renders cancel button", () => {
    renderPage();
    expect(screen.getByText("Cancel")).toBeInTheDocument();
  });

  it("shows breadcrumbs", () => {
    renderPage();
    expect(screen.getByText("Subscriptions")).toBeInTheDocument();
  });

  it("renders activity section", () => {
    renderPage();
    expect(screen.getByText("Activity")).toBeInTheDocument();
  });
});
