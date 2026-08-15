import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { CohortHeatmap } from "@/components/data/CohortHeatmap";
import { MOCK_COHORTS } from "@/mock/data";

describe("CohortHeatmap", () => {
  it("renders all cohort rows", () => {
    render(<CohortHeatmap data={MOCK_COHORTS} />);
    expect(screen.getByText("Jan 2026")).toBeInTheDocument();
    expect(screen.getByText("Feb 2026")).toBeInTheDocument();
    expect(screen.getByText("Jul 2026")).toBeInTheDocument();
  });

  it("renders month headers M1 through M7", () => {
    render(<CohortHeatmap data={MOCK_COHORTS} />);
    expect(screen.getByText("M1")).toBeInTheDocument();
    expect(screen.getByText("M7")).toBeInTheDocument();
  });

  it("renders retention rate percentages in cells", () => {
    render(<CohortHeatmap data={MOCK_COHORTS} />);
    // First cohort has data: [1.0, 0.94, 0.9, 0.88, 0.86, 0.84, 0.82]
    expect(screen.getByText("100%")).toBeInTheDocument();
    expect(screen.getByText("94%")).toBeInTheDocument();
    expect(screen.getByText("82%")).toBeInTheDocument();
  });

  it("renders legend with gradient scale", () => {
    render(<CohortHeatmap data={MOCK_COHORTS} />);
    expect(screen.getByText("0%")).toBeInTheDocument();
    expect(screen.getByText("100%")).toBeInTheDocument();
  });

  it("handles empty data array", () => {
    const { container } = render(<CohortHeatmap data={[]} />);
    // Should not crash, table should render with no body rows
    expect(container.querySelector("table")).toBeInTheDocument();
  });

  it("applies custom className", () => {
    const { container } = render(<CohortHeatmap data={MOCK_COHORTS} className="custom-heatmap" />);
    expect(container.querySelector(".custom-heatmap")).toBeInTheDocument();
  });

  it("each cell has a title attribute for tooltip", () => {
    render(<CohortHeatmap data={MOCK_COHORTS} />);
    const cells = document.querySelectorAll("[title]");
    expect(cells.length).toBeGreaterThan(0);
    // Check first cell has expected format
    const firstCell = cells[0];
    expect(firstCell.getAttribute("title")).toContain("Jan 2026");
    expect(firstCell.getAttribute("title")).toContain("100%");
  });
});
