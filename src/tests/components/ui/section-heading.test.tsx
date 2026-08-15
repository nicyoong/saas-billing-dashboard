import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { SectionHeading } from "@/components/ui/SectionHeading";

describe("SectionHeading", () => {
  it("renders title and eyebrow", () => {
    render(
      <SectionHeading eyebrow="Overview" title="Revenue Dashboard" subtitle="Monthly metrics" />
    );
    expect(screen.getByText("Overview")).toBeInTheDocument();
    expect(screen.getByText("Revenue Dashboard")).toBeInTheDocument();
  });

  it("does not render eyebrow when not provided", () => {
    const { container } = render(
      <SectionHeading title="Subscriptions" />
    );
    expect(screen.getByText("Subscriptions")).toBeInTheDocument();
    expect(container.querySelector("[class*='uppercase']")).not.toBeInTheDocument();
  });

  it("does not render subtitle when not provided", () => {
    const { container } = render(
      <SectionHeading title="Invoices" eyebrow="Management" />
    );
    expect(screen.getByText("Invoices")).toBeInTheDocument();
    expect(screen.getByText("Management")).toBeInTheDocument();
    expect(container.querySelector("[class*='text-sm']")).not.toBeInTheDocument();
  });

  it("renders action element when provided", () => {
    render(
      <SectionHeading
        title="Customers"
        action={<button>Export</button>}
      />
    );
    expect(screen.getByRole("button", { name: /export/i })).toBeInTheDocument();
  });

  it("does not render action when not provided", () => {
    const { container } = render(
      <SectionHeading title="No action" />
    );
    expect(container.querySelector("button")).not.toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <SectionHeading title="Custom" className="my-heading" />
    );
    expect(container.querySelector("div")).toHaveClass("my-heading");
  });

  it("eyebrow uses uppercase tracking-wider style", () => {
    const { container } = render(
      <SectionHeading eyebrow="TEST" title="Title" />
    );
    const eyebrow = container.querySelector("[class*='uppercase']");
    expect(eyebrow).toBeInTheDocument();
    expect(eyebrow).toHaveClass("text-primary");
  });
});
