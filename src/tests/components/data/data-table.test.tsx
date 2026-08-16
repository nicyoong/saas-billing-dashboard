import { describe, it, expect } from "vitest";
import { DataTable } from "@/components/data/DataTable";
import { render, screen } from "@testing-library/react";

interface TestRow {
  id: number;
  name: string;
  value: number;
}

describe("DataTable basic functionality", () => {
  const columns = [
    { key: "name", header: "Name" },
    { key: "value", header: "Value" },
  ];

  const data: TestRow[] = [
    { id: 1, name: "Alice", value: 100 },
    { id: 2, name: "Bob", value: 200 },
  ];

  it("renders table with data", () => {
    render(<DataTable columns={columns} data={data as any} />);
    expect(screen.getByText("Alice")).toBeInTheDocument();
    expect(screen.getByText("Bob")).toBeInTheDocument();
  });
});
