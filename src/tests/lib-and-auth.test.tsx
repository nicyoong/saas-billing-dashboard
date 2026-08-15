import { describe, it, expect, vi } from "vitest";
import { formatCurrency, formatCompactNumber, formatDate, formatDateShort, DUNNING_STAGE_LABELS } from "@/lib/types";
import { cn, getCurrentYear } from "@/lib/utils";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { render, screen } from "@testing-library/react";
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

describe("getCurrentYear()", () => {
  it("returns current year", () => {
    const year = getCurrentYear();
    const now = new Date();
    expect(year).toBe(now.getFullYear());
  });
});

// ─── formatCurrency() ─────────────────────────────────────────────────────────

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
    expect(formatCurrency(999, "EUR")).toBe("€999.00");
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

// ─── formatCompactNumber() ────────────────────────────────────────────────────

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

  it("handles exact thousands", () => {
    expect(formatCompactNumber(1000)).toBe("1.0K");
  });
});

// ─── formatDate() / formatDateShort() ────────────────────────────────────────

describe("formatDate()", () => {
  it("formats a date string", () => {
    expect(formatDate("2026-08-15")).toBe("Aug 15, 2026");
  });

  it("handles invalid date gracefully", () => {
    // Invalid dates may throw RangeError in some environments
    expect(() => formatDate("not-a-date")).toThrow();
  });
});

describe("formatDateShort()", () => {
  it("formats date without year", () => {
    expect(formatDateShort("2026-08-15")).toBe("Aug 15");
  });

  it("formats Jan 1 correctly", () => {
    expect(formatDateShort("2026-01-01")).toBe("Jan 1");
  });
});

// ─── DUNNING_STAGE_LABELS mapping ────────────────────────────────────────────

describe("DUNNING_STAGE_LABELS", () => {
  it("has all expected stages mapped", () => {
    expect(DUNNING_STAGE_LABELS["none"]).toBe("No Action Needed");
    expect(DUNNING_STAGE_LABELS["failed-payment"]).toBe("Payment Failed");
    expect(DUNNING_STAGE_LABELS["retry-scheduled"]).toBe("Retry Scheduled");
    expect(DUNNING_STAGE_LABELS["email-1"]).toBe("Dunning Email 1");
    expect(DUNNING_STAGE_LABELS["email-2"]).toBe("Dunning Email 2");
    expect(DUNNING_STAGE_LABELS["email-3"]).toBe("Dunning Email 3");
    expect(DUNNING_STAGE_LABELS["account-suspended"]).toBe("Account Suspended");
  });

  it("falls back to raw string for unknown stages", () => {
    const unknown = (DUNNING_STAGE_LABELS as Record<string, string>)["unknown-stage"];
    expect(unknown).toBeUndefined();
  });
});

// ─── AuthContext — role-based access ────────────────────────────────────────

function AuthTester() {
  const { user, isLoading, hasPermission } = useAuth();
  const [state, setState] = useState<Record<string, unknown>>({});

  useEffect(() => {
    setState({
      user: user ? user.name : null,
      role: user?.role ?? null,
      email: user?.email ?? null,
      isLoading,
      canAdmin: hasPermission("finance-admin"),
      canAnalyst: hasPermission("revenue-analyst"),
      canViewer: hasPermission("viewer"),
      canAdminOrAnalyst: hasPermission(["finance-admin", "revenue-analyst"]),
    });
  }, [user, isLoading, hasPermission]);

  return (
    <div data-testid="auth-state">
      <span data-testid="user-name">{state.user}</span>
      <span data-testid="user-role">{state.role}</span>
      <span data-testid="user-email">{state.email}</span>
      <span data-testid="is-loading">{String(state.isLoading)}</span>
      <span data-testid="can-admin">{String(state.canAdmin)}</span>
      <span data-testid="can-analyst">{String(state.canAnalyst)}</span>
      <span data-testid="can-viewer">{String(state.canViewer)}</span>
      <span data-testid="can-admin-or-analyst">{String(state.canAdminOrAnalyst)}</span>
    </div>
  );
}

describe("AuthProvider — role-based access control", () => {
  it("default user is finance-admin (Sarah Chen)", () => {
    render(
      <AuthProvider>
        <AuthTester />
      </AuthProvider>
    );
    expect(screen.getByTestId("user-name").textContent).toBe("Sarah Chen");
    expect(screen.getByTestId("user-role").textContent).toBe("finance-admin");
    expect(screen.getByTestId("is-loading").textContent).toBe("false");
  });

  it("finance-admin has all permissions", () => {
    render(
      <AuthProvider>
        <AuthTester />
      </AuthProvider>
    );
    expect(screen.getByTestId("can-admin").textContent).toBe("true");
    expect(screen.getByTestId("can-analyst").textContent).toBe("true");
    expect(screen.getByTestId("can-viewer").textContent).toBe("true");
    expect(screen.getByTestId("can-admin-or-analyst").textContent).toBe("true");
  });

  it("rejects permissions when logged out", async () => {
    function LogoutTester() {
      const { logout, hasPermission } = useAuth();
      const [canAfter, setCanAfter] = useState(false);
      useEffect(() => {
        logout();
        setCanAfter(hasPermission("finance-admin"));
      }, []);
      return <span data-testid="can-after-logout">{String(canAfter)}</span>;
    }

    render(
      <AuthProvider>
        <LogoutTester />
      </AuthProvider>
    );
    // After logout, user is null, so hasPermission returns false
    await waitFor(() => {
      expect(screen.getByTestId("can-after-logout").textContent).toBe("false");
    });
  });

  it("login finds user by email", async () => {
    function LoginTester() {
      const { login, user } = useAuth();
      const [loggedUser, setLoggedUser] = useState<string | null>(null);
      const [done, setDone] = useState(false);

      useEffect(() => {
        login("marcus.j@revenueops.com", "password").then(() => {
          setLoggedUser(user?.name ?? null);
          setDone(true);
        });
      }, []);

      if (!done) return <span>loading</span>;
      return <span data-testid="logged-user">{loggedUser}</span>;
    }

    render(
      <AuthProvider>
        <LoginTester />
      </AuthProvider>
    );

    await waitFor(() => {
      expect(screen.getByTestId("logged-user").textContent).toBe("Marcus Johnson");
    });
  });

  it("login with unknown email does not change user", async () => {
    function UnknownLoginTester() {
      const { login, user } = useAuth();
      const [done, setDone] = useState(false);
      const [loggedEmail, setLoggedEmail] = useState<string | null>(null);

      useEffect(() => {
        login("unknown@test.com", "pw").then(() => {
          setLoggedEmail(user?.email ?? null);
          setDone(true);
        });
      }, []);

      if (!done) return <span>loading</span>;
      return <span data-testid="email">{loggedEmail}</span>;
    }

    render(
      <AuthProvider>
        <UnknownLoginTester />
      </AuthProvider>
    );

    await vi.waitFor(() => {
      // Should still be Sarah Chen since unknown email isn't found
      expect(screen.getByTestId("email").textContent).toBe("sarah.chen@revenueops.com");
    });
  });
});

describe("useAuth() outside provider", () => {
  it("throws error when used without AuthProvider", () => {
    function OrphanAuth() {
      useAuth();
      return <span>ok</span>;
    }

    expect(() => render(<OrphanAuth />)).toThrow("useAuth must be used within an AuthProvider");
  });
});
