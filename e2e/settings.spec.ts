import { test, expect } from "@playwright/test";

test.describe("RevenueOps Settings Page", () => {
  test("renders all settings tabs", async ({ page }) => {
    await page.goto("/settings");

    // Verify tabs are present
    await expect(page.getByText("Billing & Taxes")).toBeVisible();
    await expect(page.getByText("Dunning Rules")).toBeVisible();
    await expect(page.getByText("Team & Access")).toBeVisible();
    await expect(page.getByText("API & Webhooks")).toBeVisible();
  });

  test("switches between tabs", async ({ page }) => {
    await page.goto("/settings");

    // Click on Dunning Rules tab
    await page.getByText("Dunning Rules").click();
    await expect(page.getByText("Dunning Management Rules")).toBeVisible();

    // Click on Team & Access tab
    await page.getByText("Team & Access").click();
    await expect(page.getByText("Team Members")).toBeVisible();
  });

  test("displays team members", async ({ page }) => {
    await page.goto("/settings");
    await page.getByText("Team & Access").click();

    // Verify team members are listed
    await expect(page.getByText("Sarah Chen")).toBeVisible();
    await expect(page.getByText("Marcus Johnson")).toBeVisible();
    await expect(page.getByText("Emily Park")).toBeVisible();
  });

  test("has company information form", async ({ page }) => {
    await page.goto("/settings");

    // Verify company info fields
    await expect(page.getByLabel(/company name/i)).toBeVisible();
    await expect(page.getByLabel(/tax id/i)).toBeVisible();
    await expect(page.getByLabel(/billing address/i)).toBeVisible();
  });
});
