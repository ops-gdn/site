import { defineConfig, devices } from "@playwright/test";

const PORT = 8089;

export default defineConfig({
  testDir: "tests/smoke",
  outputDir: "test-results",
  reporter: [["list"], ["html", { open: "never" }]],
  use: { baseURL: `http://localhost:${PORT}`, screenshot: "on", trace: "retain-on-failure" },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1400, height: 950 } } },
    { name: "phone", use: { ...devices["Pixel 7"] } },
  ],
  // Serves the built _site exactly as Pages would: static files, no dev server rewrites.
  webServer: {
    command: `npx http-server _site -p ${PORT} -s -c-1`,
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: !process.env.CI,
  },
});
