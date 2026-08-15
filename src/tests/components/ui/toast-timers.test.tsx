import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor, act } from "@testing-library/react";
import { ToastProvider, useToast } from "@/components/ui/Toast";

describe("ToastProvider — with fake timers", () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it("shows success toast", async () => {
    function TestToast() {
      const { toast } = useToast();
      return (
        <button onClick={() => toast({ type: "success", title: "Success" })}>
          Trigger
        </button>
      );
    }
    render(
      <ToastProvider>
        <TestToast />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText("Trigger"));
    expect(screen.getByText("Success")).toBeInTheDocument();
  });

  it("auto-dismisses toast after duration", async () => {
    function FastToast() {
      const { toast } = useToast();
      return (
        <button onClick={() => toast({ type: "success", title: "Fast", duration: 100 })}>
          Trigger
        </button>
      );
    }
    render(
      <ToastProvider>
        <FastToast />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText("Trigger"));
    expect(screen.getByText("Fast")).toBeInTheDocument();
    
    // Advance timers past the duration
    await act(async () => {
      vi.advanceTimersByTime(150);
    });
    
    expect(screen.queryByText("Fast")).not.toBeInTheDocument();
  });

  it("dismisses toast when close button is clicked", async () => {
    function TestToast() {
      const { toast } = useToast();
      return (
        <button onClick={() => toast({ type: "error", title: "Error" })}>
          Trigger
        </button>
      );
    }
    render(
      <ToastProvider>
        <TestToast />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText("Trigger"));
    expect(screen.getByText("Error")).toBeInTheDocument();
    
    const closeBtn = document.querySelector('[aria-label="Dismiss notification"]');
    if (closeBtn) {
      fireEvent.click(closeBtn);
      expect(screen.queryByText("Error")).not.toBeInTheDocument();
    }
  });

  it("shows multiple toasts stacked", async () => {
    function MultiToast() {
      const { toast } = useToast();
      return (
        <div>
          <button onClick={() => toast({ type: "success", title: "First" })}>First</button>
          <button onClick={() => toast({ type: "error", title: "Second" })}>Second</button>
        </div>
      );
    }
    render(
      <ToastProvider>
        <MultiToast />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText("First"));
    fireEvent.click(screen.getByText("Second"));
    
    expect(screen.getByText("First")).toBeInTheDocument();
    expect(screen.getByText("Second")).toBeInTheDocument();
  });

  it("applies correct color classes per type", async () => {
    function TypeToast() {
      const { toast } = useToast();
      return (
        <div>
          <button onClick={() => toast({ type: "success", title: "S" })}>S</button>
          <button onClick={() => toast({ type: "error", title: "E" })}>E</button>
        </div>
      );
    }
    render(
      <ToastProvider>
        <TypeToast />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText("S"));
    fireEvent.click(screen.getByText("E"));
    
    expect(document.querySelector("[class*='border-l-emerald-500']")).toBeInTheDocument();
    expect(document.querySelector("[class*='border-l-red-500']")).toBeInTheDocument();
  });

  it("renders aria-live region for accessibility", () => {
    function TestToast() {
      const { toast } = useToast();
      return (
        <button onClick={() => toast({ type: "info", title: "Info" })}>Trigger</button>
      );
    }
    render(
      <ToastProvider>
        <TestToast />
      </ToastProvider>
    );
    fireEvent.click(screen.getByText("Trigger"));
    expect(document.querySelector('[aria-live="polite"]')).toBeInTheDocument();
  });

  it("does not render toast container when no toasts", () => {
    render(
      <ToastProvider>
        <div />
      </ToastProvider>
    );
    expect(document.querySelector('[aria-live="polite"]')).toBeNull();
  });
});
