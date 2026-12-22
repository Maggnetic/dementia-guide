import { defineConfig, devices } from "@playwright/test";

const PORT = 3100;

/** Runs against the production build: `pnpm build` first. */
export default defineConfig({
  testDir: "./tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: "list",
  use: { baseURL: `http://localhost:${PORT}` },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    // 320px is the narrowest screen WCAG asks a page to fit.
    {
      name: "phone",
      use: { ...devices["Pixel 7"], viewport: { width: 320, height: 700 } },
    },
  ],
  webServer: {
    command: `pnpm exec next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
  },
});
