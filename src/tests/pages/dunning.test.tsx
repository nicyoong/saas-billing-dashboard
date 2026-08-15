import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import DunningPage from "@/app/dunning/page";

describe("DunningPage", () => {
  it("renders page title", () => {
    render(<DunningPage />);
    expect(screen.getByText("Dunning Campaigns")).toBeInTheDocument();
  });

  it("renders summary cards", () => {
    render(<DunningPage />);
    expect(screen.getByText("Total At-Risk Revenue")).toBeInTheDocument();
    expect(screen.getByText("Pending Dunning Emails")).toBeInTheDocument();
    expect(screen.getByText("Suspended Accounts")).toBeInTheDocument();
  });

  it("shows correct at-risk total", () => {
    render(<DunningPage />);
    // 199 + 599 + 199 + 299 = 1296
    expect(screen.getByText("$1,296")).toBeInTheDocument();
  });

  it("renders dunning table", () => {
    render(<DunningPage />);
    expect(screen.getByText("Initech LLC")).toBeInTheDocument();
    expect(screen.getByText("Soylent Corp")).toBeInTheDocument();
  });

  it("shows dunning stage labels", () => {
    render(<DunningPage />);
    expect(screen.getByText("Payment Failed")).toBeInTheDocument();
    expect(screen.getByText("Account Suspended")).toBeInTheDocument();
  });
});
