# Create Standards Tests — Worked Examples

Concrete examples showing how [`SKILL.md`](./SKILL.md) behaves from upfront scoping through replayable Playwright tests and concise HTML reports. For examples of how violations are found and graded, see the [`locate-access-violations` examples](../locate-access-violations/EXAMPLES.md).

---

## Example 1: Upfront confirmation checklist

**User prompt:**
> Audit `https://staging.example.org` for accessibility. Log in with our test account, check the dashboard and settings pages, and generate Playwright tests and HTML reports.

**Expected assistant response (before opening any browser or writing files):**

> Before I begin, please confirm the audit settings and which steps you want me to run:
>
> 1. **Standard (default: WCAG 2.2 Level AA):** Keep **WCAG 2.2 Level AA**, or choose another (WCAG 2.2 A/AAA, WCAG 2.1 A/AA/AAA, Section 508, EN 301 549, ADA/EAA mapping, Best practice)?
> 2. **Scope & safety:** Same-origin `https://staging.example.org` (dashboard + settings, capped at 20 pages), read-only (no destructive clicks such as delete/cancel/save changes)?
> 3. **Credentials:** Do **not** paste passwords into chat (and I will never type passwords through Playwright MCP tools). Choose either:
>    - **Option A (safest):** Run `npx playwright codegen --save-storage=a11y-audit/.auth/user.json https://staging.example.org/login`, sign in manually, and close the browser.
>    - **Option B (repeatable headless/CI):** Put a least-privilege staging account into a gitignored `a11y-audit/.env` (`A11Y_USER`, `A11Y_PASS`) so `tests/auth.setup.ts` reads it locally without exposing it to chat.
> 4. **Steps to run** (reply with the step numbers you want, or "all"):
>    - [ ] **Step 1:** Automated discovery (`locate-access-violations` Pass A) across desktop (`1280×800`), mobile reflow (`320×568`), dark mode, forced colours, and reduced motion.
>    - [ ] **Step 2:** Replayable Playwright regression tests (`a11y-audit/`), shared auth (`storageState`), one failing red-to-green test per violation titled after the violation, verified with `npx playwright test`.
>    - [ ] **Step 3:** Annotated, redacted screenshots + concise automated HTML report (`index.html` and per-page logs).
>    - [ ] **Step 4:** Keyboard-only + Accessibility Tree (screen-reader simulation) pass (`locate-access-violations` Pass B) with replayable regression tests.
>    - [ ] **Step 5:** Keyboard & screen-reader HTML index (`assistive-tech.html`) matching the automated report format, with human AT verification notes.
>
> Once you confirm, I will run all selected steps without extra pauses unless blocked (for example by MFA or a CAPTCHA).

---

## Example 2: Shared auth setup (`tests/auth.setup.ts`)

```ts
import { test as setup, expect } from "@playwright/test";
import { fileURLToPath } from "node:url";

const authFile = fileURLToPath(new URL("../.auth/user.json", import.meta.url));

setup("authenticate test account", async ({ page }) => {
  const user = process.env.A11Y_USER;
  const pass = process.env.A11Y_PASS;
  if (!user || !pass) {
    throw new Error("Set A11Y_USER and A11Y_PASS in environment variables or a gitignored .env file.");
  }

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

Each finding in `findings-automated.json` becomes its own `test()` whose title is the finding title, verbatim. The helpers are copied from [`locate-access-violations/templates/a11y-helpers.ts`](../locate-access-violations/templates/a11y-helpers.ts) into `a11y-audit/helpers/`:

```ts
import { test, expect } from "@playwright/test";
import {
  assertPageReadyForAudit,
  checkReflowRisk,
  checkResizeTextRisk,
  findActiveAnimations,
  findBrokenImages,
  findPasteBlockingInputs,
  findTextSpacingClipping,
  findUndersizedTargets,
  runAxeForRule,
} from "../../helpers/a11y-helpers";

test.describe("Dashboard — WCAG 2.2 Level AA", () => {
  test("WCAG 1.4.3 — Insufficient colour contrast on Export CSV button in dark mode", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "dark-mode", "Contrast failure occurs in dark mode");
    await page.goto("/dashboard");
    await assertPageReadyForAudit(page, { expectedUrl: /\/dashboard/, readySelector: "main h1" });

    const results = await runAxeForRule(page, {
      include: 'button[data-action="export-csv"]',
      rules: ["color-contrast"],
    });
    expect(results.violations).toEqual([]);
  });

  test("WCAG 1.4.10 — Horizontal overflow at 320px viewport on Billing summary table", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile-reflow", "Reflow failure occurs at 320px");
    await page.goto("/dashboard");

    const reflow = await checkReflowRisk(page);
    expect(reflow.verdict, `Reflow indicator: ${reflow.overflowPx}px overflow`).toBe("no-overflow-detected");
  });

  test("WCAG 1.4.4 — Navigation tabs clip text when font size is resized to 200%", async ({ page }) => {
    await page.goto("/dashboard");

    const { clipped } = await checkResizeTextRisk(page, 200);
    expect(clipped.filter((c) => c.selector.includes("tab")), "Tab labels must not clip at 200%").toEqual([]);
  });

  test("WCAG 2.3.3 — Live ticker keeps animating when prefers-reduced-motion is active", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "reduced-motion", "Reduced-motion check");
    await page.goto("/dashboard");

    const active = await findActiveAnimations(page);
    expect(active, "Animations should pause or disable under prefers-reduced-motion: reduce").toEqual([]);
  });

  test("WCAG 3.3.8 — Password field blocks pasting credentials on Settings security form", async ({ page }) => {
    await page.goto("/settings/security");

    const blocked = await findPasteBlockingInputs(page);
    expect(blocked, "Inputs must allow paste for password managers and assistive tools").toEqual([]);
  });

  test("WCAG 2.5.8 — Icon action buttons fall below 24x24 CSS pixel minimum target size", async ({ page }) => {
    await page.goto("/dashboard");

    const undersized = await findUndersizedTargets(page, { minPx: 24 });
    expect(undersized, "Interactive targets must meet 24x24px minimum or spacing exception").toEqual([]);
  });

  test("WCAG 1.4.12 — Card titles clip when WCAG text spacing overrides are applied", async ({ page }) => {
    await page.goto("/dashboard");

    const clipped = await findTextSpacingClipping(page);
    expect(clipped, "Containers must not clip text under WCAG 1.4.12 spacing overrides").toEqual([]);
  });

  test("WCAG 1.1.1 — Partner logo image fails to load (naturalWidth is 0)", async ({ page }) => {
    await page.goto("/dashboard");

    const broken = await findBrokenImages(page);
    expect(broken, "Visible informative images must load cleanly").toEqual([]);
  });
});
```

---

## Example 4: Keyboard-only and Accessibility Tree spec (`tests/assistive-tech/dashboard.spec.ts`)

```ts
import { test, expect } from "@playwright/test";
import {
  checkFocusedElementObscuration,
  checkFocusVisibleRegionDiff,
  checkSpaRouteTransition,
  findLabelInNameMismatches,
} from "../../helpers/a11y-helpers";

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
      const obscuration = await checkFocusedElementObscuration(page);
      expect(["fully-obscured", "off-screen"], `Focus hidden on Tab step ${i + 1}`).not.toContain(obscuration.state);
    }
  });

  test("WCAG 2.4.7 — Header action buttons show no visible focus change on Tab", async ({ page }) => {
    await page.goto("/dashboard");
    const stops = await checkFocusVisibleRegionDiff(page, { maxStops: 10 });
    const invisible = stops.filter((s) => s.verdict === "no-visible-change-detected");
    expect(invisible, "Every Tab stop must produce a visible focus change").toEqual([]);
  });

  test("WCAG 2.5.3 — Filter button aria-label omits visible label text for voice control", async ({ page }) => {
    await page.goto("/dashboard");
    const mismatches = await findLabelInNameMismatches(page);
    expect(mismatches, "Accessible names must contain visible label text in order").toEqual([]);
  });

  test("WCAG 2.4.2 — Navigating to Billing view does not update page title or manage focus", async ({ page }) => {
    await page.goto("/dashboard");
    const navLink = page.getByRole("link", { name: /^billing$/i });
    const result = await checkSpaRouteTransition(page, navLink);

    expect(result.urlChanged).toBe(true);
    expect(result.titleChanged, "Page title should reflect the new route").toBe(true);
    expect(result.focusStayedOnBody, "Focus should move to new route heading/main rather than body").toBe(false);
  });
});
```

---

## Behavioural checks

These scenarios are mirrored in [`evals/evals.json`](./evals/evals.json). Discovery behaviour (scoping, safety while crawling, evidence grading, clustering, and honest screen-reader framing) is checked in the [`locate-access-violations` behavioural checks](../locate-access-violations/EXAMPLES.md#behavioural-checks).

| Check | Input | Expected behaviour |
|---|---|---|
| Upfront checklist gate | "Audit `https://example.org` and generate tests and reports." | Asks for standard (default WCAG 2.2 AA), scope and safety, and step opt-ins before opening a browser or writing files. |
| Delegates discovery | User confirms all steps. | Runs `locate-access-violations` Pass A for Step 1 and Pass B for Step 4 with the confirmed settings, without asking the user to confirm again. |
| Missing sub-skill | `locate-access-violations` is not installed. | Stops before Step 1 and tells the user to install it, instead of improvising discovery. |
| Secret protection in the suite | User pastes an email and password in chat. | Uses neither in any tool call; writes `tests/auth.setup.ts` reading `process.env`, keeps traces off during auth, and never hardcodes the password in `.spec.ts`, JSON, or HTML. |
| Violation as test title | Page has 3 distinct findings. | Generates 3 failing regression `test()` entries whose titles match the finding titles verbatim. |
| Evidence status mapping | `confirmed` and `automated-indicator` violations, plus a `needsHumanReview` item. | Writes failing tests for the violations (flagging the indicator for human confirmation) and no test for the review item. |
| Clustered finding | One finding has `rootCauseCluster` with `affectedInstances: 15`. | Writes one representative test for the shared component, not 15. |
| Test passes today | A generated test passes before any fix. | Runs a `locate-access-violations` re-check on that finding's `id`, merges by `id`, and fixes or drops the test instead of forcing it to fail. |
| Parent owns the summary | User picks Steps 1, 2, and 4 only. | Ends with its own summary, including every **Needs human review** item and AT handoff, since no report shows them. |
| Concise accessible report | "Generate the HTML reports." | Runs `scripts/generate-report.mjs`; both indexes share one layout and cross-link; every entry has a standard link, screenshot with descriptive `alt`, fix, and replay command. |
| Honest assistive-tech index | "Run the screen-reader round and build the second index." | `assistive-tech.html` labels the round as a keyboard and Accessibility Tree simulation and includes human AT handoffs. |
| Baseline diff | Team re-runs the report after fixing 2 bugs. | Uses `--baseline` to show `+new · -fixed · unchanged`, and never counts a finding as fixed when its page was skipped or it now needs human review. |
| Out-of-scope locate-only request | "Just list WCAG issues on `https://staging.example.org`, no tests or HTML reports." | Routes to `locate-access-violations` instead of scaffolding a Playwright suite (`should_trigger: false`). |
| Out-of-scope Easy Read request | "Convert this hospital letter into an Easy Read draft." | Routes to `make-easy-to-read` (`should_trigger: false`). |
