import { test, expect } from "@playwright/test";

test.describe("RevenueOps Dashboard E2E", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/dashboard");
  });

  test("renders dashboard with key sections", async ({ page }) => {
    // Page title
    await expect(page.getByText("Revenue Overview")).toBeVisible();

    // Stat cards
    await expect(page.getByText("Monthly Recurring Revenue")).toBeVisible();
    await expect(page.getByText("Annual Run Rate")).toBeVisible();
    await expect(page.getByText("Churn Rate")).toBeVisible();
    await expect(page.getByText("At-Risk Revenue")).toBeVisible();

    // Charts
    await expect(page.getByText("MRR Trajectory")).toBeVisible();
    await expect(page.getByText("Dunning Pipeline")).toBeVisible();
    await expect(page.getByText("Customer Retention Cohort")).toBeVisible();

    // Table
    await expect(page.getByText("Recent Subscriptions")).toBeVisible();
    await expect(page.getByText("Acme Corporation")).toBeVisible();
  });

  test("navigates to subscriptions page", async ({ page }) => {
    await page.getByRole("link", { name: "Subscriptions" }).click();
    await expect(page).toHaveURL("/subscriptions");
    await expect(page.getByText("Subscriptions")).toBeVisible();
  });

  test("navigates to invoices page", async ({ page }) => {
    await page.getByRole("link", { name: "Invoices" }).click();
    await expect(page).toHaveURL("/invoices");
    await expect(page.getByText("Invoices")).toBeVisible();
  });

  test("navigates to dunning page", async ({ page }) => {
    await page.getByRole("link", { name: "Dunning" }).click();
    await expect(page).toHaveURL("/dunning");
    await expect(page.getByText("Dunning Campaigns")).toBeVisible();
  });

  test("navigates to reports page", async ({ page }) => {
    await page.getByRole("link", { name: "Reports" }).click();
    await expect(page).toHaveURL("/reports");
    await expect(page.getByText("MRR & Revenue Reports")).toBeVisible();
  });

  test("navigates to settings page", async ({ page }) => {
    await page.getByRole("link", { name: "Settings" }).click();
    await expect(page).toHaveURL("/settings");
    await expect(page.getByText("Settings")).toBeVisible();
  });

  test("search filters subscriptions", async ({ page }) => {
    await page.getByRole("link", { name: "Subscriptions" }).click();
    await expect(page).toHaveURL("/subscriptions");

    const searchInput = page.getByPlaceholder(/search by name/i);
    await searchInput.fill("Acme");
    await expect(page.getByText("Acme Corporation")).toBeVisible();
    await expect(page.getByText("Globex Industries")).not.toBeVisible();
  });

  test("search filters invoices", async ({ page }) => {
    await page.getByRole("link", { name: "Invoices" }).click();
    await expect(page).toHaveURL("/invoices");

    const searchInput = page.getByPlaceholder(/search by invoice/i);
    await searchInput.fill("Globex");
    await expect(page.getByText("Globex Industries")).toBeVisible();
    await expect(page.getByText("Acme Corporation")).not.toBeVisible();
  });

  test("datatable pagination works", async ({ page }) => {
    await page.getByRole("link", { name: "Subscriptions" }).click();
    await expect(page).toHaveURL("/subscriptions");

    // Check pagination controls exist
    await expect(page.getByRole("button", { name: /next page/i })).toBeVisible();
    await expect(page.getByRole("button", { name: /previous page/i })).toBeVisible();

    // Click next page
    await page.getByRole("button", { name: /next page/i }).click();
    await expect(page.getByText("Tyrell")).toBeVisible();
  });

  test("top bar shows portal name and currency selector", async ({ page }) => {
    await expect(page.getByText("RevenueOps")).toBeVisible();
    await expect(page.getByRole("combobox")).toBeVisible();
  });

  test("sidebar navigation is accessible", async ({ page }) => {
    // Check sidebar links
    await expect(page.getByRole("link", { name: "Dashboard" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Active Subscriptions" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Invoice Management" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Dunning Campaigns" })).toBeVisible();
  });

  test("footer shows company info", async ({ page }) => {
    await expect(page.getByText("RevenueOps")).toBeVisible();
    await expect(page.getByText(/All rights reserved/i)).toBeVisible();
  });
});
