import { defineConfig } from "@playwright/test";
export default defineConfig({
  workers: 1,
  testDir: "tests",
  testMatch: "**/*.spec.mjs",
  use: {
    baseURL: "http://127.0.0.1:5179",
    channel: process.env.CHROME_CHANNEL || undefined,
  },
  webServer: {
    command:
      "node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5179 --strictPort",
    url: "http://127.0.0.1:5179",
    reuseExistingServer: true,
  },
});
