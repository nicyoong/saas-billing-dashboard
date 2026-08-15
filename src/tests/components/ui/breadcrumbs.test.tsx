import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";

describe("Breadcrumbs", () => {
  it("renders all breadcrumb items", () => {
    render(
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Invoices", href: "/invoices" },
          { label: "INV-2026-0001" },
        ]}
      />
    );
    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Invoices")).toBeInTheDocument();
    expect(screen.getByText("INV-2026-0001")).toBeInTheDocument();
  });

  it("renders items with href as links", () => {
    render(
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Subscriptions" },
        ]}
      />
    );
    const links = screen.getAllByRole("link");
    expect(links).toHaveLength(1); // Only the one with href
    expect(links[0]).toHaveAttribute("href", "/dashboard");
  });

  it("renders items without href as span", () => {
    render(
      <Breadcrumbs
        items={[
          { label: "Dashboard", href: "/dashboard" },
          { label: "Acme Corp" },
        ]}
      />
    );
    // The last item should not be a link
    const items = screen.getAllByText(/Dashboard|Acme Corp/);
    expect(items[1]).not.toHaveAttribute("href");
  });

  it("uses correct aria-label", () => {
    const { container } = render(
      <Breadcrumbs items={[{ label: "A" }, { label: "B" }]} />
    );
    const nav = container.querySelector("nav");
    expect(nav).toHaveAttribute("aria-label", "Breadcrumb");
  });

  it("renders separator between items", () => {
    render(
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Invoices", href: "/invoices" },
          { label: "INV-001" },
        ]}
      />
    );
    // Chevron icons should be present as SVGs between items
    const svgIcons = document.querySelectorAll("svg");
    expect(svgIcons.length).toBeGreaterThanOrEqual(2);
  });

  it("applies custom className", () => {
    const { container } = render(
      <Breadcrumbs items={[{ label: "A" }]} className="custom-bc" />
    );
    expect(container.querySelector("nav")).toHaveClass("custom-bc");
  });
});
