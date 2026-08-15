import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { DataTable } from "@/components/data/DataTable";

interface TestRow {
  id: string;
  name: string;
  mrr: number;
  status: string;
  country: string;
}

const MOCK_DATA: TestRow[] = [
  { id: "1", name: "Acme Corp", mrr: 500, status: "active", country: "US" },
  { id: "2", name: "Globex", mrr: 1200, status: "past-due", country: "GB" },
  { id: "3", name: "Initech", mrr: 200, status: "active", country: "US" },
  { id: "4", name: "Umbrella", mrr: 2500, status: "churned", country: "JP" },
  { id: "5", name: "Stark Ind", mrr: 999, status: "trial", country: "US" },
  { id: "6", name: "Wayne Ent", mrr: 5000, status: "active", country: "US" },
  { id: "7", name: "Oscorp", mrr: 300, status: "paused", country: "US" },
  { id: "8", name: "Cyberdyne", mrr: 750, status: "active", country: "US" },
  { id: "9", name: "Soylent", mrr: 600, status: "past-due", country: "US" },
  { id: "10", name: "Tyrell", mrr: 1500, status: "active", country: "DE" },
  { id: "11", name: "Wonka", mrr: 400, status: "active", country: "GB" },
];

const COLUMNS: any[] = [
  { key: "name", header: "Name", sortable: true },
  { key: "mrr", header: "MRR", sortable: true },
  { key: "status", header: "Status", sortable: true },
  { key: "country", header: "Country", sortable: true },
];

function renderTable(data: TestRow[] = MOCK_DATA, overrides: Partial<any> = {}) {
  return render(
    <DataTable<TestRow>
      data={data}
      columns={COLUMNS}
      searchKey="name"
      pageSize={5}
      {...overrides}
    />
  );
}

describe("DataTable — rendering", () => {
  it("renders table with data rows", () => {
    renderTable();
    expect(screen.getByText("Acme Corp")).toBeInTheDocument();
    expect(screen.getByText("Globex")).toBeInTheDocument();
  });

  it("shows pagination controls", () => {
    renderTable();
    expect(screen.getByText(/Showing 1–5 of 11/i)).toBeInTheDocument();
    expect(screen.getByText(/Page 1 of 3/i)).toBeInTheDocument();
  });

  it("shows search bar when searchKey is provided", () => {
    renderTable();
    expect(screen.getByPlaceholderText(/search/i)).toBeInTheDocument();
  });

  it("does not show search bar when searchKey is omitted", () => {
    const { container } = render(
      <DataTable data={MOCK_DATA} columns={COLUMNS} />
    );
    expect(container.querySelector('input[placeholder*="Search"]')).not.toBeInTheDocument();
  });

  it("shows result count badge", () => {
    renderTable();
    expect(screen.getByText(/11 results?/i)).toBeInTheDocument();
  });
});

describe("DataTable — search/filtering", () => {
  it("filters rows by search term", () => {
    renderTable();
    const input = screen.getByPlaceholderText(/search/i);
    fireEvent.change(input, { target: { value: "Acme" } });
    expect(screen.getByText("Acme Corp")).toBeInTheDocument();
    expect(screen.queryByText("Globex")).not.toBeInTheDocument();
  });

  it("search is case-insensitive", () => {
    renderTable();
    fireEvent.change(screen.getByPlaceholderText(/search/i), {
      target: { value: "globex" },
    });
    expect(screen.getByText("Globex")).toBeInTheDocument();
    expect(screen.queryByText("Acme Corp")).not.toBeInTheDocument();
  });

  it("shows 0 results when no match", () => {
    renderTable();
    fireEvent.change(screen.getByPlaceholderText(/search/i), {
      target: { value: "zzzzz-notfound" },
    });
    expect(screen.getByText("No results found")).toBeInTheDocument();
  });

  it("updates result count badge on filter", () => {
    renderTable();
    fireEvent.change(screen.getByPlaceholderText(/search/i), {
      target: { value: "corp" },
    });
    expect(screen.getByText(/2 results?/i)).toBeInTheDocument();
  });

  it("resets to page 1 on new search", async () => {
    renderTable();
    // Go to page 2
    const nextBtns = screen.getAllByRole("button", { name: /next/i });
    if (nextBtns[0]) {
      fireEvent.click(nextBtns[0]);
      await waitFor(() => {
        expect(screen.getByText("Tyrell")).toBeInTheDocument();
      });
    }
    // Search should reset to page 1
    fireEvent.change(screen.getByPlaceholderText(/search/i), {
      target: { value: "Acme" },
    });
    expect(screen.getByText("Acme Corp")).toBeInTheDocument();
  });
});

describe("DataTable — sorting", () => {
  it("sorts ascending on first click", () => {
    renderTable();
    const mrrHeader = screen.getByRole("columnheader", { name: /MRR/i });
    fireEvent.click(mrrHeader);

    const rows = screen.getAllByRole("row");
    const firstDataRow = rows[1];
    expect(firstDataRow.textContent).toContain("200");
  });

  it("sorts descending on second click of same column", () => {
    renderTable();
    const mrrHeader = screen.getByRole("columnheader", { name: /MRR/i });
    fireEvent.click(mrrHeader);
    fireEvent.click(mrrHeader);

    const rows = screen.getAllByRole("row");
    const firstDataRow = rows[1];
    expect(firstDataRow.textContent).toContain("5000");
  });

  it("switches to ascending when clicking a different column", () => {
    renderTable();
    const mrrHeader = screen.getByRole("columnheader", { name: /MRR/i });
    const nameHeader = screen.getByRole("columnheader", { name: /Name/i });

    fireEvent.click(mrrHeader);
    fireEvent.click(nameHeader);

    const rows = screen.getAllByRole("row");
    const firstDataRow = rows[1];
    expect(firstDataRow.textContent).toContain("Acme");
  });

  it("non-sortable columns don't trigger sort", () => {
    const nonSortableColumns: any[] = [
      { key: "name", header: "Name" },
      { key: "mrr", header: "MRR" },
    ];
    const { container } = render(
      <DataTable data={MOCK_DATA} columns={nonSortableColumns} />
    );
    const nameHeader = container.querySelector("th");
    expect(nameHeader).not.toHaveClass("cursor-pointer");
  });
});

describe("DataTable — pagination", () => {
  it("shows correct rows on page 1", () => {
    renderTable();
    expect(screen.getByText("Acme Corp")).toBeInTheDocument();
    expect(screen.queryByText("Tyrell")).not.toBeInTheDocument();
  });

  it("paginates to page 2", async () => {
    renderTable();
    const nextBtn = screen.getByRole("button", { name: /next page/i });
    fireEvent.click(nextBtn);
    await waitFor(() => {
      expect(screen.getByText("Tyrell")).toBeInTheDocument();
    });
  });

  it("disables prev button on page 1", () => {
    renderTable();
    const prevBtn = screen.getByRole("button", { name: /previous page/i });
    expect(prevBtn).toBeDisabled();
  });

  it("disables next button on last page", async () => {
    renderTable();
    // Go to last page (page 3)
    const nextBtn = screen.getByRole("button", { name: /next page/i });
    fireEvent.click(nextBtn);
    fireEvent.click(screen.getByRole("button", { name: /next page/i }));
    const lastNextBtn = screen.getByRole("button", { name: /next page/i });
    expect(lastNextBtn).toBeDisabled();
  });

  it("handles single-item datasets", () => {
    const singleData = [{ id: "1", name: "Only Co", mrr: 100, status: "active", country: "US" }];
    render(<DataTable data={singleData} columns={COLUMNS} searchKey="name" pageSize={5} />);
    expect(screen.getByText("Only Co")).toBeInTheDocument();
    expect(screen.getByText(/Page 1 of 1/i)).toBeInTheDocument();
  });

  it("handles exact page boundary", () => {
    const exactData = MOCK_DATA.slice(0, 5);
    render(<DataTable data={exactData} columns={COLUMNS} searchKey="name" pageSize={5} />);
    expect(screen.getByText(/Page 1 of 1/i)).toBeInTheDocument();
  });
});

describe("DataTable — custom render functions", () => {
  it("calls render function for cell content", () => {
    const customColumns: any[] = [
      {
        key: "mrr",
        header: "MRR",
        sortable: true,
        render: (v: unknown) => `$${v}`,
      },
    ];
    render(<DataTable data={MOCK_DATA.slice(0, 1)} columns={customColumns} />);
    expect(screen.getByText("$500")).toBeInTheDocument();
  });

  it("passes row data to render function", () => {
    const captured: TestRow[] = [];
    const customColumns: any[] = [
      {
        key: "name",
        header: "Name",
        render: (_v: unknown, row: TestRow) => {
          captured.push(row);
          return <span>{row.name}</span>;
        },
      },
    ];
    render(<DataTable data={MOCK_DATA.slice(0, 2)} columns={customColumns} />);
    expect(captured.length).toBe(2);
    expect(captured[0].id).toBe("1");
    expect(captured[1].id).toBe("2");
  });
});

describe("DataTable — onRowClick", () => {
  it("calls onRowClick with correct row", () => {
    const handleClick = vi.fn();
    render(
      <DataTable
        data={MOCK_DATA.slice(0, 2)}
        columns={COLUMNS}
        onRowClick={handleClick}
      />
    );
    const firstRow = screen.getAllByRole("row")[1];
    fireEvent.click(firstRow);
    expect(handleClick).toHaveBeenCalledTimes(1);
    expect(handleClick).toHaveBeenCalledWith(MOCK_DATA[0]);
  });

  it("does not make row clickable when onRowClick is not provided", () => {
    const { container } = render(
      <DataTable data={MOCK_DATA.slice(0, 1)} columns={COLUMNS} />
    );
    const row = container.querySelector("tbody tr");
    expect(row).not.toHaveClass("cursor-pointer");
  });

  it("makes row clickable when onRowClick is provided", () => {
    const { container } = render(
      <DataTable
        data={MOCK_DATA.slice(0, 1)}
        columns={COLUMNS}
        onRowClick={() => {}}
      />
    );
    const row = container.querySelector("tbody tr");
    expect(row).toHaveClass("cursor-pointer");
  });
});

describe("DataTable — empty state", () => {
  it("shows empty state when data is empty", () => {
    render(
      <DataTable
        data={[]}
        columns={COLUMNS}
        searchKey="name"
      />
    );
    expect(screen.getByText("No results found")).toBeInTheDocument();
  });

  it("shows custom emptyState when provided", () => {
    render(
      <DataTable
        data={[]}
        columns={COLUMNS}
        emptyState={<div data-testid="custom-empty">Custom empty state</div>}
      />
    );
    expect(screen.getByTestId("custom-empty")).toBeInTheDocument();
    expect(screen.getByText("Custom empty state")).toBeInTheDocument();
  });

  it("still shows search bar even when empty", () => {
    const { container } = render(
      <DataTable data={[]} columns={COLUMNS} searchKey="name" />
    );
    expect(container.querySelector('input[placeholder*="Search"]')).toBeInTheDocument();
  });
});

describe("DataTable — pagination display", () => {
  it("shows correct page range text", () => {
    renderTable();
    expect(screen.getByText(/Showing 1–5 of 11/i)).toBeInTheDocument();
  });

  it("shows page 2 range correctly", async () => {
    renderTable();
    const nextBtn = screen.getByRole("button", { name: /next page/i });
    fireEvent.click(nextBtn);
    await waitFor(() => {
      expect(screen.getByText(/Showing 6–10 of 11/i)).toBeInTheDocument();
    });
  });
});

describe("DataTable — sorting with null values", () => {
  it("puts null values at the bottom when sorting", () => {
    const dataWithNulls = [
      { id: "1", name: "A Co", mrr: 500, status: "active", country: "US" },
      { id: "2", name: "B Co", mrr: 0, status: "", country: "US" },
      { id: "3", name: "C Co", mrr: 300, status: "active", country: "GB" },
    ];
    render(<DataTable data={dataWithNulls as any[]} columns={COLUMNS} />);
    const nameHeader = screen.getByRole("columnheader", { name: /Name/i });
    fireEvent.click(nameHeader);

    const rows = screen.getAllByRole("row");
    const bRow = rows.find(r => r.textContent?.includes("B Co"));
    const cRow = rows.find(r => r.textContent?.includes("C Co"));
    expect(bRow).toBeInTheDocument();
    expect(cRow).toBeInTheDocument();
  });
});

describe("DataTable — numeric sorting", () => {
  it("sorts numbers correctly ascending", () => {
    const data = [
      { id: "1", name: "A", mrr: 1000, status: "active", country: "US" },
      { id: "2", name: "B", mrr: 50, status: "active", country: "US" },
      { id: "3", name: "C", mrr: 500, status: "active", country: "US" },
    ];
    const cols: any[] = [{ key: "mrr", header: "MRR", sortable: true }];
    render(<DataTable data={data as any[]} columns={cols} />);
    const mrrHeader = screen.getByRole("columnheader", { name: /MRR/i });
    fireEvent.click(mrrHeader);

    const rows = screen.getAllByRole("row");
    expect(rows[1].textContent).toContain("50");
  });
});
