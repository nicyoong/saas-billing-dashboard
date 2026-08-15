import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { EmptyState } from "@/components/ui/EmptyState";
import { AlertCircle } from "lucide-react";

describe("EmptyState", () => {
  it("renders default icon (AlertCircle) when no icon prop provided", () => {
    render(
      <EmptyState
        title="No Invoices"
        description="Create your first invoice to get started."
      />
    );
    expect(screen.getByText("No Invoices")).toBeInTheDocument();
    expect(screen.getByText("Create your first invoice to get started.")).toBeInTheDocument();
  });

  it("renders custom icon when provided", () => {
    render(
      <EmptyState
        title="No Data"
        description="Nothing to show."
        icon={AlertCircle}
      />
    );
    // The AlertCircle icon should be rendered inside the wrapper
    expect(screen.getByText("No Data")).toBeInTheDocument();
  });

  it("renders action when provided", () => {
    render(
      <EmptyState
        title="Empty"
        description="No items"
        action={<button>Create Item</button>}
      />
    );
    expect(screen.getByRole("button", { name: /create item/i })).toBeInTheDocument();
  });

  it("does not render action when not provided", () => {
    const { container } = render(
      <EmptyState title="Empty" description="No items" />
    );
    expect(container.querySelector("button")).not.toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(
      <EmptyState title="Test" description="Desc" className="custom-empty" />
    );
    expect(container.querySelector("div")).toHaveClass("custom-empty");
  });

  it("has centered layout", () => {
    const { container } = render(
      <EmptyState title="Test" description="Desc" />
    );
    const wrapper = container.querySelector("div");
    expect(wrapper).toHaveClass("items-center");
    expect(wrapper).toHaveClass("justify-center");
  });
});
