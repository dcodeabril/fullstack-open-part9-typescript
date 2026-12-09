import { expect, test } from "@playwright/test";

test("opens a patient and creates all three entry types", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Patientor" })).toBeVisible();
  await page.getByRole("table").getByRole("link").first().click();

  await expect(page.getByRole("heading", { name: "Entries" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Add an entry" })).toBeVisible();

  await page.getByLabel("Date", { exact: true }).fill("2026-12-09");
  await page.getByLabel("Description").fill("E2E health check");
  await page.getByLabel("Specialist").fill("Dr Test");
  await page.getByRole("combobox", { name: "Health rating" }).click();
  await page.getByRole("option", { name: /High risk/ }).click();
  await page.getByRole("button", { name: "Add entry" }).click();
  await expect(page.getByText("E2E health check", { exact: true })).toBeVisible();

  await page.getByRole("combobox", { name: "Entry type" }).click();
  await page.getByRole("option", { name: "Occupational healthcare" }).click();
  await page.getByLabel("Date", { exact: true }).fill("2026-12-09");
  await page.getByLabel("Description").fill("E2E occupational visit");
  await page.getByLabel("Specialist").fill("Dr Test");
  await page.getByLabel("Employer").fill("Example employer");
  await page.getByLabel("Sick leave start").fill("2026-12-09");
  await page.getByLabel("Sick leave end").fill("2026-12-10");
  await page.getByRole("button", { name: "Add entry" }).click();
  await expect(page.getByText("E2E occupational visit", { exact: true })).toBeVisible();

  await page.getByRole("combobox", { name: "Entry type" }).click();
  await page.getByRole("option", { name: "Hospital" }).click();
  await page.getByLabel("Date", { exact: true }).fill("2026-12-09");
  await page.getByLabel("Description").fill("E2E hospital visit");
  await page.getByLabel("Specialist").fill("Dr Test");
  await page.getByLabel("Discharge date").fill("2026-12-10");
  await page.getByLabel("Discharge criteria").fill("Ready for discharge");
  await page.getByRole("button", { name: "Add entry" }).click();
  await expect(page.getByText("E2E hospital visit", { exact: true })).toBeVisible();

  await expect(page.getByText("Example employer", { exact: true })).toBeVisible();
  await expect(page.getByText("Ready for discharge", { exact: true })).toBeVisible();
});
