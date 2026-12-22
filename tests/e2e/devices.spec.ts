import type { Page } from "@playwright/test";
import { expect, paths, test } from "./fixtures";

/** Anything a reader can see that runs off the side of the screen. */
function cutOff(page: Page) {
  return page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    return [...document.querySelectorAll("body *")]
      .filter((element) => {
        const box = element.getBoundingClientRect();
        const hidden =
          !element.checkVisibility() ||
          box.width <= 1 || // words meant only for screen readers
          box.bottom < 0; // the skip link, until it is focused
        return !hidden && (box.left < -1 || box.right > width + 1);
      })
      .map((element) => `<${element.localName}> ${element.textContent}`);
  });
}

/** Buttons, tabs and big links that are too small for an unsteady hand. */
function tooSmall(page: Page) {
  return page
    .locator(
      "button, .button, .site-nav a, .topic-link, .call-number, .step-tick",
    )
    .evaluateAll((targets) =>
      targets
        .filter((target) => target.checkVisibility())
        .map((target) => ({ target, box: target.getBoundingClientRect() }))
        .filter(({ box }) => Math.min(box.width, box.height) < 44)
        .map(
          ({ target, box }) =>
            `${target.textContent}: ${box.width} by ${box.height}`,
        ),
    );
}

for (const path of paths) {
  test(`${path} fits the screen at every text size, both ways up`, async ({
    page,
    isMobile,
  }) => {
    await page.goto(path);
    const upright = page.viewportSize()!;
    const sideways = { width: upright.height, height: upright.width };

    for (const viewport of isMobile ? [upright, sideways] : [upright]) {
      await page.setViewportSize(viewport);
      for (const size of ["Normal", "Large", "Largest"]) {
        await page.getByRole("button", { name: size, exact: true }).click();
        const where = `${size}, ${viewport.width}px wide`;
        expect(await cutOff(page), `cut off: ${where}`).toEqual([]);
        expect(await tooSmall(page), `too small: ${where}`).toEqual([]);
      }
    }
  });
}

test("the text size buttons change the size of the words", async ({ page }) => {
  await page.goto("/money");
  const words = page.locator(".prose p").first();
  const sizes: number[] = [];
  for (const size of ["Normal", "Large", "Largest"]) {
    await page.getByRole("button", { name: size, exact: true }).click();
    sizes.push(
      await words.evaluate((p) => parseFloat(getComputedStyle(p).fontSize)),
    );
  }
  expect(sizes[0]).toBeGreaterThanOrEqual(18);
  expect(sizes[1]).toBeGreaterThan(sizes[0]);
  expect(sizes[2]).toBeGreaterThan(sizes[1]);
});

test("the site's own font loads", async ({ page }) => {
  await page.goto("/");
  const loaded = await page.evaluate(async () => {
    await document.fonts.ready;
    return [...document.fonts]
      .filter((font) => font.status === "loaded")
      .map((font) => `${font.family.replaceAll('"', "")} ${font.weight}`);
  });
  expect(loaded).toEqual(
    expect.arrayContaining(["Noto Sans 400", "Noto Sans 700"]),
  );
});

test("a finger can get around the site", async ({ page, hasTouch }) => {
  test.skip(!hasTouch, "touch screens only");
  await page.goto("/");
  await page.getByRole("button", { name: "Largest" }).tap();
  await page.getByRole("link", { name: /^Local groups/ }).tap();
  await expect(page.locator("h1")).toHaveText("Local groups");
  await page.goBack();
  await expect(page).toHaveURL("/");
  await expect(page.locator("html")).toHaveAttribute(
    "data-text-size",
    "largest",
  );
});

test("a keyboard can skip to the main content", async ({
  page,
  isMobile,
  browserName,
}) => {
  test.skip(isMobile, "computers only");
  await page.goto("/money");
  // On a Mac, Safari moves between links with Option and Tab.
  const mac = browserName === "webkit" && process.platform === "darwin";
  await page.keyboard.press(mac ? "Alt+Tab" : "Tab");
  const skip = page.getByRole("link", { name: "Skip to the main content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();
});

test("every phone number can be rung", async ({ page }) => {
  await page.goto("/phone-numbers");
  const links = page.locator('main a[href^="tel:"]');
  expect(await links.count()).toBeGreaterThan(0);
  for (const link of await links.all()) {
    const shown = (await link.innerText()).match(/[\d ]{3,}$/m)?.[0];
    const rings = (await link.getAttribute("href"))!.replace("tel:", "");
    expect(rings.replace("+44", "0")).toBe(shown?.replaceAll(" ", ""));
  }
});

test("the site works when the browser will not save anything", async ({
  page,
}) => {
  await page.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw new DOMException("Blocked", "SecurityError");
      },
    });
  });
  await page.goto("/first-steps");
  await page.getByRole("button", { name: "Largest" }).click();
  await expect(page.locator("html")).toHaveAttribute(
    "data-text-size",
    "largest",
  );
  await page.getByLabel("Done: Make or update a will").check();
  await expect(page.getByLabel("Done: Make or update a will")).toBeChecked();
});

test.describe("with scripts turned off", () => {
  test.use({ javaScriptEnabled: false });

  test("the pages can still be read and followed", async ({ page }) => {
    await page.goto("/");
    // Buttons that need a script are hidden, so nothing on show is broken.
    await expect(page.locator("button:visible")).toHaveCount(0);
    await page.getByRole("link", { name: /^Money and benefits/ }).click();
    await expect(page.locator("h1")).toHaveText("Money and benefits");
  });
});
