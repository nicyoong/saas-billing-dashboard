"use client";

import { cn } from "@/lib/utils";
import { Bell, ChevronDown, Settings, LogOut, User } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { useState } from "react";
import { Dropdown } from "@/components/ui/Dropdown";

export function TopBar() {
  const { user, logout } = useAuth();
  const [currency, setCurrency] = useState("USD");

  const currencies = [
    { code: "USD", label: "USD ($)", flag: "🇺🇸" },
    { code: "EUR", label: "EUR (€)", flag: "🇪🇺" },
    { code: "MYR", label: "MYR (RM)", flag: "🇲🇾" },
  ];

  const fiscalPeriods = [
    "FY2026 Q3 (Jul–Sep)",
    "FY2026 Q2 (Apr–Jun)",
    "FY2026 Q1 (Jan–Mar)",
    "FY2025 Q4 (Oct–Dec)",
  ];

  return (
    <header className="sticky top-0 z-40 bg-surface/80 backdrop-blur-md border-b border-border">
      <div className="flex items-center justify-between h-10 px-4">
        <div className="flex items-center gap-4">
          <span className="text-xs font-semibold text-primary tracking-wider uppercase">
            RevenueOps
          </span>
          <div className="hidden sm:flex items-center gap-2">
            <span className="text-xs text-gray-500">Period:</span>
            <select
              className="text-xs bg-transparent text-gray-300 border border-border rounded px-2 py-0.5 focus:outline-none focus:ring-1 focus:ring-blue-400"
              defaultValue={fiscalPeriods[0]}
            >
              {fiscalPeriods.map((p) => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Currency selector */}
          <div className="hidden sm:flex items-center gap-1.5 px-2 py-1 rounded border border-border">
            <span className="text-xs text-gray-500">Currency:</span>
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              className="text-xs bg-transparent text-gray-300 border-none focus:outline-none cursor-pointer"
            >
              {currencies.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.flag} {c.code}
                </option>
              ))}
            </select>
          </div>

          {/* Notification bell */}
          <button
            className="relative p-1.5 rounded-md text-gray-400 hover:text-foreground hover:bg-surface-muted transition-colors"
            aria-label="Notifications"
          >
            <Bell className="h-4 w-4" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
          </button>

          {/* User avatar dropdown */}
          <Dropdown
            align="right"
            trigger={
              <button className="flex items-center gap-2 ml-1 p-1 rounded-md hover:bg-surface-muted transition-colors">
                <img
                  src={user?.avatar}
                  alt={user?.name}
                  className="h-6 w-6 rounded-full"
                />
                <span className="hidden md:inline text-xs text-gray-300 font-medium">
                  {user?.name}
                </span>
                <ChevronDown className="hidden md:block h-3 w-3 text-gray-500" />
              </button>
            }
          >
            <div className="px-3 py-2 border-b border-border">
              <p className="text-sm font-medium text-foreground">{user?.name}</p>
              <p className="text-xs text-gray-500">{user?.email}</p>
              <p className="text-xs text-primary mt-0.5 capitalize">{user?.role.replace("-", " ")}</p>
            </div>
            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:bg-surface-muted transition-colors">
              <User className="h-4 w-4" />
              View Profile
            </button>
            <button className="w-full flex items-center gap-2 px-3 py-2 text-sm text-gray-300 hover:bg-surface-muted transition-colors">
              <Settings className="h-4 w-4" />
              Account Settings
            </button>
            <div className="border-t border-border my-1" />
            <button
              onClick={logout}
              className="w-full flex items-center gap-2 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
            >
              <LogOut className="h-4 w-4" />
              Sign Out
            </button>
          </Dropdown>
        </div>
      </div>
    </header>
  );
}
