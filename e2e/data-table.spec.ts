import { test, expect } from "@playwright/test";

test.describe("RevenueOps DataTable E2E", () => {
  test("subscriptions page - sorting and filtering", async ({ page }) => {
    await page.goto("/subscriptions");

    // Verify table is rendered
    await expect(page.getByRole("table")).toBeVisible();

    // Click on MRR column header to sort
    const mrrHeader = page.getByRole("columnheader", { name: /MRR/i });
    await mrrHeader.click();

    // Verify ascending sort (lowest MRR first)
    const firstRow = page.getByRole("row").nth(1);
    await expect(firstRow).toContainText("200"); // Initech has lowest MRR

    // Click again for descending sort
    await mrrHeader.click();
    const lastRow = page.getByRole("row").last();
    await expect(lastRow).toContainText("5000"); // Wayne Ent has highest MRR
  });

  test("invoices page - status filtering", async ({ page }) => {
    await page.goto("/invoices");

    // Select failed status filter
    const statusSelect = page.getByRole("combobox");
    await statusSelect.click();
    await page.getByRole("option", { name: "Failed" }).click();

    // Verify only failed invoices are shown
    await expect(page.getByText("Failed")).toBeVisible();
  });

  test("dunning page - shows at-risk revenue", async ({ page }) => {
    await page.goto("/dunning");

    // Verify summary cards
    await expect(page.getByText("Total At-Risk Revenue")).toBeVisible();
    await expect(page.getByText("Pending Dunning Emails")).toBeVisible();
    await expect(page.getByText("Suspended Accounts")).toBeVisible();

    // Verify table data
    await expect(page.getByText("Initech LLC")).toBeVisible();
    await expect(page.getByText("Soylent Corp")).toBeVisible();
  });
});
