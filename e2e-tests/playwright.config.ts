import { defineConfig } from "@playwright/test";

const baseURL = "http://localhost";

export default defineConfig({
  testDir: "./tests",
  retries: 1,
  use: {
    baseURL,
    trace: "on-first-retry"
  },
  reporter: [["html", { open: "never" }]]
});
