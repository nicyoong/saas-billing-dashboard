import { describe, it, expect, vi } from "vitest";
import { formatCurrency, formatCompactNumber, formatDate } from "@/lib/types";
import { cn } from "@/lib/utils";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { render, screen } from "@testing-library/react";
import { useState } from "react";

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
});

// ─── formatCompactNumber() ──────────────────────────────────────────────────

describe("formatCompactNumber()", () => {
  it("formats thousands", () => {
    expect(formatCompactNumber(1500)).toBe("1.5K");
  });

  it("formats millions", () => {
    expect(formatCompactNumber(2500000)).toBe("2.5M");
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
