"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  TrendingUp,
  Users,
  AlertTriangle,
  TrendingDown,
  FileText,
  Mail,
  CreditCard,
  Settings,
  FileSpreadsheet,
  Scale,
  BookOpen,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useState } from "react";

interface SidebarItem {
  section?: string;
  href?: string;
  label?: string;
  icon?: React.ElementType;
  badge?: number;
}

const SIDEBAR_ITEMS: SidebarItem[] = [
  { section: "Overview" },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/reports/mrr", label: "MRR Analytics", icon: TrendingUp },

  { section: "Subscriptions" },
  { href: "/subscriptions", label: "Active Subscriptions", icon: Users },
  { href: "/subscriptions?filter=past-due", label: "Past Due / At Risk", icon: AlertTriangle, badge: 2 },
  { href: "/subscriptions?filter=churned", label: "Churned Customers", icon: TrendingDown },

  { section: "Billing" },
  { href: "/invoices", label: "Invoice Management", icon: FileText },
  { href: "/dunning", label: "Dunning Campaigns", icon: Mail, badge: 4 },
  { href: "/invoices?filter=unpaid", label: "Payment Methods", icon: CreditCard },

  { section: "Configure" },
  { href: "/settings/tax", label: "Tax Configuration", icon: Scale },
  { href: "/settings/revenue", label: "Revenue Recognition", icon: BookOpen },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={cn(
        "hidden lg:flex flex-col sticky top-24 h-[calc(100vh-6rem)] border-r border-border bg-surface/50 transition-all duration-200",
        collapsed ? "w-14" : "w-56"
      )}
    >
      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed((c) => !c)}
        className="flex items-center justify-end h-10 px-3 border-b border-border text-gray-500 hover:text-foreground transition-colors"
        aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
      >
        {collapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
      </button>

      <nav className="flex-1 overflow-y-auto py-3 px-2" aria-label="Sidebar navigation">
        <ul className="space-y-0.5">
          {SIDEBAR_ITEMS.map((item, idx) => {
            // Section divider
            if (item.section) {
              if (collapsed) return null;
              return (
                <li key={idx}>
                  <p className="px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-gray-600">
                    {item.section}
                  </p>
                </li>
              );
            }

            const href = item.href!;
            const label = item.label!;
            const Icon = item.icon;
            const badge = item.badge;
            const isActive = pathname === href || pathname.startsWith(href + "/");

            return (
              <li key={href}>
                <Link
                  href={href}
                  className={cn(
                    "flex items-center gap-3 px-3 py-2 rounded-md text-sm transition-colors group",
                    isActive
                      ? "bg-primary/10 text-primary font-medium"
                      : "text-gray-400 hover:text-foreground hover:bg-surface-muted",
                    collapsed && "justify-center"
                  )}
                  title={collapsed ? label : undefined}
                >
                  {Icon && <Icon className={cn("h-4 w-4 flex-shrink-0", isActive && "text-primary")} />}
                  {!collapsed && (
                    <>
                      <span className="flex-1 text-left">{label}</span>
                      {badge && (
                        <span className={cn(
                          "text-xs px-1.5 py-0.5 rounded-full font-medium",
                          isActive ? "bg-primary/20 text-primary" : "bg-red-500/20 text-red-400"
                        )}>
                          {badge}
                        </span>
                      )}
                    </>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </aside>
  );
}
