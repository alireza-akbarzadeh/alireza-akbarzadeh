import { expect, test } from "@playwright/test";

test("the Engineering Lab updates the diagram and explanation for both demos", async ({ page, isMobile }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/", { waitUntil: "domcontentloaded" });

  if (isMobile) {
    await page.getByRole("button", { name: /open menu/i }).click();
  }
  await page.getByRole("link", { name: "Lab", exact: true }).click();
  await expect(page).toHaveURL(/#engineering-lab$/);

  const lab = page.locator("#engineering-lab");
  const result = lab.getByRole("status");
  const activeNodes = lab.locator("[data-active='true']");
  await expect(lab.getByRole("heading", { name: "Engineering Lab" })).toBeVisible();
  await expect(activeNodes).toHaveText(["Storefront", "Admin", "Vendor", "Shared design system"]);

  const vendorLayout = lab.getByRole("button", { name: "Vendor-only layout" });
  await vendorLayout.press("Enter");
  await expect(vendorLayout).toHaveAttribute("aria-pressed", "true");
  await expect(activeNodes).toHaveText(["Vendor", "Vendor feature"]);
  await expect(result).toContainText("lives inside the Vendor feature");

  await lab.getByRole("button", { name: "Replay a request" }).click();
  await expect(activeNodes).toHaveText(["Browser", "Homepage cache", "Origin"]);
  await expect(result).toContainText("forwards the request to the origin");

  const cacheHit = lab.getByRole("button", { name: "Cache hit" });
  await cacheHit.click();
  await expect(cacheHit).toHaveAttribute("aria-pressed", "true");
  await expect(activeNodes).toHaveText(["Browser", "Homepage cache"]);
  await expect(result).toContainText("serves a stored response");

  await lab.getByRole("link", { name: "Read the Tapsi Shop case study" }).click();
  await expect(page).toHaveURL(/\/work\/tapsi-shop$/);
  await expect(page.getByRole("heading", { name: "Giving each feature clear ownership" })).toBeVisible();
});
