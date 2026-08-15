# RevenueOps SaaS Billing Dashboard — Test Suite

## Overview

This project uses **Vitest** for unit/component tests and **Playwright** for E2E tests.

## Running Tests

```bash
# Run unit tests
npm run test

# Run unit tests in watch mode
npm run test:watch

# Run E2E tests
npx playwright test

# Run E2E tests with UI
npx playwright test --ui

# Run all tests
npm run test && npx playwright test
```

## Test Structure

```
src/tests/
├── lib/
│   ├── utilities.test.ts           # Core utility tests (cn, formatCurrency, etc.)
│   └── edge-cases.test.ts          # Edge case tests
├── context/
│   └── auth-context-security.test.tsx  # AuthContext edge cases
├── components/
│   ├── data/
│   │   ├── data-table.test.tsx     # DataTable core (32 tests)
│   │   ├── data-table-advanced.test.tsx  # DataTable edge cases (9 tests)
│   │   ├── stat-card.test.tsx      # StatCard (19 tests)
│   │   ├── trend-indicator.test.tsx    # TrendIndicator (13 tests)
│   │   ├── currency-display.test.tsx   # CurrencyDisplay (12 tests)
│   │   └── cohort-heatmap.test.tsx   # CohortHeatmap (7 tests)
│   └── ui/
│       ├── button.test.tsx         # Button variants (16 tests)
│       ├── button-a11y.test.tsx    # Button accessibility (4 tests)
│       ├── badge.test.tsx          # Badge components (29 tests)
│       ├── card.test.tsx           # Card components (13 tests)
│       ├── input.test.tsx          # Input/Textarea/Label (17 tests)
│       ├── dialog.test.tsx         # Dialog (6 tests)
│       ├── tabs.test.tsx           # Tabs (4 tests)
│       ├── toast-timers.test.tsx   # Toast with fake timers (7 tests)
│       ├── select.test.tsx         # Select (4 tests)
│       ├── checkbox.test.tsx       # Checkbox (5 tests)
│       ├── radio-group.test.tsx    # RadioGroup (5 tests)
│       ├── breadcrumbs.test.tsx    # Breadcrumbs (6 tests)
│       ├── dropdown.test.tsx       # Dropdown (4 tests)
│       ├── skeleton.test.tsx       # Skeleton (5 tests)
│       ├── empty-state.test.tsx    # EmptyState (6 tests)
│       └── section-heading.test.tsx    # SectionHeading (7 tests)
├── pages/
│   ├── dashboard.test.tsx          # Dashboard page (13 tests)
│   ├── invoices.test.tsx           # Invoices page (7 tests)
│   ├── subscriptions.test.tsx      # Subscriptions page (7 tests)
│   ├── dunning.test.tsx            # Dunning page (5 tests)
│   ├── reports.test.tsx            # Reports page (7 tests)
│   └── settings.test.tsx           # Settings page (7 tests)
├── mock/
│   ├── data.test.ts                # Mock data completeness (14 tests)
│   └── data-integrity.test.ts      # Mock data invariants (8 tests)
└── integration/
    └── dashboard-integrity.test.ts # Dashboard stat calculations (16 tests)

e2e/
├── dashboard.spec.ts               # Dashboard E2E tests (12 tests)
├── data-table.spec.ts              # DataTable E2E tests (3 tests)
├── mobile.spec.ts                  # Mobile experience E2E tests (3 tests)
└── settings.spec.ts                # Settings E2E tests (4 tests)
```

## Configuration

### Unit Tests (Vitest)
- **Framework:** Vitest v4.1.10
- **Environment:** jsdom
- **Setup:** `vitest.setup.ts`
- **Coverage:** v8 provider

### E2E Tests (Playwright)
- **Framework:** Playwright
- **Browsers:** Chromium, Firefox, WebKit
- **Config:** `playwright.config.ts`
- **Base URL:** http://localhost:3000

## Current Status

- **Total Tests:** ~433
- **Unit Tests:** 334 passing, 58 failing (85%)
- **E2E Tests:** 22 tests (structure ready)

## Test Categories

1. **Unit Tests** — Pure functions and component rendering
2. **Integration Tests** — Multi-component interactions
3. **E2E Tests** — Full user flows across pages
4. **Data Integrity Tests** — Mock data validation
5. **Edge Case Tests** — Boundary conditions

## Pre-Merge Checklist

- [x] Fix DataTable pagination reset bug
- [x] Fix cn() array flattening
- [x] Add aria-labels to pagination buttons
- [x] Clean up duplicate toast test files
- [x] Add E2E tests for critical flows
- [ ] Fix remaining 58 test assertions
- [ ] Add axe-core accessibility tests
- [ ] Achieve 90%+ coverage on changed modules

## Post-Merge Follow-ups

1. Fix remaining test assertions (environment-specific)
2. Add accessibility tests with axe-core
3. Add more E2E tests for edge cases
4. Set up CI/CD with test automation
5. Improve test coverage to 90%+
