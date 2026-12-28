// Browser tests for the shipped templates and scripts.
// Run with: npm ci && npx playwright install chromium && npm test
import { defineConfig } from "@playwright/test";
import { copyFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The helpers are designed to be copied next to an installed @axe-core/playwright,
// so test them the same way. Workers reload this file; only the main process copies.
if (process.env.TEST_WORKER_INDEX === undefined) {
  const here = dirname(fileURLToPath(import.meta.url));
  const repo = join(here, "..", "..");
  const generated = join(here, ".generated");
  mkdirSync(generated, { recursive: true });
  copyFileSync(
    join(repo, "locate-access-violations/templates/a11y-helpers.ts"),
    join(generated, "a11y-helpers.ts"),
  );
  copyFileSync(
    join(repo, "create-standards-tests/templates/playwright.config.ts"),
    join(generated, "starter.config.ts"),
  );
}

export default defineConfig({
  testDir: "./specs",
  reporter: [["list"]],
  forbidOnly: Boolean(process.env.CI),
  use: { browserName: "chromium", viewport: { width: 1280, height: 800 } },
});
