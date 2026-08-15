import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from "@/components/ui/Dialog";

describe("Dialog", () => {
  it("opens dialog when trigger is clicked", () => {
    render(
      <Dialog>
        <DialogTrigger>Open Dialog</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Invoice Details</DialogTitle>
            <DialogDescription>View subscription billing details</DialogDescription>
          </DialogHeader>
          <p>Dialog content</p>
        </DialogContent>
      </Dialog>
    );
    expect(screen.queryByText("Invoice Details")).not.toBeInTheDocument();
    fireEvent.click(screen.getByText("Open Dialog"));
    expect(screen.getByText("Invoice Details")).toBeInTheDocument();
  });

  it("closes dialog when close button is clicked", () => {
    render(
      <Dialog>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent>
          <DialogTitle>Title</DialogTitle>
          <p>Content</p>
        </DialogContent>
      </Dialog>
    );
    fireEvent.click(screen.getByText("Open"));
    expect(screen.getByText("Content")).toBeInTheDocument();
    const closeBtn = document.querySelector('[aria-label="Close"]') as HTMLButtonElement;
    if (closeBtn) {
      fireEvent.click(closeBtn);
      expect(screen.queryByText("Content")).not.toBeInTheDocument();
    }
  });

  it("renders DialogHeader with title and description", () => {
    render(
      <Dialog>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>MRR Report</DialogTitle>
            <DialogDescription>Monthly recurring revenue breakdown</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    );
    fireEvent.click(screen.getByText("Open"));
    expect(screen.getByText("MRR Report")).toBeInTheDocument();
    expect(screen.getByText("Monthly recurring revenue breakdown")).toBeInTheDocument();
  });

  it("renders DialogFooter", () => {
    render(
      <Dialog>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent>
          <DialogTitle>Confirm</DialogTitle>
          <DialogFooter>
            <button>Cancel</button>
            <button>Confirm</button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    );
    fireEvent.click(screen.getByText("Open"));
    expect(screen.getByRole("button", { name: /cancel/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /confirm/i })).toBeInTheDocument();
  });

  it("renders overlay with backdrop blur", () => {
    render(
      <Dialog>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent>
          <DialogTitle>Title</DialogTitle>
        </DialogContent>
      </Dialog>
    );
    fireEvent.click(screen.getByText("Open"));
    const overlay = document.querySelector('[class*="bg-black"]');
    expect(overlay).toBeInTheDocument();
    expect(overlay).toHaveClass("backdrop-blur-sm");
  });

  it("does not open when trigger is not clicked", () => {
    render(
      <Dialog>
        <DialogTrigger>Open</DialogTrigger>
        <DialogContent>
          <DialogTitle>Title</DialogTitle>
        </DialogContent>
      </Dialog>
    );
    expect(screen.queryByText("Title")).not.toBeInTheDocument();
  });
});
