# RevenueOps — SaaS Billing & Dunning Dashboard

Production-grade Next.js 14 App Router project for revenue operations management.

## Project Structure

```
src/
├── app/                          # Next.js App Router pages
│   ├── layout.tsx                # Root layout (SEO, metadata, JSON-LD)
│   ├── globals.css               # Tailwind v4 design tokens + base styles
│   ├── page.tsx                  # Entry → Dashboard
│   ├── dashboard/                # Revenue overview dashboard
│   ├── subscriptions/            # Subscription lifecycle management
│   ├── invoices/                 # Invoice management & tracking
│   ├── dunning/                  # Failed payment recovery pipeline
│   ├── reports/                  # MRR analytics & revenue reports
│   └── settings/                 # Tax, dunning rules, team, API config
│
├── components/
│   ├── ui/                       # Reusable UI component library (17 components)
│   │   ├── Button.tsx            # 5 variants: primary, secondary, outline, ghost, destructive
│   │   ├── Badge.tsx             # SubscriptionStatusBadge, InvoiceStatusBadge
│   │   ├── Card.tsx              # Card with hover states
│   │   ├── Input.tsx             # Input, Textarea, Label
│   │   ├── Select.tsx            # Radix-based Select
│   │   ├── Checkbox.tsx          # Radix-based Checkbox
│   │   ├── RadioGroup.tsx        # Radix-based RadioGroup
│   │   ├── Dialog.tsx            # Radix Dialog/Modal
│   │   ├── Drawer.tsx            # Side drawer
│   │   ├── Tabs.tsx              # Radix Tabs
│   │   ├── Toast.tsx             # Toast notification system
│   │   ├── Skeleton.tsx          # Loading skeletons
│   │   ├── EmptyState.tsx        # Empty state with icon
│   │   ├── Breadcrumbs.tsx       # Breadcrumb navigation
│   │   ├── Dropdown.tsx          # Custom dropdown
│   │   └── SectionHeading.tsx    # Eyebrow + title + subtitle heading
│   │
│   ├── data/                     # Data visualization components
│   │   ├── DataTable.tsx         # Sortable, filterable, paginated table
│   │   ├── StatCard.tsx          # MRR/ARR/LTV stat cards
│   │   ├── TrendIndicator.tsx    # ▲/▼ with percentage
│   │   ├── CurrencyDisplay.tsx   # Formatted currency (compact/full/decimals)
│   │   └── CohortHeatmap.tsx     # Retention cohort heatmap
│   │
│   └── layout/                   # Application shell components
│       ├── AppShell.tsx          # Full page shell with Suspense
│       ├── TopBar.tsx            # Portal name, period, currency, notifications, user
│       ├── Navbar.tsx            # Main nav with search + CTA, mobile drawer
│       ├── Sidebar.tsx           # Collapsible sidebar with sections
│       ├── Footer.tsx            # Company, compliance, support links
│       └── MobileBottomBar.tsx   # 5-tab bottom nav for mobile
│
├── context/
│   └── AuthContext.tsx           # Mock auth with role-based access (admin/analyst/viewer)
│
├── lib/
│   ├── types.ts                  # TypeScript interfaces + formatting utilities
│   └── utils.ts                  # cn() helper + date utilities
│
└── mock/
    └── data.ts                   # Mock customers, invoices, dunning records, MRR data
```

## Design System

| Token | Value | Usage |
|-------|-------|-------|
| `--color-background` | `#0F172A` | App base |
| `--color-surface` | `#1E293B` | Cards, panels |
| `--color-surface-muted` | `#334155` | Inputs, hover states |
| `--color-primary` | `#10B981` | Revenue/money positive |
| `--color-blue` | `#38BDF8` | Actions, links |
| `--color-amber` | `#F59E0B` | At-risk warnings |
| `--color-red` | `#EF4444` | Churned, failed |
| `--font-sans` | Inter | Body text |
| `--font-mono` | JetBrains Mono | Invoice IDs, amounts |

## Pages & Features

| Route | Feature |
|-------|---------|
| `/` | Redirects to Dashboard |
| `/dashboard` | MRR overview, cohort heatmap, dunning pipeline, recent customers |
| `/subscriptions` | Full customer table with status filters, search, CSV export |
| `/invoices` | Invoice management with status breakdown, paid/pending/failed stats |
| `/dunning` | Payment failure recovery pipeline with stage tracking |
| `/reports` | 8-month MRR trajectory table with net revenue retention |
| `/settings` | Tabbed config: Billing/Taxes, Dunning Rules, Team & Access, API/Webhooks |

## Running the Project

```bash
npm run dev        # Start dev server at http://localhost:3000
npm run build      # Production build
npm start          # Start production server
```

## Key Dependencies

- **Next.js 14** + App Router + TypeScript strict mode
- **Tailwind CSS v4** with custom design tokens
- **Radix UI** (Dialog, Select, Tabs, Checkbox, RadioGroup)
- **class-variance-authority** + **clsx** + **tailwind-merge** for component styling
- **lucide-react** for icons
- **date-fns** for date formatting
