import { AuthProvider } from "@/context/AuthContext";
import AppShell from "@/components/layout/AppShell";
import { ErrorBoundary } from "@/components/ui/ErrorBoundary";
import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "RevenueOps - SaaS Billing & Dunning Dashboard",
  description: "Enterprise-grade subscription billing and revenue operations dashboard for finance teams",
  metadataBase: new URL("https://revenueops.com"),
  keywords: ["SaaS", "billing", "subscription", "revenue", "dunning", "MRR", "churn"],
  authors: [{ name: "RevenueOps" }],
  creator: "RevenueOps",
  publisher: "RevenueOps",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://revenueops.com",
    title: "RevenueOps - SaaS Billing Dashboard",
    description: "Enterprise-grade subscription billing and revenue operations dashboard",
    siteName: "RevenueOps",
  },
  twitter: {
    card: "summary_large_image",
    title: "RevenueOps - SaaS Billing Dashboard",
    description: "Enterprise-grade subscription billing and revenue operations dashboard",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">
        <ErrorBoundary>
          <AuthProvider>
            <AppShell>{children}</AppShell>
          </AuthProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
