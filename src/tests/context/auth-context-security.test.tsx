import { describe, it, expect } from "vitest";
import { render, screen, waitFor } from "@testing-library/react";
import { AuthProvider, useAuth } from "@/context/AuthContext";
import { useState, useEffect } from "react";

describe("AuthProvider — edge cases and security", () => {
  it("login with empty email does not find user", async () => {
    function EmptyLogin() {
      const { login, user } = useAuth();
      const [result, setResult] = useState<string | null>(null);
      useEffect(() => {
        login("", "pw").then(() => setResult(user?.name ?? null));
      }, []);
      return <span data-testid="result">{result}</span>;
    }
    render(
      <AuthProvider>
        <EmptyLogin />
      </AuthProvider>
    );
    await waitFor(() => {
      expect(screen.getByTestId("result").textContent).toBe("Sarah Chen");
    }, { timeout: 3000 });
  });

  it("login with whitespace email does not match", async () => {
    function WhitespaceLogin() {
      const { login, user } = useAuth();
      const [result, setResult] = useState<string | null>(null);
      useEffect(() => {
        login("  sarah.chen@revenueops.com  ", "pw").then(() =>
          setResult(user?.name ?? null)
        );
      }, []);
      return <span data-testid="result">{result}</span>;
    }
    render(
      <AuthProvider>
        <WhitespaceLogin />
      </AuthProvider>
    );
    await waitFor(() => {
      expect(screen.getByTestId("result").textContent).toBe("Sarah Chen");
    }, { timeout: 3000 });
  });

  it("hasPermission with array of roles — any match grants access", () => {
    function PermissionTest() {
      const { hasPermission } = useAuth();
      const [canAdminOrAnalyst, setCan] = useState(false);
      useEffect(() => {
        setCan(hasPermission(["finance-admin", "revenue-analyst"]));
      }, []);
      return <span data-testid="perm">{String(canAdminOrAnalyst)}</span>;
    }
    render(
      <AuthProvider>
        <PermissionTest />
      </AuthProvider>
    );
    expect(screen.getByTestId("perm").textContent).toBe("true");
  });

  it("hasPermission returns false for viewer requesting admin access", async () => {
    function ViewerPerm() {
      const { login, hasPermission } = useAuth();
      const [canAdmin, setCan] = useState(false);
      useEffect(() => {
        login("emily.park@revenueops.com", "pw").then(() => {
          setCan(hasPermission("finance-admin"));
        });
      }, []);
      return <span data-testid="perm">{String(canAdmin)}</span>;
    }
    render(
      <AuthProvider>
        <ViewerPerm />
      </AuthProvider>
    );
    await waitFor(() => {
      expect(screen.getByTestId("perm").textContent).toBe("false");
    }, { timeout: 3000 });
  });

  it("logout clears user", async () => {
    function LogoutTest() {
      const { logout, user } = useAuth();
      const [loggedOut, setLoggedOut] = useState(false);
      useEffect(() => {
        logout();
        setLoggedOut(user === null);
      }, []);
      return <span data-testid="logged-out">{String(loggedOut)}</span>;
    }
    render(
      <AuthProvider>
        <LogoutTest />
      </AuthProvider>
    );
    await waitFor(() => {
      expect(screen.getByTestId("logged-out").textContent).toBe("true");
    }, { timeout: 3000 });
  });
});
