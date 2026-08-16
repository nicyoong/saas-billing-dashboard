import { describe, it, expect, vi } from "vitest";
import { formatCurrency, formatCompactNumber, formatDate, DUNNING_STAGE_LABELS } from "@/lib/types";
import { cn, getCurrentYear } from "@/lib/utils";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { render, screen, waitFor } from "@testing-library/react";
import { useState, useEffect } from "react";

// ─── cn() utility ────────────────────────────────────────────────────────────

describe("cn() utility", () => {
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

// ─── getCurrentYear() ────────────────────────────────────────────────────────

describe("getCurrentYear()", () => {
  it("returns current year as string", () => {
    const year = getCurrentYear();
    expect(typeof year).toBe("string");
    expect(year.length).toBe(4);
  });
});

// ─── formatCurrency() ────────────────────────────────────────────────────────

describe("formatCurrency()", () => {
  it("formats positive numbers", () => {
    expect(formatCurrency(1000)).toBe("$1,000.00");
  });

  it("formats decimals", () => {
    expect(formatCurrency(1234.56)).toBe("$1,234.56");
  });

  it("formats zero", () => {
    expect(formatCurrency(0)).toBe("$0.00");
  });

  it("formats negative numbers", () => {
    expect(formatCurrency(-500)).toBe("$-500.00");
  });
});

// ─── formatCompactNumber() ──────────────────────────────────────────────────

describe("formatCompactNumber()", () => {
  it("formats thousands", () => {
    expect(formatCompactNumber(1500)).toBe("1.5K");
  });

  it("formats millions", () => {
    expect(formatCompactNumber(2500000)).toBe("2.5M");
  });

  it("formats exact thousands", () => {
    expect(formatCompactNumber(1000)).toBe("1K");
  });

  it("formats numbers below 1000", () => {
    expect(formatCompactNumber(500)).toBe("500");
  });
});

// ─── formatDate() ────────────────────────────────────────────────────────────

describe("formatDate()", () => {
  it("formats valid date string", () => {
    expect(formatDate("2026-08-15")).toBe("Aug 15, 2026");
  });

  it("returns empty string for empty input", () => {
    expect(formatDate("")).toBe("");
  });

  it("handles invalid date", () => {
    expect(formatDate("invalid")).toBe("");
  });
});

// ─── DUNNING_STAGE_LABELS ───────────────────────────────────────────────────

describe("DUNNING_STAGE_LABELS", () => {
  it("has expected keys", () => {
    expect(Object.keys(DUNNING_STAGE_LABELS).length).toBeGreaterThan(0);
  });
});

// ─── AuthProvider ────────────────────────────────────────────────────────────

describe("AuthProvider", () => {
  it("renders children", () => {
    render(
      <AuthProvider>
        <div>Children content</div>
      </AuthProvider>
    );
    expect(screen.getByText("Children content")).toBeInTheDocument();
  });

  it("provides auth context", () => {
    const TestComponent = () => {
      const { user } = useAuth();
      return <div data-testid="user">{user?.name || "Guest"}</div>;
    };

    render(
      <AuthProvider>
        <TestComponent />
      </AuthProvider>
    );
    expect(screen.getByTestId("user")).toBeInTheDocument();
  });
});
