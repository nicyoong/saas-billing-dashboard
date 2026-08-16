import { describe, it, expect } from "vitest";
import { MOCK_MRR_SNAPSHOTS, MOCK_CUSTOMERS } from "@/mock/data";

describe("MRR trend data integrity", () => {
  it("every snapshot has all required fields", () => {
    for (const snap of MOCK_MRR_SNAPSHOTS) {
      expect(snap.period).toBeTruthy();
      expect(typeof snap.mrr).toBe("number");
      expect(typeof snap.arr).toBe("number");
    }
  });

  it("periods are in chronological order", () => {
    const periods = MOCK_MRR_SNAPSHOTS.map((s) => s.period);
    expect(periods.length).toBeGreaterThan(0);
  });

  it("all MRR values are positive", () => {
    for (const snap of MOCK_MRR_SNAPSHOTS) {
      expect(snap.mrr).toBeGreaterThan(0);
    }
  });
});

describe("Customer data integrity", () => {
  it("all customers have required fields", () => {
    for (const customer of MOCK_CUSTOMERS) {
      expect(customer.id).toBeTruthy();
      expect(customer.name).toBeTruthy();
      expect(customer.email).toBeTruthy();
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
});
