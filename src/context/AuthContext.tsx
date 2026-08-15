"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  type ReactNode,
} from "react";

export type UserRole = "finance-admin" | "revenue-analyst" | "viewer";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  department: string;
}

export interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  hasPermission: (required: UserRole | UserRole[]) => boolean;
}

const MOCK_USERS: Record<string, User> = {
  admin: {
    id: "usr_001",
    name: "Sarah Chen",
    email: "sarah.chen@revenueops.com",
    role: "finance-admin",
    avatar: "https://ui-avatars.com/api/?name=SC&background=10B981&color=fff&bold=true",
    department: "Finance",
  },
  analyst: {
    id: "usr_002",
    name: "Marcus Johnson",
    email: "marcus.j@revenueops.com",
    role: "revenue-analyst",
    avatar: "https://ui-avatars.com/api/?name=MJ&background=38BDF8&color=fff&bold=true",
    department: "Revenue Operations",
  },
  viewer: {
    id: "usr_003",
    name: "Emily Park",
    email: "emily.park@revenueops.com",
    role: "viewer",
    avatar: "https://ui-avatars.com/api/?name=EP&background=A78BFA&color=fff&bold=true",
    department: "Customer Success",
  },
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(MOCK_USERS.admin);
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (email: string, _password: string) => {
    setIsLoading(true);
    // Simulate async auth
    await new Promise((resolve) => setTimeout(resolve, 500));
    const found = Object.values(MOCK_USERS).find((u) => u.email === email);
    if (found) {
      setUser(found);
    }
    setIsLoading(false);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const hasPermission = useCallback(
    (required: UserRole | UserRole[]) => {
      if (!user) return false;
      const requiredRoles = Array.isArray(required) ? required : [required];
      const roleHierarchy: Record<UserRole, number> = {
        "finance-admin": 3,
        "revenue-analyst": 2,
        viewer: 1,
      };
      return requiredRoles.some(
        (r) => roleHierarchy[user.role] >= roleHierarchy[r]
      );
    },
    [user]
  );

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, hasPermission }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
