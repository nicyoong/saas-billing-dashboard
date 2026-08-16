import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import SettingsPage from "@/app/settings/page";
import { ToastProvider } from "@/components/ui/Toast";

// Mock useToast to avoid context issues
vi.mock("@/components/ui/Toast", () => ({
  ToastProvider: ({ children }: { children: React.ReactNode }) => <>{children}</>,
  useToast: () => ({ toast: vi.fn() }),
}));

describe("SettingsPage", () => {
  it("renders page title", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    expect(screen.getByText("Settings")).toBeInTheDocument();
  });

  it("renders all tabs", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    expect(screen.getByText("Company")).toBeInTheDocument();
    expect(screen.getByText("Billing")).toBeInTheDocument();
    expect(screen.getByText("Tax")).toBeInTheDocument();
    expect(screen.getByText("Payment Methods")).toBeInTheDocument();
    expect(screen.getByText("Team")).toBeInTheDocument();
    expect(screen.getByText("Integrations")).toBeInTheDocument();
    expect(screen.getByText("Notifications")).toBeInTheDocument();
  });

  it("shows team management section", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText("Team"));
    expect(screen.getByText("Team Management")).toBeInTheDocument();
  });

  it("switches to Billing tab", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText("Billing"));
    expect(screen.getByText("Billing Configuration")).toBeInTheDocument();
  });

  it("switches to Tax tab", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText("Tax"));
    expect(screen.getByText("Tax Configuration")).toBeInTheDocument();
  });

  it("has company name input", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    const input = screen.getByLabelText(/company name/i);
    expect(input).toBeInTheDocument();
    expect(input).toHaveValue("Acme SaaS, Inc.");
  });

  it("has support email input", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    const input = screen.getByLabelText(/support email/i);
    expect(input).toBeInTheDocument();
    expect(input).toHaveValue("support@acmesaas.com");
  });

  it("has address input", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    const input = screen.getByLabelText(/address/i);
    expect(input).toBeInTheDocument();
    expect(input).toHaveValue("123 Business St, Suite 100, San Francisco, CA 94105");
  });

  it("has website input", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    const input = screen.getByLabelText(/website/i);
    expect(input).toBeInTheDocument();
    expect(input).toHaveValue("https://acmesaas.com");
  });

  it("has upload logo button", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    expect(screen.getByText("Upload Logo")).toBeInTheDocument();
  });

  it("shows save button", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    expect(screen.getByText("Save Changes")).toBeInTheDocument();
  });

  it("shows cancel button", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    expect(screen.getByText("Cancel")).toBeInTheDocument();
  });

  it("switches to Integrations tab", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText("Integrations"));
    expect(screen.getByText("Integrations")).toBeInTheDocument();
  });

  it("switches to Notifications tab", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText("Notifications"));
    expect(screen.getByText("Notification Preferences")).toBeInTheDocument();
  });

  it("has currency select in billing tab", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText("Billing"));
    expect(screen.getByLabelText(/default currency/i)).toBeInTheDocument();
  });

  it("has invoice prefix input", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText("Billing"));
    expect(screen.getByLabelText(/invoice numbering prefix/i)).toBeInTheDocument();
  });

  it("has payment terms select", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText("Billing"));
    expect(screen.getByLabelText(/default payment terms/i)).toBeInTheDocument();
  });

  it("has tax jurisdiction select", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText("Tax"));
    expect(screen.getByLabelText(/tax jurisdiction/i)).toBeInTheDocument();
  });

  it("has tax rate input", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText("Tax"));
    expect(screen.getByLabelText(/tax rate/i)).toBeInTheDocument();
  });

  it("shows notification checkboxes", () => {
    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText("Notifications"));
    expect(screen.getByText("Invoice created")).toBeInTheDocument();
    expect(screen.getByText("Payment received")).toBeInTheDocument();
    expect(screen.getByText("Payment failed")).toBeInTheDocument();
  });

  it("save button triggers toast", async () => {
    const mockToast = vi.fn();
    vi.mocked(await import("@/components/ui/Toast")).useToast = () => ({ toast: mockToast });

    render(
      <ToastProvider>
        <SettingsPage />
      </ToastProvider>
    );

    fireEvent.click(screen.getByText("Save Changes"));
    await waitFor(() => {
      expect(mockToast).toHaveBeenCalledWith(expect.objectContaining({
        type: "success",
        title: "Settings saved",
      }));
    });
  });
});
