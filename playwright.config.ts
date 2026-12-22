import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;

/**
 * CI sets BASE_URL to the site Vercel has just built, so nothing is built twice.
 * Without it the tests run against your own build: `pnpm build` first.
 */
const deployed = process.env.BASE_URL;
const isCI = !!process.env.CI;

export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 1 : 0,
  timeout: 60_000,
  reporter: isCI ? [["list"], ["github"], ["html", { open: "never" }]] : "list",
  use: {
    baseURL: deployed ?? `http://localhost:${PORT}`,
    screenshot: "only-on-failure",
    trace: "off",
  },
  // .github/workflows/browsers.yml runs one job for each of these.
  projects: [
    // Phones. iPhone SE is 320px wide, the narrowest screen WCAG asks a page to fit.
    { name: "iphone", use: { ...devices["iPhone 16"] } },
    { name: "iphone-small", use: { ...devices["iPhone SE"] } },
    { name: "android-phone", use: { ...devices["Galaxy S24"] } },
    // Tablets
    { name: "ipad", use: { ...devices["iPad (gen 7)"] } },
    { name: "ipad-sideways", use: { ...devices["iPad (gen 7) landscape"] } },
    { name: "android-tablet", use: { ...devices["Galaxy Tab S9"] } },
    // Computers. CI uses the real Chrome and Edge that people have.
    {
      name: "chrome",
      use: {
        ...devices["Desktop Chrome"],
        channel: isCI ? "chrome" : undefined,
      },
    },
    {
      name: "edge",
      use: {
        ...devices["Desktop Edge"],
        channel: isCI ? "msedge" : undefined,
      },
    },
    { name: "firefox", use: { ...devices["Desktop Firefox"] } },
    { name: "safari", use: { ...devices["Desktop Safari"] } },
  ],
  webServer: deployed
    ? undefined
    : {
        command: `pnpm exec next start -p ${PORT}`,
        url: `http://localhost:${PORT}`,
        reuseExistingServer: !isCI,
      },
});
