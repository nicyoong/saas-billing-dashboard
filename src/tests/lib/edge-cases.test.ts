import { describe, it, expect } from "vitest";
import { formatDate, formatDateShort, formatCurrency, formatCompactNumber } from "@/lib/types";
import { cn, getCurrentYear } from "@/lib/utils";

describe("formatDate edge cases", () => {
  it("formats end of year", () => {
    expect(formatDate("2026-12-31")).toBe("Dec 31, 2026");
  });

  it("formats start of year", () => {
    expect(formatDate("2026-01-01")).toBe("Jan 1, 2026");
  });

  it("handles single-digit day", () => {
    expect(formatDate("2026-01-05")).toBe("Jan 5, 2026");
  });

  it("returns Invalid Date for invalid input", () => {
    // Invalid dates produce "Invalid Date" - this is expected behavior
    const result = formatDate("invalid");
    expect(result).toBe("Invalid Date");
  });
});

describe("formatDateShort edge cases", () => {
  it("handles leap year", () => {
    expect(formatDateShort("2024-02-29")).toBe("Feb 29");
  });

  it("formats month boundaries", () => {
    expect(formatDateShort("2026-01-01")).toBe("Jan 1");
    expect(formatDateShort("2026-12-31")).toBe("Dec 31");
  });
});

describe("formatCurrency edge cases", () => {
  it("handles very large numbers", () => {
    expect(formatCurrency(999999999.99)).toBe("$999,999,999.99");
  });

  it("handles negative zero", () => {
    const result = formatCurrency(-0);
    expect(result).toContain("$0.00");
  });

  it("handles GBP currency", () => {
    expect(formatCurrency(100, "GBP")).toContain("£");
  });

  it("handles JPY currency", () => {
    const result = formatCurrency(1000, "JPY");
    expect(result).toContain("¥");
  });

  it("handles MYR currency", () => {
    const result = formatCurrency(1500, "MYR");
    // MYR uses RM as symbol
    expect(result).toContain("RM");
  });
});

describe("formatCompactNumber edge cases", () => {
  it("handles exact K boundary", () => {
    expect(formatCompactNumber(999)).toBe("999");
    expect(formatCompactNumber(1000)).toBe("1.0K");
  });

  it("handles exact M boundary", () => {
    expect(formatCompactNumber(999999)).toBe("1000.0K");
    expect(formatCompactNumber(1000000)).toBe("1.0M");
  });

  it("handles decimals in K range", () => {
    expect(formatCompactNumber(1500)).toBe("1.5K");
    expect(formatCompactNumber(1999)).toBe("2.0K");
  });
});

describe("cn() edge cases", () => {
  it("handles all falsy inputs", () => {
    expect(cn(false, null, undefined, "", 0)).toBe("");
  });

  it("handles empty input", () => {
    expect(cn()).toBe("");
  });

  it("preserves order of classes", () => {
    expect(cn("a", "b", "c", "d")).toBe("a b c d");
  });

  it("flattens nested arrays", () => {
    expect(cn(["a", "b"], "c")).toBe("a b c");
  });
});

describe("getCurrentYear()", () => {
  it("returns a valid year", () => {
    const year = getCurrentYear();
    expect(year).toBeGreaterThan(2000);
    expect(year).toBeLessThan(2100);
  });
});
