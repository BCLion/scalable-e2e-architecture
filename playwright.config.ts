import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "./tests", // Where to look for .spec.ts files
  fullyParallel: true,
  reporter: "html",
  use: {
    trace: "on-first-retry",
    screenshot: "only-on-failure",
  },
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
  ],
});
