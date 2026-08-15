import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { Badge, SubscriptionStatusBadge, InvoiceStatusBadge } from "@/components/ui/Badge";

describe("Badge component", () => {
  it("renders children", () => {
    render(<Badge>Active</Badge>);
    expect(screen.getByText("Active")).toBeInTheDocument();
  });

  it("applies default variant styles", () => {
    const { container } = render(<Badge>Badge</Badge>);
    const el = container.querySelector("span");
    expect(el).toHaveClass("bg-surface-muted");
    expect(el).toHaveClass("text-foreground");
  });

  it("applies secondary variant", () => {
    const { container } = render(<Badge variant="secondary">Secondary</Badge>);
    expect(container.querySelector("span")).toHaveClass("border-border");
  });

  it("applies outline variant", () => {
    const { container } = render(<Badge variant="outline">Outline</Badge>);
    const el = container.querySelector("span");
    expect(el).toHaveClass("border-border");
    expect(el).toHaveClass("bg-transparent");
  });

  it("merges custom className", () => {
    const { container } = render(<Badge className="custom">Text</Badge>);
    expect(container.querySelector("span")).toHaveClass("custom");
  });
});

describe("SubscriptionStatusBadge", () => {
  const statuses: Array<{ status: "active" | "past-due" | "canceled" | "churned" | "trial" | "paused"; label: string }> = [
    { status: "active", label: "Active" },
    { status: "past-due", label: "Past Due" },
    { status: "canceled", label: "Canceled" },
    { status: "churned", label: "Churned" },
    { status: "trial", label: "Trial" },
    { status: "paused", label: "Paused" },
  ];

  for (const { status, label } of statuses) {
    it(`renders "${label}" for status "${status}"`, () => {
      render(<SubscriptionStatusBadge status={status} />);
      expect(screen.getByText(label)).toBeInTheDocument();
    });
  }

  it("active badge has emerald/green styling", () => {
    const { container } = render(<SubscriptionStatusBadge status="active" />);
    const el = container.querySelector("span");
    expect(el).toHaveClass("text-primary");
    expect(el).toHaveClass("bg-primary/10");
  });

  it("past-due badge has amber styling", () => {
    const { container } = render(<SubscriptionStatusBadge status="past-due" />);
    expect(container.querySelector("span")).toHaveClass("text-amber-500");
  });

  it("canceled badge has red styling", () => {
    const { container } = render(<SubscriptionStatusBadge status="canceled" />);
    expect(container.querySelector("span")).toHaveClass("text-red-400");
  });

  it("churned badge has red styling", () => {
    const { container } = render(<SubscriptionStatusBadge status="churned" />);
    expect(container.querySelector("span")).toHaveClass("text-red-400");
  });

  it("trial badge has blue styling", () => {
    const { container } = render(<SubscriptionStatusBadge status="trial" />);
    expect(container.querySelector("span")).toHaveClass("text-blue-400");
  });

  it("paused badge has gray styling", () => {
    const { container } = render(<SubscriptionStatusBadge status="paused" />);
    expect(container.querySelector("span")).toHaveClass("text-gray-400");
  });

  it("applies custom className", () => {
    const { container } = render(<SubscriptionStatusBadge status="active" className="custom" />);
    expect(container.querySelector("span")).toHaveClass("custom");
  });

  it("includes a dot indicator span", () => {
    const { container } = render(<SubscriptionStatusBadge status="active" />);
    const dots = container.querySelectorAll("span");
    // Should have at least 2 spans: outer badge and inner dot
    expect(dots.length).toBeGreaterThanOrEqual(2);
  });
});

describe("InvoiceStatusBadge", () => {
  const statuses: Array<{ status: "paid" | "pending" | "failed" | "refunded" | "void"; label: string }> = [
    { status: "paid", label: "Paid" },
    { status: "pending", label: "Pending" },
    { status: "failed", label: "Failed" },
    { status: "refunded", label: "Refunded" },
    { status: "void", label: "Void" },
  ];

  for (const { status, label } of statuses) {
    it(`renders "${label}" for status "${status}"`, () => {
      render(<InvoiceStatusBadge status={status} />);
      expect(screen.getByText(label)).toBeInTheDocument();
    });
  }

  it("paid badge is green", () => {
    const { container } = render(<InvoiceStatusBadge status="paid" />);
    expect(container.querySelector("span")).toHaveClass("text-primary");
  });

  it("failed badge is red", () => {
    const { container } = render(<InvoiceStatusBadge status="failed" />);
    expect(container.querySelector("span")).toHaveClass("text-red-400");
  });

  it("pending badge is blue", () => {
    const { container } = render(<InvoiceStatusBadge status="pending" />);
    expect(container.querySelector("span")).toHaveClass("text-blue-400");
  });

  it("refunded badge is amber", () => {
    const { container } = render(<InvoiceStatusBadge status="refunded" />);
    expect(container.querySelector("span")).toHaveClass("text-amber-500");
  });

  it("void badge is gray", () => {
    const { container } = render(<InvoiceStatusBadge status="void" />);
    expect(container.querySelector("span")).toHaveClass("text-gray-400");
  });
});
