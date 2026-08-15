import { cn } from "@/lib/utils";
import { getCurrentYear } from "@/lib/utils";

export function Footer() {
  const year = getCurrentYear();

  return (
    <footer className="border-t border-border bg-surface/50 mt-auto">
      <div className="max-w-screen-2xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Company */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-5 h-5 rounded bg-primary flex items-center justify-center">
                <span className="text-background text-xs font-mono font-bold">R</span>
              </div>
              <span className="text-sm font-semibold text-foreground">RevenueOps</span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              Enterprise SaaS subscription billing and dunning management platform.
              Trusted by 2,000+ revenue operations teams worldwide.
            </p>
          </div>

          {/* Compliance */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
              Compliance & Security
            </h4>
            <ul className="space-y-2">
              {["SOC 2 Type II", "GDPR Compliant", "PCI DSS Level 1", "ISO 27001", "Privacy Policy", "Terms of Service"].map((link) => (
                <li key={link}>
                  <a href="#" className="text-xs text-gray-500 hover:text-foreground transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">
              Support
            </h4>
            <ul className="space-y-2">
              {[
                { label: "Help Center", href: "#" },
                { label: "API Documentation", href: "#" },
                { label: "Status Page", href: "#" },
                { label: "Contact Support", href: "mailto:support@revenueops.com" },
                { label: "Community Forum", href: "#" },
              ].map(({ label, href }) => (
                <li key={label}>
                  <a href={href} className="text-xs text-gray-500 hover:text-foreground transition-colors">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-600">
            © {year} RevenueOps, Inc. All rights reserved.
          </p>
          <p className="text-xs text-gray-600">
            v2.4.1 · Built for finance teams who need precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
