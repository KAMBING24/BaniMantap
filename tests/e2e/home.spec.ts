import { test, expect } from "@playwright/test";
test("hero has no watermark and has CTA", async ({ page }) => {
  await page.goto("/");
  // watermark in HeroLando is text-[18vw] — should be gone after fix
  await expect(page.locator(".text-\\[18vw\\]")).toHaveCount(0);
  await expect(page.getByText("H. Soni Daniswara")).toBeVisible();
  await expect(page.getByRole("link", { name: "Cek PIP" }).first()).toBeVisible();
  await expect(page.getByRole("img", { name: "H. Soni Daniswara" })).toBeVisible();
});
