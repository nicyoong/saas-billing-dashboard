import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { ToastProvider, useToast } from "@/components/ui/Toast";

vi.mock("@/components/ui/Toast", () => {
  const actual = vi.importActual<typeof import("@/components/ui/Toast")>("@/components/ui/Toast");
  return {
    ...actual,
    useToast: () => ({
      toast: vi.fn(),
      toasts: [],
      dismiss: vi.fn(),
    }),
  };
});

describe("Toast timers", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("renders toast provider", () => {
    render(
      <ToastProvider>
        <div>Test</div>
      </ToastProvider>
    );
    expect(screen.getByText("Test")).toBeInTheDocument();
  });
});
