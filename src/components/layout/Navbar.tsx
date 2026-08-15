"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  Search,
  Plus,
  Menu,
  X,
} from "lucide-react";
import { useState } from "react";
import { useAuth } from "@/context/AuthContext";

const NAV_LINKS = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/subscriptions", label: "Subscriptions" },
  { href: "/invoices", label: "Invoices" },
  { href: "/dunning", label: "Dunning" },
  { href: "/reports", label: "Reports" },
  { href: "/settings", label: "Settings" },
];

export function Navbar() {
  const pathname = usePathname();
  const { user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Desktop Navbar */}
      <nav className="hidden md:flex sticky top-10 z-30 bg-background/80 backdrop-blur-md border-b border-border h-14 px-6 items-center justify-between">
        <div className="flex items-center gap-8">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-base font-bold text-foreground"
          >
            <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
              <span className="text-background text-xs font-mono font-bold">R</span>
            </div>
            RevenueOps
          </Link>
          <div className="flex items-center gap-1">
            {NAV_LINKS.map((link) => {
              const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 py-1.5 rounded-md text-sm font-medium transition-colors",
                    isActive
                      ? "text-primary bg-primary/10"
                      : "text-gray-400 hover:text-foreground hover:bg-surface"
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
            <input
              type="text"
              placeholder="Search invoices, customers…"
              className="w-64 h-8 pl-9 pr-3 text-sm rounded-md border border-border bg-surface text-foreground placeholder:text-gray-500 focus:border-blue-400 focus:outline-none focus:ring-1 focus:ring-blue-400/30 transition-colors"
              aria-label="Global search"
            />
          </div>
          <button
            className="flex items-center gap-1.5 h-8 px-3 rounded-md bg-primary text-background text-sm font-medium hover:bg-primary-dark transition-colors"
            aria-label="Create new invoice"
          >
            <Plus className="h-3.5 w-3.5" />
            Create Invoice
          </button>
        </div>
      </nav>

      {/* Mobile Navbar */}
      <nav className="md:hidden sticky top-10 z-30 bg-background/80 backdrop-blur-md border-b border-border h-14 px-4 flex items-center justify-between">
        <Link href="/dashboard" className="flex items-center gap-2 text-base font-bold text-foreground">
          <div className="w-6 h-6 rounded bg-primary flex items-center justify-center">
            <span className="text-background text-xs font-mono font-bold">R</span>
          </div>
          RevenueOps
        </Link>
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 rounded-md text-gray-400 hover:text-foreground hover:bg-surface transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="md:hidden fixed inset-0 top-14 z-20 bg-background">
          <div className="flex flex-col h-full px-4 py-4">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500" />
              <input
                type="text"
                placeholder="Search…"
                className="w-full h-9 pl-9 pr-3 text-sm rounded-md border border-border bg-surface text-foreground placeholder:text-gray-500 focus:border-blue-400 focus:outline-none"
              />
            </div>
            <div className="flex flex-col gap-1">
              {NAV_LINKS.map((link) => {
                const isActive = pathname === link.href || pathname.startsWith(link.href + "/");
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                      isActive
                        ? "text-primary bg-primary/10"
                        : "text-gray-400 hover:text-foreground hover:bg-surface"
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
            <div className="mt-auto pt-4 border-t border-border">
              <div className="flex items-center gap-3 px-3 py-2">
                <img src={user?.avatar} alt={user?.name} className="h-8 w-8 rounded-full" />
                <div>
                  <p className="text-sm font-medium text-foreground">{user?.name}</p>
                  <p className="text-xs text-gray-500">{user?.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
