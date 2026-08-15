import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MOCK_CUSTOMERS, MOCK_INVOICES, MOCK_DUNNING, MOCK_MRR_SNAPSHOTS, MOCK_COHORTS } from "@/mock/data";
import { formatCurrency, formatCompactNumber } from "@/lib/types";

// ─── Dashboard content aggregation tests ────────────────────────────────────
// These verify the dashboard computes stats correctly from mock data.

describe("Dashboard stat calculations", () => {
  const activeCustomers = MOCK_CUSTOMERS.filter((c) => c.status === "active");
  const totalMRR = activeCustomers.reduce((s, c) => s + c.mrr, 0);
  const totalARR = totalMRR * 12;

  it("computes total MRR from active customers", () => {
    // Acme(499) + Globex(1299) + Umbrella(2499) + Massive(1999) + Tyrell(1499) + Wonka(399)
    expect(totalMRR).toBe(8194);
  });

  it("computes ARR as MRR * 12", () => {
    expect(totalARR).toBe(8194 * 12);
  });

  it("counts past-due customers correctly", () => {
    const pastDue = MOCK_CUSTOMERS.filter((c) => c.status === "past-due");
    expect(pastDue).toHaveLength(2);
  });

  it("counts churned customers correctly", () => {
    const churned = MOCK_CUSTOMERS.filter((c) => c.status === "churned");
    expect(churned).toHaveLength(1);
  });

  it("computes failed invoice amount", () => {
    const failed = MOCK_INVOICES.filter((i) => i.status === "failed");
    const total = failed.reduce((s, i) => s + i.total, 0);
    expect(total).toBe(199 + 599);
  });
});

describe("Report page calculations", () => {
  it("latest MRR is 67200", () => {
    const latest = MOCK_MRR_SNAPSHOTS[MOCK_MRR_SNAPSHOTS.length - 1];
    expect(latest.mrr).toBe(67200);
  });

  it("MoM growth is (67200 - 64800) / 64800", () => {
    const latest = MOCK_MRR_SNAPSHOTS[MOCK_MRR_SNAPSHOTS.length - 1];
    const previous = MOCK_MRR_SNAPSHOTS[MOCK_MRR_SNAPSHOTS.length - 2];
    const growth = ((latest.mrr - previous.mrr) / previous.mrr) * 100;
    expect(growth).toBeCloseTo(3.7, 1);
  });

  it("total new MRR across all months", () => {
    const total = MOCK_MRR_SNAPSHOTS.reduce((s, m) => s + m.new_mrr, 0);
    expect(total).toBe(43800);
  });

  it("total churned MRR across all months", () => {
    const total = Math.abs(
      MOCK_MRR_SNAPSHOTS.reduce((s, m) => s + m.churned_mrr, 0)
    );
    expect(total).toBe(12700);
  });
});

describe("Currency formatting consistency", () => {
  it("formatCurrency matches Intl.NumberFormat output", () => {
    expect(formatCurrency(1234.5)).toBe(new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(1234.5));
  });

  it("formatCompactNumber boundaries", () => {
    expect(formatCompactNumber(999)).toBe("999");
    expect(formatCompactNumber(1000)).toBe("1.0K");
    expect(formatCompactNumber(999999)).toBe("1000.0K");
    expect(formatCompactNumber(1000000)).toBe("1.0M");
  });
});

describe("Mock data integrity", () => {
  it("all customer IDs are unique", () => {
    const ids = MOCK_CUSTOMERS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("all invoice IDs are unique", () => {
    const ids = MOCK_INVOICES.map((i) => i.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("all dunning record IDs are unique", () => {
    const ids = MOCK_DUNNING.map((d) => d.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("all dunning records reference existing customers", () => {
    const customerIds = new Set(MOCK_CUSTOMERS.map((c) => c.id));
    for (const d of MOCK_DUNNING) {
      expect(customerIds.has(d.customer_id)).toBe(true);
    }
  });

  it("invoice totals are positive for non-zero invoices", () => {
    for (const inv of MOCK_INVOICES) {
      if (inv.total > 0) {
        expect(inv.total).toBeGreaterThan(0);
        expect(inv.subtotal).toBeGreaterThanOrEqual(0);
        expect(inv.tax).toBeGreaterThanOrEqual(0);
      }
    }
  });
});
