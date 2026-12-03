import { expect, test } from "@playwright/test";

test("homepage renders the primary value proposition and booking CTA", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/RelayOps/);
  await expect(
    page.getByRole("heading", { name: /Stop following up leads manually/i }),
  ).toBeVisible();
  await expect(page.getByRole("link", { name: /Book a free call/i }).first()).toBeVisible();
});

test("contact form validates required fields without submitting personal data", async ({ page }) => {
  await page.goto("/");
  const submit = page.getByRole("button", { name: "Send message" });
  await submit.scrollIntoViewIfNeeded();
  await submit.click();

  await expect(page.getByText("Tell us your name.")).toBeVisible();
  await expect(page.getByText("Enter an email we can reply to.")).toBeVisible();
  await expect(page.getByText(/A sentence or two is enough/)).toBeVisible();
});
