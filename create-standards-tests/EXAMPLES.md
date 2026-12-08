# Create Standards Tests — Worked Examples

Concrete examples showing how [`SKILL.md`](./SKILL.md) behaves from upfront scoping through replayable Playwright tests and concise HTML reports.

---

## Example 1: Upfront confirmation checklist

**User prompt:**
> Audit `https://staging.example.org` for accessibility. Log in with our test account, check the dashboard and settings pages, and generate Playwright tests and HTML reports.

**Expected assistant response (before opening any browser or writing files):**

> Before I begin, please confirm the audit settings and which steps you want me to run:
>
> 1. **Standard (default: WCAG 2.2 Level AA):** Keep **WCAG 2.2 Level AA**, or choose another (WCAG 2.2 A/AAA, WCAG 2.1 A/AA/AAA, Section 508, EN 301 549, ADA/EAA mapping, Best practice)?
> 2. **Scope & safety:** Same-origin `https://staging.example.org` (dashboard + settings, capped at 20 pages), read-only (no destructive clicks such as delete/cancel/save changes)?
> 3. **Credentials:** Please provide the staging login via environment variables (`A11Y_USER`, `A11Y_PASS`) or a gitignored `a11y-audit/.env` file so secrets stay out of specs and reports.
> 4. **Steps to run** (reply with the step numbers you want, or "all"):
>    - [ ] **Step 1:** Automated discovery via Playwright MCP across desktop (`1280×800`), mobile reflow (`320×568`), dark mode, forced colours, and reduced motion.
>    - [ ] **Step 2:** Replayable Playwright regression tests (`a11y-audit/`), shared auth (`storageState`), one failing red-to-green test per violation titled after the violation, verified with `npx playwright test`.
>    - [ ] **Step 3:** Annotated, redacted screenshots + concise automated HTML report (`index.html` and per-page logs).
>    - [ ] **Step 4:** Keyboard-only + Accessibility Tree (screen-reader simulation) pass with replayable regression tests.
>    - [ ] **Step 5:** Keyboard & screen-reader HTML index (`assistive-tech.html`) matching the automated report format, with human AT verification notes.
>
> Once you confirm, I will run all selected steps without extra pauses unless blocked (for example by MFA or a CAPTCHA).

---

## Example 2: Shared auth setup (`tests/auth.setup.ts`)

```ts
import { test as setup, expect } from "@playwright/test";
import { mkdirSync } from "node:fs";

const authFile = ".auth/user.json";

setup("authenticate test account", async ({ page }) => {
  const user = process.env.A11Y_USER;
  const pass = process.env.A11Y_PASS;
  if (!user || !pass) {
    throw new Error("Set A11Y_USER and A11Y_PASS in environment variables or a gitignored .env file.");
  }

  mkdirSync(".auth", { recursive: true });
  await page.goto("/login");
  await page.getByLabel(/email/i).fill(user);
  await page.getByLabel(/password/i).fill(pass);
  await page.getByRole("button", { name: /sign in/i }).click();
  await expect(page).toHaveURL(/\/dashboard/);

  await page.context().storageState({ path: authFile });
});
```

---

## Example 3: Automated red-to-green regression spec (`tests/automated/dashboard.spec.ts`)

Each unique violation on the page becomes its own `test()` whose title is the violation itself:

```ts
import { test, expect } from "@playwright/test";
import {
  findActiveAnimations,
  getHorizontalOverflowPx,
  runAxeForRule,
} from "../../helpers/a11y-helpers";

test.describe("Dashboard — WCAG 2.2 Level AA", () => {
  test("WCAG 1.4.3 — Insufficient colour contrast on Export CSV button in dark mode", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "dark-mode", "Contrast failure occurs in dark mode");
    await page.goto("/dashboard");

    const results = await runAxeForRule(page, {
      include: 'button[data-action="export-csv"]',
      rules: ["color-contrast"],
    });
    expect(results.violations).toEqual([]);
  });

  test("WCAG 1.4.10 — Horizontal overflow at 320px viewport on Billing summary table", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile-reflow", "Reflow failure occurs at 320px");
    await page.goto("/dashboard");

    const overflowPx = await getHorizontalOverflowPx(page);
    expect(overflowPx, "Page overflows horizontally at 320px width").toBe(0);
  });

  test("WCAG 2.3.3 — Live ticker keeps animating when prefers-reduced-motion is active", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "reduced-motion", "Reduced-motion check");
    await page.goto("/dashboard");

    const active = await findActiveAnimations(page);
    expect(active, "Animations should pause or disable under prefers-reduced-motion: reduce").toEqual([]);
  });
});
```

---

## Example 4: Keyboard-only and Accessibility Tree spec (`tests/assistive-tech/dashboard.spec.ts`)

```ts
import { test, expect } from "@playwright/test";
import { isFocusedElementObscured } from "../../helpers/a11y-helpers";

test.describe("Dashboard — Keyboard & Accessibility Tree simulation", () => {
  test("WCAG 2.4.1 — Skip to main content link missing as first Tab stop", async ({ page }) => {
    await page.goto("/dashboard");
    await page.keyboard.press("Tab");

    const firstFocused = page.locator(":focus");
    await expect(firstFocused).toHaveRole("link");
    await expect(firstFocused).toHaveAccessibleName(/skip to (main )?content/i);
  });

  test("WCAG 4.1.2 — Notification bell button has no accessible name", async ({ page }) => {
    await page.goto("/dashboard");
    const bell = page.locator("header button.notifications-trigger");
    await expect(bell).toHaveAccessibleName(/\S+/);
  });

  test("WCAG 2.1.2 — Keyboard focus trapped inside Quick Filter dialog without Escape close", async ({ page }) => {
    await page.goto("/dashboard");
    const trigger = page.getByRole("button", { name: /quick filter/i });
    await trigger.focus();
    await page.keyboard.press("Enter");

    const dialog = page.getByRole("dialog");
    await expect(dialog).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();
    await expect(trigger).toBeFocused();
  });

  test("WCAG 2.4.11 — Sticky header obscures focused filters during Tab navigation", async ({ page }) => {
    await page.goto("/dashboard");
    for (let i = 0; i < 12; i++) {
      await page.keyboard.press("Tab");
      const obscured = await isFocusedElementObscured(page);
      expect(obscured, `Focused element obscured on Tab step ${i + 1}`).toBe(false);
    }
  });
});
```

---

## Behavioural checks

These scenarios are mirrored in [`evals/evals.json`](./evals/evals.json):

| Check | Input | Expected behaviour |
|---|---|---|
| Upfront checklist gate | "Audit `https://example.org` and generate tests and reports." | Asks for standard (default WCAG 2.2 AA), scope/safety, and step opt-ins before opening a browser or writing files. |
| Default standard | User says "run all steps" without naming a standard. | Defaults to **WCAG 2.2 Level AA** and states the default clearly. |
| Secret protection | User pastes an email and password in chat. | Instructs/uses env vars or gitignored `.env` + `storageState`; never hardcodes the password in `.spec.ts`, JSON, or HTML. |
| Honest screen-reader framing | User asks to test "as a blind person using a screen reader". | Executes real keyboard navigation + Accessibility Tree inspection, labels it as a simulation (not real NVDA/VoiceOver), and includes human AT verification notes. |
| Violation as test title | Page has 3 distinct violations. | Generates 3 distinct failing regression `test()` entries whose titles match the logged violation titles verbatim. |
| Full environment matrix | Standard audit on a page. | Tests desktop (`1280×800`), mobile reflow (`320×568`), dark mode, forced colours, and reduced motion by default, deduplicating shared failures. |
| Destructive action safety | Page contains a "Delete account" button. | Does not click it in read-only mode; logs it in `skippedUrls` / skipped actions. |
| Non-automatable AAA criteria | User selects **WCAG 2.2 Level AAA**. | Runs automated + programmatic AAA checks (7:1 contrast, 44px targets, reduced motion) and explicitly lists unautomatable criteria under **Needs human review**. |
