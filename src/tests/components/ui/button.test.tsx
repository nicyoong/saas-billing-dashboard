import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Button } from "@/components/ui/Button";

describe("Button component", () => {
  it("renders as a button element", () => {
    const { container } = render(<Button>Click me</Button>);
    const button = container.querySelector("button");
    expect(button).toBeInTheDocument();
  });

  it("renders children text", () => {
    render(<Button>Submit Invoice</Button>);
    expect(screen.getByRole("button", { name: /submit invoice/i })).toBeInTheDocument();
  });

  it("applies default variant (primary)", () => {
    const { container } = render(<Button>Default</Button>);
    const btn = container.querySelector("button");
    expect(btn).toHaveClass("bg-primary");
  });

  it("applies secondary variant", () => {
    const { container } = render(<Button variant="secondary">Secondary</Button>);
    expect(container.querySelector("button")).toHaveClass("bg-surface");
    expect(container.querySelector("button")).toHaveClass("border");
  });

  it("applies outline variant", () => {
    const { container } = render(<Button variant="outline">Outline</Button>);
    expect(container.querySelector("button")).toHaveClass("border-border");
    expect(container.querySelector("button")).toHaveClass("bg-transparent");
  });

  it("applies ghost variant", () => {
    const { container } = render(<Button variant="ghost">Ghost</Button>);
    const btn = container.querySelector("button");
    expect(btn).not.toHaveClass("bg-primary");
    expect(btn).toHaveClass("hover:bg-surface-muted");
  });

  it("applies destructive variant", () => {
    const { container } = render(<Button variant="destructive">Delete</Button>);
    expect(container.querySelector("button")).toHaveClass("bg-red-600");
    expect(container.querySelector("button")).toHaveClass("text-white");
  });

  it("applies link variant", () => {
    const { container } = render(<Button variant="link">Link</Button>);
    expect(container.querySelector("button")).toHaveClass("text-blue-400");
    expect(container.querySelector("button")).toHaveClass("hover:underline");
  });

  it("applies size variants", () => {
    const { container: sm } = render(<Button size="sm">Small</Button>);
    expect(sm.querySelector("button")).toHaveClass("h-8", "text-xs");

    const { container: md } = render(<Button size="md">Medium</Button>);
    expect(md.querySelector("button")).toHaveClass("h-9");

    const { container: lg } = render(<Button size="lg">Large</Button>);
    expect(lg.querySelector("button")).toHaveClass("h-11");

    const { container: icon } = render(<Button size="icon">X</Button>);
    expect(icon.querySelector("button")).toHaveClass("h-9", "w-9");
  });

  it("is disabled when disabled prop passed", () => {
    const { container } = render(<Button disabled>Disabled</Button>);
    expect(container.querySelector("button")).toBeDisabled();
    expect(container.querySelector("button")).toHaveClass("disabled:pointer-events-none");
  });

  it("calls onClick handler", () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    fireEvent.click(screen.getByRole("button", { name: /click/i }));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("passes through extra props (type, name, etc.)", () => {
    const { container } = render(
      <Button type="submit" name="action" value="create">
        Submit
      </Button>
    );
    const btn = container.querySelector("button");
    expect(btn).toHaveAttribute("type", "submit");
    expect(btn).toHaveAttribute("name", "action");
    expect(btn).toHaveAttribute("value", "create");
  });

  it("applies custom className", () => {
    const { container } = render(<Button className="custom-class">Custom</Button>);
    expect(container.querySelector("button")).toHaveClass("custom-class");
  });

  it("merges custom className with base classes", () => {
    const { container } = render(
      <Button variant="outline" className="my-extra">
        Merge
      </Button>
    );
    const btn = container.querySelector("button");
    // Should have both base outline classes and custom class
    expect(btn).toHaveClass("border-border");
    expect(btn).toHaveClass("my-extra");
  });

  it("shows focus-visible ring on keyboard focus", () => {
    const { container } = render(<Button>Focusable</Button>);
    const btn = container.querySelector("button");
    expect(btn).toHaveClass("focus-visible:ring-2");
  });

  it("renders icon button (square aspect)", () => {
    const { container } = render(
      <Button size="icon" aria-label="Settings">
        <svg className="h-4 w-4" />
      </Button>
    );
    const btn = container.querySelector("button");
    expect(btn).toHaveClass("w-9");
    expect(btn).toHaveClass("h-9");
  });
});
