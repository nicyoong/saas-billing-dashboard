import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Checkbox, CheckboxLabel } from "@/components/ui/Checkbox";

describe("Checkbox", () => {
  it("renders unchecked by default", () => {
    const { container } = render(<Checkbox id="test" />);
    const input = container.querySelector('input[type="checkbox"]');
    expect(input).not.toBeChecked();
  });

  it("reflects checked state", () => {
    const { container } = render(<Checkbox id="test" defaultChecked />);
    expect(container.querySelector('input[type="checkbox"]')).toBeChecked();
  });

  it("toggles on click", () => {
    const { container } = render(<Checkbox id="test" />);
    const checkbox = container.querySelector('input[type="checkbox"]');
    fireEvent.click(checkbox!);
    expect(checkbox).toBeChecked();
    fireEvent.click(checkbox!);
    expect(checkbox).not.toBeChecked();
  });

  it("is disabled when disabled prop passed", () => {
    const { container } = render(<Checkbox id="test" disabled />);
    expect(container.querySelector('input[type="checkbox"]')).toBeDisabled();
  });
});

describe("CheckboxLabel", () => {
  it("renders as a label element", () => {
    render(<CheckboxLabel htmlFor="test">Accept terms</CheckboxLabel>);
    expect(screen.getByText("Accept terms")).toBeInTheDocument();
    const label = document.querySelector("label");
    expect(label).toHaveAttribute("for", "test");
  });
});
