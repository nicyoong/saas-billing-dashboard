import { describe, it, expect } from "vitest";
import { DataTable } from "@/components/data/DataTable";
import { render, screen } from "@testing-library/react";

interface TestRow {
  id: number;
  name: string;
  value: number;
}

describe("DataTable advanced features", () => {
  const columns = [
    { key: "name", header: "Name", sortable: true },
    { key: "value", header: "Value", sortable: true },
  ];

  const data: TestRow[] = [
    { id: 1, name: "Alice", value: 100 },
    { id: 2, name: "Bob", value: 200 },
  ];

  it("renders table with sortable columns", () => {
    render(<DataTable columns={columns} data={data as any} />);
    expect(screen.getByText("Name")).toBeInTheDocument();
    expect(screen.getByText("Value")).toBeInTheDocument();
  });
});
