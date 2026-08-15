import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import InvoicesPage from "@/app/invoices/page";

describe("InvoicesPage", () => {
  it("renders page title", () => {
    render(<InvoicesPage />);
    expect(screen.getByText("Invoices")).toBeInTheDocument();
  });

  it("renders stats cards", () => {
    render(<InvoicesPage />);
    expect(screen.getByText("Total Invoiced")).toBeInTheDocument();
    expect(screen.getByText("Paid")).toBeInTheDocument();
    expect(screen.getByText("Pending")).toBeInTheDocument();
    expect(screen.getByText("Failed")).toBeInTheDocument();
  });

  it("renders search input", () => {
    render(<InvoicesPage />);
    expect(screen.getByPlaceholderText(/search by invoice/i)).toBeInTheDocument();
  });

  it("renders status filter dropdown", () => {
    render(<InvoicesPage />);
    expect(screen.getByRole("combobox")).toBeInTheDocument();
  });

  it("renders invoice table with data", () => {
    render(<InvoicesPage />);
    expect(screen.getByText("INV-2026-0001")).toBeInTheDocument();
    expect(screen.getByText("Acme Corporation")).toBeInTheDocument();
  });

  it("filters by search term", () => {
    render(<InvoicesPage />);
    fireEvent.change(screen.getByPlaceholderText(/search by invoice/i), {
      target: { value: "Globex" },
    });
    expect(screen.getByText("Globex Industries")).toBeInTheDocument();
    expect(screen.queryByText("Acme Corporation")).not.toBeInTheDocument();
  });

  it("shows correct total invoiced amount", () => {
    render(<InvoicesPage />);
    // Total from mock data: 499 + 1299 + 199 + 2499 + 1999 + 599 + 1783.81 + 0 = 8878.81
    expect(screen.getByText("$8,878.81")).toBeInTheDocument();
  });
});
