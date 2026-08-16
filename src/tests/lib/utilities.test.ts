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
  });

  describe("formatCompactNumber()", () => {
    it("formats numbers below 1K without suffix", () => {
      expect(formatCompactNumber(500)).toBe("500");
    });

    it("formats thousands with K suffix", () => {
      expect(formatCompactNumber(5000)).toBe("5.0K");
      expect(formatCompactNumber(1500)).toBe("1.5K");
    });
  });

  describe("formatDate()", () => {
    it("formats a date string", () => {
      expect(formatDate("2026-08-15")).toBe("Aug 15, 2026");
    });

    it("formats end of year", () => {
      expect(formatDate("2026-12-31")).toBe("Dec 31, 2026");
    });
  });
});
