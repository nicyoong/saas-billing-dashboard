import { describe, it, expect } from "vitest";
import { formatDate, formatCurrency, formatCompactNumber } from "@/lib/types";
import { cn } from "@/lib/utils";

describe("Utility functions", () => {
  describe("cn()", () => {
    it("joins classes with spaces", () => {
      expect(cn("a", "b", "c")).toBe("a b c");
    });

    it("filters out falsy values", () => {
      expect(cn("a", false, null, undefined, "", "b")).toBe("a b");
    });

    it("handles conditional classes", () => {
      const active = true;
      expect(cn("base", active && "active")).toBe("base active");

      const inactive = false;
      expect(cn("base", inactive && "active")).toBe("base");
    });

    it("handles array of classes", () => {
      expect(cn(["a", "b"], "c")).toBe("a b c");
    });
  });

  describe("formatCurrency()", () => {
    it("formats USD positive amounts", () => {
      expect(formatCurrency(1234.5)).toBe("$1,234.50");
    });

    it("formats USD zero", () => {
      expect(formatCurrency(0)).toBe("$0.00");
    });

    it("formats negative amounts", () => {
      expect(formatCurrency(-500)).toBe("-$500.00");
    });

    it("formats EUR currency", () => {
      expect(formatCurrency(999, "EUR")).toContain("€");
    });

    it("formats MYR currency", () => {
      const result = formatCurrency(1500, "MYR");
      expect(result).toContain("1,500.00");
    });

    it("handles large numbers", () => {
      expect(formatCurrency(1_000_000)).toBe("$1,000,000.00");
    });

    it("handles decimal precision", () => {
      expect(formatCurrency(10.999)).toBe("$11.00");
      expect(formatCurrency(10.1)).toBe("$10.10");
    });
  });

  describe("formatCompactNumber()", () => {
    it("formats numbers below 1K without suffix", () => {
      expect(formatCompactNumber(500)).toBe("500");
    });

    it("formats thousands with K suffix", () => {
      expect(formatCompactNumber(5000)).toBe("5.0K");
      expect(formatCompactNumber(1500)).toBe("1.5K");
      expect(formatCompactNumber(9999)).toBe("10.0K");
    });

    it("formats millions with M suffix", () => {
      expect(formatCompactNumber(1_000_000)).toBe("1.0M");
      expect(formatCompactNumber(5_500_000)).toBe("5.5M");
    });

    it("handles negative numbers", () => {
      expect(formatCompactNumber(-1500)).toBe("-1.5K");
      expect(formatCompactNumber(-500)).toBe("-500");
    });

    it("handles zero", () => {
      expect(formatCompactNumber(0)).toBe("0");
    });
  });

  describe("formatDate()", () => {
    it("formats a date string", () => {
      expect(formatDate("2026-08-15")).toBe("Aug 15, 2026");
    });

    it("formats end of year", () => {
      expect(formatDate("2026-12-31")).toBe("Dec 31, 2026");
    });

    it("formats start of year", () => {
      expect(formatDate("2026-01-01")).toBe("Jan 1, 2026");
    });

    it("handles single-digit day", () => {
      expect(formatDate("2026-01-05")).toBe("Jan 5, 2026");
    });

    it("handles invalid date", () => {
      // Invalid dates may throw or return "Invalid Date"
      expect(() => formatDate("invalid")).toThrow();
    });
  });

  describe("formatDateShort()", () => {
    it("formats date without year", () => {
      expect(formatDateShort("2026-08-15")).toBe("Aug 15");
    });

    it("formats Jan 1 correctly", () => {
      expect(formatDateShort("2026-01-01")).toBe("Jan 1");
    });

    it("handles leap year", () => {
      expect(formatDateShort("2024-02-29")).toBe("Feb 29");
    });
  });
});
