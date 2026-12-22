import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "./e2e",
  use: {
    launchOptions: { executablePath: process.env.CHROMIUM_PATH },
    baseURL: process.env.TEST_BASE_URL || "http://localhost:3219",
    reducedMotion: "reduce",
  },
  workers: 1,
  timeout: 40000,
  expect: { timeout: 8000 },
});
