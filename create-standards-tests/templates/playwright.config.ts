// Starter Playwright config for create-standards-tests.
// Copy into a11y-audit/playwright.config.ts and adjust baseURL or auth usage.
import { defineConfig, devices } from "@playwright/test";
import "dotenv/config";

const baseURL = process.env.A11Y_BASE_URL || "http://localhost:3000";
const useAuth = Boolean(process.env.A11Y_USER && process.env.A11Y_PASS);
const storageState = useAuth ? ".auth/user.json" : undefined;

export default defineConfig({
  testDir: "./tests",
  fullyParallel: false,
  retries: 0,
  reporter: [["list"]],
  use: {
    baseURL,
    trace: "off",
    screenshot: "off",
    video: "off",
  },
  projects: [
    ...(useAuth
      ? [
          {
            name: "setup",
            testMatch: /auth\.setup\.ts/,
          },
        ]
      : []),
    {
      name: "desktop-light",
      dependencies: useAuth ? ["setup"] : [],
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 800 },
        colorScheme: "light",
        forcedColors: "none",
        reducedMotion: "no-preference",
        storageState,
      },
    },
    {
      name: "mobile-reflow",
      dependencies: useAuth ? ["setup"] : [],
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 320, height: 568 },
        colorScheme: "light",
        storageState,
      },
    },
    {
      name: "dark-mode",
      dependencies: useAuth ? ["setup"] : [],
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 800 },
        colorScheme: "dark",
        storageState,
      },
    },
    {
      name: "forced-colors",
      dependencies: useAuth ? ["setup"] : [],
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 800 },
        forcedColors: "active",
        storageState,
      },
    },
    {
      name: "reduced-motion",
      dependencies: useAuth ? ["setup"] : [],
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 800 },
        reducedMotion: "reduce",
        storageState,
      },
    },
  ],
});
