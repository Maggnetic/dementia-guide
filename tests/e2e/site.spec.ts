import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { contentSlugs } from "../../lib/content";
import { areas } from "../../lib/groups";

const paths = [
  "/",
  "/groups",
  "/phone-numbers",
  ...contentSlugs.map((slug) => `/${slug}`),
  ...areas.map((area) => `/groups/${area.slug}`),
];

for (const path of paths) {
  test(`${path} is accessible, including at the largest text size`, async ({
    page,
  }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);

    for (const size of ["Normal", "Largest"]) {
      await page.getByRole("button", { name: size, exact: true }).click();

      const { violations } = await new AxeBuilder({ page })
        .withTags([
          "wcag2a",
          "wcag2aa",
          "wcag2aaa",
          "wcag21a",
          "wcag21aa",
          "wcag22aa",
          "best-practice",
        ])
        .analyze();
      expect(
        violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target)}`),
      ).toEqual([]);

      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );
      expect(overflow, "page scrolls sideways").toBeLessThanOrEqual(0);
    }
  });
}

test("every link inside the site leads somewhere", async ({ page }) => {
  test.slow();
  const found = new Set<string>();
  for (const path of paths) {
    await page.goto(path);
    const hrefs = await page
      .locator('a[href^="/"], a[href^="#"]')
      .evaluateAll((links) => links.map((l) => (l as HTMLAnchorElement).href));
    hrefs.forEach((href) => found.add(href));
  }
  for (const href of found) {
    const response = await page.goto(href);
    expect(response === null || response.ok(), href).toBe(true);
    const hash = new URL(href).hash;
    if (hash) await expect(page.locator(hash), href).toHaveCount(1);
  }
});

test("text size is remembered on the next page", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Largest" }).click();
  await page.getByRole("link", { name: /^Money and benefits/ }).click();
  await expect(page.locator("h1")).toHaveText("Money and benefits");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute(
    "data-text-size",
    "largest",
  );
  await expect(page.getByRole("button", { name: "Largest" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("ticks on the first steps are remembered", async ({ page }) => {
  await page.goto("/first-steps");
  await page.getByLabel("Done: Make or update a will").check();
  await page.reload();
  await expect(page.getByLabel("Done: Make or update a will")).toBeChecked();
});
