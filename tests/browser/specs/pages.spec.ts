// Runs axe-core and a 320px reflow check on every HTML page this repository ships or generates.
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const repo = join(dirname(fileURLToPath(import.meta.url)), "..", "..", "..");
const TAGS = ["wcag2a", "wcag2aa", "wcag2aaa", "wcag21a", "wcag21aa", "wcag22aa", "best-practice"];

const finding = (id: string, severity: string) => ({
  id,
  title: `WCAG 1.4.3 — Low contrast on ${id}`,
  severity,
  evidenceStatus: "confirmed",
  decisionState: "auto-fixable",
  rootCauseCluster: "Shared button token",
  affectedInstances: 3,
  criterion: "WCAG 1.4.3 Contrast (Minimum) (AA)",
  criterionUrl: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
  environments: ["dark-mode"],
  selector: `button#${id}`,
  description: "People with low vision cannot read the label.",
  fix: ["Use a darker background."],
  codeFix: "button { background: #0d47a1; }",
  testFile: "tests/automated/home.spec.ts",
  replayCommand: 'npx playwright test tests/automated/home.spec.ts -g "Low contrast"',
});

function buildReport(outDir: string): string {
  mkdirSync(outDir, { recursive: true });
  const write = (name: string, data: unknown) => {
    const file = join(outDir, name);
    writeFileSync(file, JSON.stringify(data));
    return file;
  };
  const page = (violations: unknown[]) => ({ slug: "home", title: "Home", url: "https://example.org/", violations });
  const extras = {
    needsHumanReview: [{ criterion: "WCAG 1.1.1", note: "Check alt text." }],
    humanAtHandoffs: [{ ability: "Non-visual", assistiveTech: "NVDA", flow: "Search", check: "Announcements" }],
    criterionLedger: { failed: ["1.4.3"], undeterminedGroups: [{ reason: "Needs people", criteria: ["1.1.1"] }] },
  };
  const out = join(outDir, "report");
  execFileSync(process.execPath, [
    join(repo, "create-standards-tests/scripts/generate-report.mjs"),
    "--automated",
    write("now.json", { meta: { siteName: "Example" }, pages: [page([finding("pay", "critical"), finding("go", "minor")])], ...extras }),
    "--baseline",
    write("prev.json", {
      meta: { auditDate: "2026-12-01" },
      pages: [page([finding("old", "serious")]), { slug: "gone", title: "Gone", violations: [finding("lost", "serious")] }],
    }),
    "--assistive-tech",
    write("at.json", { meta: { siteName: "Example" }, pages: [page([finding("menu", "serious")])], ...extras }),
    "--out",
    out,
  ]);
  return out;
}

const targets: Record<string, (outDir: string) => string> = {
  "Easy Read document template": () => join(repo, "make-easy-to-read/templates/easy-read.html"),
  "Easy Read form template": () => join(repo, "make-easy-to-read/templates/easy-read-form.html"),
  "report index": (out) => join(buildReport(out), "index.html"),
  "report assistive-technology index": (out) => join(buildReport(out), "assistive-tech.html"),
  "report page": (out) => join(buildReport(out), "pages/home.html"),
};

for (const [name, resolveFile] of Object.entries(targets)) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`${name} passes axe and reflows (${colorScheme})`, async ({ page }, testInfo) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(pathToFileURL(resolveFile(testInfo.outputPath("work"))).href);

      const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
      expect(violations.map((v) => `${v.id}: ${v.nodes[0].html}`)).toEqual([]);

      await page.setViewportSize({ width: 320, height: 568 });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
    });
  }
}

for (const name of ["easy-read.html", "easy-read-form.html"]) {
  test(name + " gives text-only rows the full width", async ({ page }) => {
    await page.setViewportSize({ width: 1280, height: 800 });
    await page.goto(pathToFileURL(join(repo, "make-easy-to-read/templates", name)).href);
    const [row, words] = await page.locator(".er-row--text").first().evaluate((el) => [
      el.clientWidth,
      el.querySelector<HTMLElement>(".er-words")!.offsetWidth,
    ]);
    expect(words).toBeGreaterThanOrEqual(row - 1);
  });
}
