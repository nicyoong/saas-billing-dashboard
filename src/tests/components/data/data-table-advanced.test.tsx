import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { DataTable } from "@/components/data/DataTable";

interface Row {
  name: string;
  score: number;
  active: boolean;
}

const DATA: Row[] = [
  { name: "Alice", score: 95, active: true },
  { name: "Bob", score: 87, active: true },
  { name: "Charlie", score: 72, active: false },
  { name: "Diana", score: 91, active: true },
  { name: "Eve", score: 68, active: false },
  { name: "Frank", score: 85, active: true },
  { name: "Grace", score: 79, active: false },
  { name: "Hank", score: 93, active: true },
];

const COLS: any[] = [
  { key: "name", header: "Name", sortable: true },
  { key: "score", header: "Score", sortable: true },
];

describe("DataTable — advanced scenarios", () => {
  it("sorts names alphabetically descending", () => {
    render(<DataTable data={DATA} columns={COLS} searchKey="name" />);
    const nameHeader = screen.getByRole("columnheader", { name: /Name/i });
    fireEvent.click(nameHeader);
    fireEvent.click(nameHeader);
    const rows = screen.getAllByRole("row");
    // Descending: Alice should be at the bottom
    expect(rows[rows.length - 2].textContent).toContain("Alice");
  });

  it("search resets pagination", async () => {
    render(<DataTable data={DATA} columns={COLS} searchKey="name" pageSize={3} />);
    const nextBtn = screen.getByRole("button", { name: /next page/i });
    fireEvent.click(nextBtn);
    await waitFor(() => {
      expect(screen.getByText(/Page 2 of/i)).toBeInTheDocument();
    });
    // Search should reset to page 1
    fireEvent.change(screen.getByPlaceholderText(/search/i), {
      target: { value: "Alice" },
    });
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByText(/Page 1 of/i)).toBeInTheDocument();
  });

  it("previous button is disabled on page 1", () => {
    render(<DataTable data={DATA} columns={COLS} searchKey="name" pageSize={3} />);
    const prevBtn = screen.getByRole("button", { name: /previous page/i });
    expect(prevBtn).toBeDisabled();
  });

  it("next button is enabled on non-last page", () => {
    render(<DataTable data={DATA} columns={COLS} searchKey="name" pageSize={3} />);
    const nextBtn = screen.getByRole("button", { name: /next page/i });
    expect(nextBtn).not.toBeDisabled();
  });

  it("navigates to last page correctly", async () => {
    render(<DataTable data={DATA} columns={COLS} searchKey="name" pageSize={3} />);
    const nextBtn = screen.getByRole("button", { name: /next page/i });
    fireEvent.click(nextBtn);
    fireEvent.click(screen.getByRole("button", { name: /next page/i }));
    fireEvent.click(screen.getByRole("button", { name: /next page/i }));
    expect(screen.getByText(/Page 3 of 3/i)).toBeInTheDocument();
  });

  it("handles single-page dataset", () => {
    render(<DataTable data={DATA.slice(0, 2)} columns={COLS} pageSize={10} />);
    expect(screen.getByText(/Page 1 of 1/i)).toBeInTheDocument();
  });

  it("renders column sort indicators", () => {
    render(<DataTable data={DATA} columns={COLS} searchKey="name" />);
    const nameHeader = screen.getByRole("columnheader", { name: /Name/i });
    expect(nameHeader.querySelector("svg")).toBeInTheDocument();
  });

  it("changes sort indicator on direction change", () => {
    render(<DataTable data={DATA} columns={COLS} searchKey="name" />);
    const nameHeader = screen.getByRole("columnheader", { name: /Name/i });
    fireEvent.click(nameHeader);
    const upIcon = nameHeader.querySelector('[class*="h-3"]');
    expect(upIcon).toBeInTheDocument();
  });

  it("sort indicator is absent for non-sortable columns", () => {
    const cols: any[] = [
      { key: "name", header: "Name" },
    ];
    const { container } = render(<DataTable data={DATA} columns={cols} />);
    const header = container.querySelector("th");
    expect(header).not.toHaveClass("cursor-pointer");
  });
});
