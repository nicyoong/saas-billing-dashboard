import { test, expect } from "@playwright/test";

test.describe("RevenueOps Mobile Experience", () => {
  test.use({ viewport: { width: 375, height: 667 } }); // iPhone 8 dimensions

  test("shows mobile bottom navigation", async ({ page }) => {
    await page.goto("/dashboard");

    // Verify bottom tab bar is visible
    await expect(page.getByRole("navigation", { name: /mobile/i })).toBeVisible();
    await expect(page.getByRole("link", { name: "Home" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Subs" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Invoices" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Reports" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Profile" })).toBeVisible();
  });

  test("mobile hamburger menu works", async ({ page }) => {
    await page.goto("/dashboard");

    // Click hamburger menu
    const hamburger = page.getByRole("button", { name: /toggle menu/i });
    await hamburger.click();

    // Verify mobile drawer opens
    await expect(page.getByText("Dashboard")).toBeVisible();
    await expect(page.getByText("Subscriptions")).toBeVisible();
    await expect(page.getByText("Invoices")).toBeVisible();
  });

  test("mobile search works", async ({ page }) => {
    await page.goto("/subscriptions");

    // Find search input in mobile drawer
    const searchInput = page.getByPlaceholder(/search/i);
    await searchInput.fill("Acme");

    // Verify filter works
    await expect(page.getByText("Acme Corporation")).toBeVisible();
  });
});
