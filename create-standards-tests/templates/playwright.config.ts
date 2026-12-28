// Starter Playwright config for create-standards-tests.
// Copy into a11y-audit/playwright.config.ts and adjust baseURL or auth usage.
// Needs "type": "module" in package.json, as in templates/package.json.
import { defineConfig, devices } from "@playwright/test";
import { config as loadEnv } from "dotenv";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";

// Resolve from this file, so the suite also works from the project root (`-c a11y-audit`).
const here = (path: string) => fileURLToPath(new URL(path, import.meta.url));
loadEnv({ path: here(".env"), quiet: true });

const baseURL = process.env.A11Y_BASE_URL || "http://localhost:3000";
const authFile = here(".auth/user.json");
// Option B: headless/CI auth via gitignored .env (`A11Y_USER`, `A11Y_PASS`).
const useSetup = Boolean(process.env.A11Y_USER && process.env.A11Y_PASS);
// Option A: zero-secret interactive login (`npx playwright codegen --save-storage=...`).
const hasSavedAuth = existsSync(authFile);
const storageState = useSetup || hasSavedAuth ? authFile : undefined;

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
    ...(useSetup
      ? [
          {
            name: "setup",
            testMatch: /auth\.setup\.ts/,
          },
        ]
      : []),
    {
      name: "desktop-light",
      dependencies: useSetup ? ["setup"] : [],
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
      dependencies: useSetup ? ["setup"] : [],
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 320, height: 568 },
        colorScheme: "light",
        storageState,
      },
    },
    {
      name: "dark-mode",
      dependencies: useSetup ? ["setup"] : [],
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 800 },
        colorScheme: "dark",
        storageState,
      },
    },
    {
      name: "forced-colors",
      dependencies: useSetup ? ["setup"] : [],
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 800 },
        forcedColors: "active",
        storageState,
      },
    },
    {
      name: "reduced-motion",
      dependencies: useSetup ? ["setup"] : [],
      use: {
        ...devices["Desktop Chrome"],
        viewport: { width: 1280, height: 800 },
        reducedMotion: "reduce",
        storageState,
      },
    },
  ],
});
