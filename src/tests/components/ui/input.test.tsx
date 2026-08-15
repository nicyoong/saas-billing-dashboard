import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Input, Textarea, Label } from "@/components/ui/Input";

describe("Input", () => {
  it("renders an input element", () => {
    const { container } = render(<Input placeholder="Enter name" />);
    expect(container.querySelector("input")).toBeInTheDocument();
  });

  it("applies placeholder text", () => {
    render(<Input placeholder="Search invoices..." />);
    expect(screen.getByPlaceholderText(/search invoices/i)).toBeInTheDocument();
  });

  it("reflects value prop", () => {
    render(<Input value="test-value" data-testid="input" />);
    expect(screen.getByTestId("input")).toHaveValue("test-value");
  });

  it("supports onChange", () => {
    const handleChange = vi.fn();
    const { container } = render(<Input onChange={handleChange} data-testid="input" />);
    const input = screen.getByTestId("input");
    fireEvent.change(input, { target: { value: "new value" } });
    expect(handleChange).toHaveBeenCalledTimes(1);
    expect(handleChange).toHaveBeenCalledWith(expect.objectContaining({ target: { value: "new value" } }));
  });

  it("applies disabled state", () => {
    const { container } = render(<Input disabled />);
    expect(container.querySelector("input")).toBeDisabled();
  });

  it("applies type attribute", () => {
    const { container } = render(<Input type="email" />);
    expect(container.querySelector("input")).toHaveAttribute("type", "email");
  });

  it("has correct base styles (border, bg-surface, etc.)", () => {
    const { container } = render(<Input />);
    const input = container.querySelector("input");
    expect(input).toHaveClass("border");
    expect(input).toHaveClass("bg-surface");
    expect(input).toHaveClass("text-foreground");
  });

  it("applies custom className", () => {
    const { container } = render(<Input className="my-input" />);
    expect(container.querySelector("input")).toHaveClass("my-input");
  });
});

describe("Textarea", () => {
  it("renders a textarea element", () => {
    const { container } = render(<Textarea placeholder="Enter notes" />);
    expect(container.querySelector("textarea")).toBeInTheDocument();
  });

  it("reflects value prop", () => {
    render(<Textarea value="some notes" data-testid="ta" />);
    expect(screen.getByTestId("ta")).toHaveValue("some notes");
  });

  it("supports onChange", () => {
    const handleChange = vi.fn();
    const { container } = render(<Textarea onChange={handleChange} data-testid="ta" />);
    const ta = screen.getByTestId("ta");
    fireEvent.change(ta, { target: { value: "updated" } });
    expect(handleChange).toHaveBeenCalled();
  });

  it("is resizable vertically", () => {
    const { container } = render(<Textarea />);
    const ta = container.querySelector("textarea");
    expect(ta).toHaveClass("resize-y");
  });

  it("applies disabled state", () => {
    const { container } = render(<Textarea disabled />);
    expect(container.querySelector("textarea")).toBeDisabled();
  });

  it("has correct base styles", () => {
    const { container } = render(<Textarea />);
    const ta = container.querySelector("textarea");
    expect(ta).toHaveClass("border");
    expect(ta).toHaveClass("bg-surface");
  });
});

describe("Label", () => {
  it("renders a label element", () => {
    const { container } = render(<Label htmlFor="mrr-input">Monthly Recurring Revenue</Label>);
    const label = container.querySelector("label");
    expect(label).toBeInTheDocument();
    expect(label).toHaveAttribute("for", "mrr-input");
    expect(label).toHaveTextContent("Monthly Recurring Revenue");
  });

  it("applies correct font styles", () => {
    const { container } = render(<Label>Label text</Label>);
    const label = container.querySelector("label");
    expect(label).toHaveClass("text-sm");
    expect(label).toHaveClass("font-medium");
    expect(label).toHaveClass("text-gray-300");
  });

  it("forwards htmlFor attribute", () => {
    render(<Label htmlFor="email">Email</Label>);
    const label = screen.getByText("Email");
    expect(label.closest("label")).toHaveAttribute("for", "email");
  });
});
