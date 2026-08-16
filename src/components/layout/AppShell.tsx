"use client";

import { TopBar } from "./TopBar";
import { Navbar } from "./Navbar";
import { Sidebar } from "./Sidebar";
import { Footer } from "./Footer";
import { MobileBottomBar } from "./MobileBottomBar";
import { Suspense } from "react";
import { Skeleton } from "@/components/ui/Skeleton";
import { ToastProvider } from "@/components/ui/Toast";

interface AppShellProps {
  children: React.ReactNode;
}

export default function AppShell({ children }: AppShellProps) {
  return (
    <ToastProvider>
      <div className="min-h-screen flex flex-col bg-background">
        <TopBar />
        <Navbar />
        <div className="flex flex-1 pb-16 md:pb-0">
          <Sidebar />
          <main className="flex-1 min-w-0">
            <Suspense
              fallback={
                <div className="p-6 space-y-4">
                  <Skeleton className="h-8 w-48" />
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {Array.from({ length: 4 }).map((_, i) => (
                      <Skeleton key={i} className="h-32" />
                    ))}
                  </div>
                  <Skeleton className="h-64 w-full" />
                </div>
              }
            >
              {children}
            </Suspense>
          </main>
        </div>
        <Footer />
        <MobileBottomBar />
      </div>
    </ToastProvider>
  );
}
