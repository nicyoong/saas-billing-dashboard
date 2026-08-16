import { describe, it, expect } from "vitest";
import { MOCK_MRR_SNAPSHOTS, MOCK_CUSTOMERS } from "@/mock/data";

describe("MRR trend data integrity", () => {
  it("every snapshot has all required fields", () => {
    for (const snap of MOCK_MRR_SNAPSHOTS) {
      expect(snap.period).toBeTruthy();
      expect(typeof snap.mrr).toBe("number");
      expect(typeof snap.arr).toBe("number");
      expect(typeof snap.new_mrr).toBe("number");
      expect(typeof snap.expansion_mrr).toBe("number");
      expect(typeof snap.contraction_mrr).toBe("number");
      expect(typeof snap.churned_mrr).toBe("number");
      expect(typeof snap.net_change).toBe("number");
    }
  });

  it("periods are in chronological order", () => {
    const periods = MOCK_MRR_SNAPSHOTS.map((s) => s.period);
    const expected = [
      "Jan 2026", "Feb 2026", "Mar 2026", "Apr 2026",
      "May 2026", "Jun 2026", "Jul 2026", "Aug 2026",
    ];
    expect(periods).toEqual(expected);
  });

  it("all MRR values are positive", () => {
    for (const snap of MOCK_MRR_SNAPSHOTS) {
      expect(snap.mrr).toBeGreaterThan(0);
    }
  });

  it("net_change is consistent with components", () => {
    for (const snap of MOCK_MRR_SNAPSHOTS) {
      const computed =
        snap.new_mrr +
        snap.expansion_mrr +
        snap.contraction_mrr +
        snap.churned_mrr;
      expect(snap.net_change).toBeCloseTo(computed, 0);
    }
  });
});

describe("Customer data integrity", () => {
  it("all customers have required fields", () => {
    for (const customer of MOCK_CUSTOMERS) {
      expect(customer.id).toBeTruthy();
      expect(customer.name).toBeTruthy();
      expect(customer.email).toBeTruthy();
      expect(typeof customer.mrr).toBe("number");
      expect(typeof customer.lifetime_value).toBe("number");
    }
  });

  it("all customers have valid status", () => {
    const validStatuses = ["active", "trial", "past-due", "churned", "paused"];
    for (const customer of MOCK_CUSTOMERS) {
      expect(validStatuses).toContain(customer.status);
    }
  });

  it("MRR values are positive", () => {
    for (const customer of MOCK_CUSTOMERS) {
      expect(customer.mrr).toBeGreaterThan(0);
    }
  });

  it("LTV is at least MRR", () => {
    for (const customer of MOCK_CUSTOMERS) {
      expect(customer.lifetime_value).toBeGreaterThanOrEqual(customer.mrr);
    }
  });
});
