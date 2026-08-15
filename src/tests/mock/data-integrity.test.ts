import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MOCK_MRR_SNAPSHOTS } from "@/mock/data";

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

describe("Cohort data integrity", () => {
  it("all cohorts have positive retention counts", () => {
    for (const cohort of MOCK_COHORTS) {
      expect(cohort.retained).toBeGreaterThan(0);
      expect(cohort.total).toBeGreaterThan(0);
    }
  });

  it("retained <= total for all cohorts", () => {
    for (const cohort of MOCK_COHORTS) {
      expect(cohort.retained).toBeLessThanOrEqual(cohort.total);
    }
  });

  it("all data points are between 0 and 1", () => {
    for (const cohort of MOCK_COHORTS) {
      for (const rate of cohort.data) {
        expect(rate).toBeGreaterThanOrEqual(0);
        expect(rate).toBeLessThanOrEqual(1);
      }
    }
  });

  it("retention is monotonically non-increasing within each cohort", () => {
    for (const cohort of MOCK_COHORTS) {
      for (let i = 1; i < cohort.data.length; i++) {
        expect(cohort.data[i]).toBeLessThanOrEqual(cohort.data[i - 1]);
      }
    }
  });
});
