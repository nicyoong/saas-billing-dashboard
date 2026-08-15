import { describe, it, expect } from "vitest";
import { MOCK_MRR_SNAPSHOTS, MOCK_COHORTS } from "@/mock/data";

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

  it("has 8 months of data", () => {
    expect(MOCK_MRR_SNAPSHOTS).toHaveLength(8);
  });

  it("MRR increases month over month", () => {
    for (let i = 1; i < MOCK_MRR_SNAPSHOTS.length; i++) {
      expect(MOCK_MRR_SNAPSHOTS[i].mrr).toBeGreaterThan(MOCK_MRR_SNAPSHOTS[i - 1].mrr);
    }
  });

  it("ARR equals MRR * 12", () => {
    for (const snap of MOCK_MRR_SNAPSHOTS) {
      expect(snap.arr).toBe(snap.mrr * 12);
    }
  });
});

describe("Cohort data integrity", () => {
  it("has 7 cohorts", () => {
    expect(MOCK_COHORTS).toHaveLength(7);
  });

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

  it("first month retention is 100%", () => {
    for (const cohort of MOCK_COHORTS) {
      expect(cohort.data[0]).toBe(1.0);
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

describe("Total new MRR across all months", () => {
  it("equals sum of all new_mrr values", () => {
    const total = MOCK_MRR_SNAPSHOTS.reduce((s, m) => s + m.new_mrr, 0);
    expect(total).toBe(43800);
  });
});
