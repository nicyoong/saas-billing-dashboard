import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Button } from "@/components/ui/Button";

describe("Button — accessibility and edge cases", () => {
  it("is disabled when disabled prop passed", () => {
    const { container } = render(<Button disabled>Disabled</Button>);
    const btn = container.querySelector("button");
    expect(btn).toBeDisabled();
  });

  it("has aria-label when provided", () => {
    const { container } = render(<Button aria-label="Settings">⚙️</Button>);
    expect(container.querySelector("button")).toHaveAttribute("aria-label", "Settings");
  });

  it("prevents default on click with nativeEvent", () => {
    const handleSubmit = vi.fn((e) => e.preventDefault());
    render(<Button onClick={handleSubmit}>Submit</Button>);
    fireEvent.click(screen.getByText("Submit"));
    expect(handleSubmit).toHaveBeenCalledTimes(1);
  });

  it("has correct disabled classes", () => {
    const { container } = render(<Button disabled>Disabled</Button>);
    const btn = container.querySelector("button");
    expect(btn).toHaveClass("disabled:pointer-events-none");
    expect(btn).toHaveClass("disabled:opacity-50");
  });
});
