// Zero-dependency repository invariant, eval, link, and script smoke tests.
// Run with: node --test tests/repo-invariants.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const REPO_ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const IGNORE_DIRS = new Set([".git", "node_modules", "dist"]);

function walkFiles(dir, predicate, results = []) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (IGNORE_DIRS.has(entry.name)) continue;
      walkFiles(join(dir, entry.name), predicate, results);
    } else if (predicate(entry.name)) {
      results.push(join(dir, entry.name));
    }
  }
  return results;
}

function discoverSkillDirs() {
  const dirs = [];
  for (const entry of readdirSync(REPO_ROOT, { withFileTypes: true })) {
    if (!entry.isDirectory() || IGNORE_DIRS.has(entry.name) || entry.name.startsWith(".")) continue;
    const full = join(REPO_ROOT, entry.name);
    const hasLower = existsSync(join(full, "SKILL.md"));
    const hasUpper = existsSync(join(full, "SKILL.MD"));
    if (hasLower || hasUpper) {
      dirs.push({ name: entry.name, dir: full, skillFile: hasLower ? "SKILL.md" : "SKILL.MD" });
    }
  }
  return dirs;
}

function stripFencedCode(markdown) {
  const lines = markdown.split(/\r?\n/);
  const out = [];
  let fence = null;
  for (const line of lines) {
    const match = line.match(/^\s*(`{3,}|~{3,})/);
    if (match) {
      const marker = match[1][0];
      if (!fence) fence = marker;
      else if (fence === marker) fence = null;
      continue;
    }
    if (!fence) out.push(line);
  }
  return out.join("\n");
}

function contrastRatio(hexA, hexB) {
  const lum = (hex) => {
    const [r, g, b] = [1, 3, 5]
      .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const [l1, l2] = [lum(hexA), lum(hexB)].sort((a, b) => b - a);
  return Number(((l1 + 0.05) / (l2 + 0.05)).toFixed(2));
}

// ------------------------------------------------------------ skill structure

test("every skill folder has valid YAML frontmatter and expected casing", () => {
  const skills = discoverSkillDirs();
  assert.ok(skills.length >= 5, `Expected at least 5 skills, found ${skills.length}`);

  for (const skill of skills) {
    assert.equal(skill.skillFile, "SKILL.md", `${skill.name} must use lowercase SKILL.md`);

    const content = readFileSync(join(skill.dir, skill.skillFile), "utf8");
    const fmMatch = content.match(/^---\r?\n([\s\S]*?)\r?\n---/);
    assert.ok(fmMatch, `${skill.name}/${skill.skillFile} is missing YAML frontmatter`);

    const fm = fmMatch[1];
    const nameMatch = fm.match(/^name:\s*(.+)$/m);
    assert.ok(nameMatch, `${skill.name}/${skill.skillFile} frontmatter missing name`);
    assert.equal(nameMatch[1].trim(), skill.name, `Frontmatter name must match folder ${skill.name}`);

    assert.match(fm, /^description:\s*\S+/m, `${skill.name}/${skill.skillFile} frontmatter missing description`);
    assert.ok(
      fm.split(/\r?\n/).every((line) => line.trim().length > 0),
      `${skill.name}/${skill.skillFile} frontmatter must not contain blank lines`,
    );
    const description = fm.match(/^description:\s*(.+)$/m)[1].trim();
    assert.ok(
      description.length <= 1024,
      `${skill.name} description is ${description.length} characters; the Agent Skills limit is 1024`,
    );
    assert.match(fm, /^license:\s*\S+/m, `${skill.name}/${skill.skillFile} frontmatter missing license`);
    assert.match(fm, /^metadata:/m, `${skill.name}/${skill.skillFile} frontmatter missing metadata`);
  }
});

// ------------------------------------------------------------ markdown links

test("all relative Markdown links resolve to existing files", () => {
  const mdFiles = walkFiles(REPO_ROOT, (name) => /\.(md|MD)$/.test(name));
  assert.ok(mdFiles.length > 0, "Expected Markdown files in repository");

  const broken = [];
  for (const file of mdFiles) {
    const relFile = relative(REPO_ROOT, file).replace(/\\/g, "/");
    const cleaned = stripFencedCode(readFileSync(file, "utf8"));
    for (const match of cleaned.matchAll(/\[[^\]]+\]\(([^)]+)\)/g)) {
      const rawHref = match[1].trim();
      if (/^(?:https?:\/\/|mailto:|#)/i.test(rawHref)) continue;
      const relTarget = rawHref.split("#")[0];
      if (!relTarget) continue;

      const resolved = resolve(dirname(file), relTarget);
      if (!existsSync(resolved)) {
        broken.push(`${relFile} -> ${rawHref}`);
      }
    }
  }

  assert.deepEqual(broken, [], `Broken relative Markdown links:\n${broken.join("\n")}`);
});

// GitHub's heading slugs: lowercase, punctuation removed, each space becomes a hyphen.
function headingAnchors(markdown) {
  const seen = new Map();
  const anchors = new Set();
  for (const [, heading] of stripFencedCode(markdown).matchAll(/^#{1,6}\s+(.+?)\s*$/gm)) {
    const base = heading
      .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\p{M}\s_-]/gu, "")
      .replace(/\s/g, "-");
    const count = seen.get(base) || 0;
    seen.set(base, count + 1);
    anchors.add(count ? base + "-" + count : base);
  }
  return anchors;
}

test("Markdown links to a heading point at a heading that exists", () => {
  const broken = [];
  for (const file of walkFiles(REPO_ROOT, (name) => /\.(md|MD)$/.test(name))) {
    const cleaned = stripFencedCode(readFileSync(file, "utf8"));
    for (const [, href] of cleaned.matchAll(/\[[^\]]+\]\(([^)\s]+)\)/g)) {
      if (/^(?:https?:\/\/|mailto:)/i.test(href) || !href.includes("#")) continue;
      const [path, anchor] = href.split("#");
      const target = path ? resolve(dirname(file), path) : file;
      if (!/\.md$/i.test(target) || !existsSync(target)) continue;
      if (!headingAnchors(readFileSync(target, "utf8")).has(decodeURIComponent(anchor))) {
        broken.push(relative(REPO_ROOT, file).replace(/\\/g, "/") + " -> " + href);
      }
    }
  }
  assert.deepEqual(broken, [], "Links to missing headings:\n" + broken.join("\n"));
});

test("each skill's version matches its latest changelog entry and its README", () => {
  for (const { name, dir } of discoverSkillDirs()) {
    const version = readFileSync(join(dir, "SKILL.md"), "utf8").match(/^\s+version:\s*"([^"]+)"/m)?.[1];
    assert.ok(version, name + " frontmatter is missing metadata.version");
    const latest = readFileSync(join(dir, "CHANGELOG.md"), "utf8").match(/^## \[?v?(\d[\d.]*)/m)?.[1];
    assert.equal(latest, version, name + ": latest changelog entry must match SKILL.md");
    const stated = readFileSync(join(dir, "README.md"), "utf8").match(/^Version \*\*([\d.]+)\*\*/m)?.[1];
    if (stated) assert.equal(stated, version, name + ": README.md version must match SKILL.md");
  }
});

// --------------------------------------------------------- heading hierarchy

test("primary Markdown documents have a single H1 and sequential heading levels", () => {
  const mdFiles = walkFiles(REPO_ROOT, (name) => /\.(md|MD)$/.test(name)).filter((file) => {
    const rel = relative(REPO_ROOT, file).replace(/\\/g, "/");
    // make-easy-to-read/EXAMPLES.md intentionally embeds standalone Easy Read sample documents with their own H1s.
    return rel !== "make-easy-to-read/EXAMPLES.md";
  });
  const violations = [];

  for (const file of mdFiles) {
    const relFile = relative(REPO_ROOT, file).replace(/\\/g, "/");
    const cleaned = stripFencedCode(readFileSync(file, "utf8"));
    const headings = [...cleaned.matchAll(/^(#{1,6})\s+.+$/gm)].map((m) => m[1].length);
    if (headings.length === 0) continue;

    const h1Count = headings.filter((level) => level === 1).length;
    if (h1Count !== 1) {
      violations.push(`${relFile}: expected 1 H1, found ${h1Count}`);
    }
    for (let i = 1; i < headings.length; i++) {
      if (headings[i] - headings[i - 1] > 1) {
        violations.push(`${relFile}: skipped heading level from H${headings[i - 1]} to H${headings[i]}`);
      }
    }
  }

  assert.deepEqual(violations, [], `Heading structure violations:\n${violations.join("\n")}`);
});

// ------------------------------------------------------------ eval manifests

test("all evals.json manifests follow a valid, consistent schema", () => {
  const skills = discoverSkillDirs();
  const evalFiles = walkFiles(REPO_ROOT, (name) => name === "evals.json");
  assert.equal(
    evalFiles.length,
    skills.length,
    `Expected an evals.json for every skill (${skills.length}), found ${evalFiles.length}`,
  );

  for (const file of evalFiles) {
    const relFile = relative(REPO_ROOT, file).replace(/\\/g, "/");
    const manifest = JSON.parse(readFileSync(file, "utf8"));
    const expectedSkill = relFile.split("/")[0];

    assert.equal(manifest.skill_name, expectedSkill, `${relFile}: skill_name must match folder`);
    assert.ok(Array.isArray(manifest.evals) && manifest.evals.length > 0, `${relFile}: evals must be a non-empty array`);

    const hasNegativeTrigger = manifest.evals.some((entry) => entry.should_trigger === false);
    assert.ok(hasNegativeTrigger, `${relFile}: must include at least one negative trigger eval (should_trigger: false)`);

    const seenIds = new Set();
    const seenNames = new Set();

    for (const entry of manifest.evals) {
      assert.equal(typeof entry.id, "number", `${relFile}: eval id must be numeric`);
      assert.ok(!seenIds.has(entry.id), `${relFile}: duplicate eval id ${entry.id}`);
      seenIds.add(entry.id);

      assert.equal(typeof entry.name, "string", `${relFile}: eval name must be string`);
      assert.match(entry.name, /^[a-z0-9-]+$/, `${relFile}: eval name "${entry.name}" must be kebab-case`);
      assert.ok(!seenNames.has(entry.name), `${relFile}: duplicate eval name ${entry.name}`);
      seenNames.add(entry.name);

      assert.ok(typeof entry.prompt === "string" && entry.prompt.trim().length > 0, `${relFile}:${entry.name} missing prompt`);
      assert.ok(
        typeof entry.expected_output === "string" && entry.expected_output.trim().length > 0,
        `${relFile}:${entry.name} missing expected_output`,
      );
      assert.ok(
        Array.isArray(entry.expectations) && entry.expectations.length > 0,
        `${relFile}:${entry.name} must include at least one expectation`,
      );

      for (const field of ["required_concepts", "prohibited_concepts"]) {
        if (field in entry) {
          assert.ok(Array.isArray(entry[field]), `${relFile}:${entry.name} ${field} must be an array`);
          for (const group of entry[field]) {
            assert.ok(typeof group.label === "string" && group.label.trim().length > 0);
            assert.ok(Array.isArray(group.any_of) && group.any_of.length > 0);
          }
        }
      }
    }
  }
});

// ----------------------------------------- create-standards-tests smoke test

test("create-standards-tests report generator builds valid, escaped, AAA-contrast HTML", () => {
  const workDir = mkdtempSync(join(tmpdir(), "a11y-skills-report-"));
  try {
    const autoPath = join(workDir, "auto.json");
    const baselinePath = join(workDir, "auto-prev.json");
    const atPath = join(workDir, "at.json");
    const outDir = join(workDir, "out");

    writeFileSync(
      baselinePath,
      JSON.stringify({
        round: "automated",
        meta: { auditDate: "2026-12-01" },
        pages: [
          {
            slug: "dashboard",
            title: "Dashboard",
            url: "https://staging.example.org/dashboard",
            violations: [
              {
                id: "dash-old-alt",
                title: "WCAG 1.1.1 — Missing alt text on hero banner",
                severity: "critical",
              },
            ],
          },
        ],
      }),
    );

    writeFileSync(
      autoPath,
      JSON.stringify({
        round: "automated",
        meta: {
          siteName: "Test <Site>",
          baseUrl: "https://staging.example.org",
          auditDate: "2026-12-09",
          auditScope: "journey-audit",
          standard: "WCAG 2.2 Level AA",
          axeCounts: { violations: 1, incomplete: 1, passes: 30, inapplicable: 12 },
          skippedUrls: [{ url: "https://staging.example.org/delete", reason: "Read-only safety" }],
        },
        criterionLedger: {
          failed: ["1.4.3"],
          verifiedPassed: ["2.4.2", "3.1.1"],
          undeterminedGroups: [
            { reason: "Requires human review", criteria: ["1.1.1", "1.4.1"] },
          ],
        },
        needsHumanReview: [
          {
            criterion: "axe:color-contrast",
            criterionUrl: "https://dequeuniversity.com/rules/axe/4.10/color-contrast",
            note: "Verify text over hero photo on .hero-banner",
          },
        ],
        pages: [
          {
            slug: "dashboard",
            title: "Dashboard",
            url: "https://staging.example.org/dashboard",
            state: "Default",
            testFile: "tests/automated/dashboard.spec.ts",
            violations: [
              {
                id: "dash-contrast",
                title: "WCAG 1.4.3 — Insufficient colour contrast on primary button",
                severity: "serious",
                evidenceStatus: "confirmed",
                decisionState: "auto-fixable",
                rootCauseCluster: "Shared primary button token (.btn-primary)",
                affectedInstances: 5,
                criterion: "WCAG 1.4.3 Contrast (Minimum) (AA)",
                criterionUrl: "https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html",
                environments: ["dark-mode"],
                selector: "button.btn-primary",
                screenshot: "assets/dash-contrast.png",
                screenshotAlt: "Primary submit button highlighted in dark mode showing low text contrast.",
                description: "Users with low vision cannot read the primary button label in dark mode.",
                fix: ["Update button token to #ffffff text on #0d47a1 background."],
                testFile: "tests/automated/dashboard.spec.ts",
                replayCommand: "npx playwright test tests/automated/dashboard.spec.ts -g \"WCAG 1.4.3\"",
              },
            ],
          },
        ],
      }),
    );

    writeFileSync(
      atPath,
      JSON.stringify({
        round: "assistive-tech",
        meta: {
          siteName: "Test <Site>",
          baseUrl: "https://staging.example.org",
          auditDate: "2026-12-08",
          standard: "WCAG 2.2 Level AA",
        },
        humanAtHandoffs: [
          {
            ability: "Non-visual / screen-reader navigation",
            assistiveTech: "NVDA + Firefox, VoiceOver + Safari",
            flow: "Dashboard -> Quick Filter",
            check: "Verify custom combobox pronunciation and live-region announcement timing.",
          },
        ],
        humanAtNotes: ["Verify route announcement in NVDA + Firefox and VoiceOver + Safari."],
        pages: [
          {
            slug: "dashboard",
            title: "Dashboard",
            url: "https://staging.example.org/dashboard",
            testFile: "tests/assistive-tech/dashboard.spec.ts",
            violations: [
              {
                id: "dash-voice",
                title: "WCAG 2.5.3 — Filter button aria-label omits visible text",
                severity: "serious",
                evidenceStatus: "automated-indicator",
                decisionState: "human-confirmation-needed",
                criterion: "WCAG 2.5.3 Label in Name (A)",
                criterionUrl: "https://www.w3.org/WAI/WCAG22/Understanding/label-in-name.html",
                environments: ["desktop-light"],
                selector: "button#filter",
                description: "Voice-control users cannot activate 'Filter results' by speaking its visible label.",
                fix: ["Ensure aria-label begins with 'Filter results' or remove the override."],
                testFile: "tests/assistive-tech/dashboard.spec.ts",
                replayCommand: "npx playwright test tests/assistive-tech/dashboard.spec.ts -g \"WCAG 2.5.3\"",
              },
              {
                id: "dash-untested",
                title: "WCAG 2.4.3 — Focus order skips Quick Filter results",
                severity: "moderate",
                evidenceStatus: "automated-indicator",
                criterion: "WCAG 2.4.3 Focus Order (A)",
                criterionUrl: "https://www.w3.org/WAI/WCAG22/Understanding/focus-order.html",
                description: "Keyboard users skip the filter results after applying a filter.",
                fix: ["Move focus to the results heading after filtering."],
              },
            ],
          },
        ],
      }),
    );

    execFileSync(
      process.execPath,
      [
        join(REPO_ROOT, "create-standards-tests/scripts/generate-report.mjs"),
        "--automated",
        autoPath,
        "--baseline",
        baselinePath,
        "--assistive-tech",
        atPath,
        "--out",
        outDir,
      ],
      { encoding: "utf8" },
    );

    for (const rel of [
      "index.html",
      "assistive-tech.html",
      "report.css",
      "pages/dashboard.html",
      "pages/at-dashboard.html",
    ]) {
      const full = join(outDir, rel);
      assert.ok(existsSync(full), `Missing generated file: ${rel}`);
      if (rel.endsWith(".html")) {
        const html = readFileSync(full, "utf8");
        assert.equal((html.match(/<h1\b/g) || []).length, 1, `${rel} must have exactly one <h1>`);
        assert.ok(html.includes('<main id="main"'), `${rel} missing <main id="main">`);
        assert.ok(html.includes('class="skip-link"'), `${rel} missing skip link`);
        assert.ok(!html.includes("<Site>"), `${rel} contains unescaped HTML`);
        const headings = [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
        for (let i = 1; i < headings.length; i++) {
          assert.ok(headings[i] - headings[i - 1] <= 1, `${rel} skipped heading level: ${headings.join(",")}`);
        }
      }
    }

    const indexHtml = readFileSync(join(outDir, "index.html"), "utf8");
    assert.ok(indexHtml.includes("Probable root-cause clusters"), "index.html missing clusters section");
    assert.ok(indexHtml.includes("Shared primary button token"), "index.html missing cluster label");
    assert.ok(indexHtml.includes("1 violations, 1 incomplete, 30 passes, 12 inapplicable"), "index.html missing raw axe counts");
    assert.ok(indexHtml.includes("Changes vs. baseline (2026-12-01)"), "index.html missing baseline diff section");
    assert.ok(indexHtml.includes("+1 new") && indexHtml.includes("-1 fixed"), "index.html missing diff counts");
    assert.ok(indexHtml.includes("Per-criterion ledger"), "index.html missing criterion ledger");
    assert.ok(indexHtml.includes("Directed user-journey audit"), "index.html missing evaluation scope");

    const atHtml = readFileSync(join(outDir, "assistive-tech.html"), "utf8");
    assert.ok(atHtml.includes("○ Human assistive-technology handoff"), "assistive-tech.html missing AT handoff heading");
    assert.ok(atHtml.includes("Non-visual / screen-reader navigation"), "assistive-tech.html missing structured AT handoff row");

    const atPageHtml = readFileSync(join(outDir, "pages/at-dashboard.html"), "utf8");
    assert.equal(
      (atPageHtml.match(/Replayable Playwright test/g) || []).length,
      1,
      "violation without testFile or replayCommand must not render an empty test row",
    );

    const pageHtml = readFileSync(join(outDir, "pages/dashboard.html"), "utf8");
    assert.ok(pageHtml.includes("● Verified (tested instance)"), "page missing fill-shape evidence status");
    assert.ok(pageHtml.includes("Auto-fixable"), "page missing decision state");
    assert.ok(!pageHtml.includes('target="_blank"'), "report links must not use unannounced target=_blank (WCAG 3.2.5)");
    assert.ok(
      !pageHtml.includes("<figcaption>Primary submit button highlighted in dark mode showing low text contrast.</figcaption>"),
      "figcaption must not duplicate screenshotAlt verbatim",
    );
    assert.ok(
      indexHtml.includes('class="table-wrap" tabindex="0" role="group"'),
      "scrollable tables must be keyboard-focusable and named, without adding duplicate landmarks",
    );
  } finally {
    rmSync(workDir, { recursive: true, force: true });
  }
});

test("create-standards-tests report generator disambiguates multi-state pages, deduplicates IDs, and rejects non-violation evidenceStatus", () => {
  const workDir = mkdtempSync(join(tmpdir(), "a11y-skills-multistate-"));
  try {
    const multiPath = join(workDir, "multi.json");
    const outDir = join(workDir, "out");
    writeFileSync(
      multiPath,
      JSON.stringify({
        round: "automated",
        meta: { siteName: "Multi", baseUrl: "https://staging.example.org" },
        pages: [
          {
            slug: "login",
            title: "Login",
            state: "Default",
            url: "https://staging.example.org/login",
            violations: [
              { id: "dup", title: "WCAG 1.4.3 — Issue A", severity: "serious", evidenceStatus: "confirmed", description: "A" },
              { id: "dup", title: "WCAG 1.4.3 — Issue B", severity: "moderate", evidenceStatus: "confirmed", description: "B" },
            ],
          },
          {
            slug: "login",
            title: "Login",
            state: "Validation error",
            url: "https://staging.example.org/login",
            violations: [
              { id: "err-1", title: "WCAG 3.3.1 — Error not linked", severity: "serious", evidenceStatus: "confirmed", description: "C" },
            ],
          },
        ],
      }),
    );

    execFileSync(
      process.execPath,
      [join(REPO_ROOT, "create-standards-tests/scripts/generate-report.mjs"), "--automated", multiPath, "--out", outDir],
      { encoding: "utf8" },
    );

    const defaultFile = join(outDir, "pages/login-default.html");
    const errorFile = join(outDir, "pages/login-validation-error.html");
    assert.ok(existsSync(defaultFile), "Expected disambiguated pages/login-default.html");
    assert.ok(existsSync(errorFile), "Expected disambiguated pages/login-validation-error.html");

    const defaultHtml = readFileSync(defaultFile, "utf8");
    assert.ok(defaultHtml.includes('id="dup"') && defaultHtml.includes('id="dup-2"'), "Expected deduplicated violation heading IDs");

    const badPath = join(workDir, "bad.json");
    writeFileSync(
      badPath,
      JSON.stringify({
        round: "automated",
        pages: [
          {
            slug: "home",
            title: "Home",
            url: "https://staging.example.org",
            violations: [{ id: "h1", title: "Human check", severity: "minor", evidenceStatus: "human-required" }],
          },
        ],
      }),
    );

    assert.throws(
      () =>
        execFileSync(
          process.execPath,
          [join(REPO_ROOT, "create-standards-tests/scripts/generate-report.mjs"), "--automated", badPath, "--out", join(workDir, "out-bad")],
          { encoding: "utf8", stdio: "pipe" },
        ),
      /needsHumanReview/,
      "Expected generator to reject human-required inside pages[].violations",
    );
  } finally {
    rmSync(workDir, { recursive: true, force: true });
  }
});

test("create-standards-tests baseline diff never claims an unproven fix", () => {
  const workDir = mkdtempSync(join(tmpdir(), "a11y-skills-diff-"));
  const generator = join(REPO_ROOT, "create-standards-tests/scripts/generate-report.mjs");
  const violation = (id, extra = {}) => ({
    id,
    title: `WCAG 1.4.3 — Finding ${id}`,
    severity: "serious",
    evidenceStatus: "confirmed",
    description: "d",
    ...extra,
  });
  const write = (name, data) => {
    const file = join(workDir, name);
    writeFileSync(file, JSON.stringify(data));
    return file;
  };
  const run = (now, prev, out) =>
    execFileSync(
      process.execPath,
      [generator, "--automated", now, ...(prev ? ["--baseline", prev] : []), "--out", join(workDir, out)],
      { encoding: "utf8", stdio: "pipe" },
    );
  try {
    const prev = write("prev.json", {
      pages: [
        {
          slug: "home",
          title: "Home",
          violations: [
            violation("kept"),
            violation("fixed"),
            violation("undecided"),
            violation("twin"),
            violation("twin"),
            violation("legacy", { evidenceStatus: "human-required" }),
          ],
        },
        { slug: "checkout", title: "Checkout", violations: [violation("skipped", { severity: "critical" })] },
      ],
    });
    const now = write("now.json", {
      needsHumanReview: [{ id: "undecided", criterion: "WCAG 1.4.3", note: "Text over a photo." }],
      pages: [{ slug: "home", title: "Home", violations: [violation("kept"), violation("twin")] }],
    });
    run(now, prev, "out");
    const html = readFileSync(join(workDir, "out/index.html"), "utf8");
    assert.match(html, /\+0 new.*-2 fixed.*2 unchanged.*2 not confirmed/);

    const section = (heading) => html.split(`<h3>${heading}</h3>`)[1].split("</ul>")[0];
    assert.match(section("Fixed since baseline"), /Finding fixed.*Finding twin/);
    assert.match(section("Not confirmed as fixed"), /Finding undecided — now needs human review/);
    assert.match(section("Not confirmed as fixed"), /Finding skipped — page or state not audited/);
    assert.ok(!html.includes("Finding legacy"), "undecided items in old baselines are not violations");

    const bad = write("bad.json", {
      pages: [{ slug: "home", title: "Home", violations: [violation("a", { severity: "High" }), violation("b", { title: "" })] }],
    });
    assert.throws(() => run(bad, null, "out-bad"), /severity "High"[\s\S]*has no title/);
    assert.ok(!existsSync(join(workDir, "out-bad")), "invalid findings must not leave a partial report");
  } finally {
    rmSync(workDir, { recursive: true, force: true });
  }
});

test("create-standards-tests starter templates support Option A auth and exact pinned axe-core", () => {
  const pwConfig = readFileSync(join(REPO_ROOT, "create-standards-tests/templates/playwright.config.ts"), "utf8");
  assert.ok(pwConfig.includes("existsSync"), "playwright.config.ts must detect saved Option A .auth/user.json");
  assert.ok(pwConfig.includes("hasSavedAuth"), "playwright.config.ts must wire Option A storageState separately from setup");

  const pkg = JSON.parse(readFileSync(join(REPO_ROOT, "create-standards-tests/templates/package.json"), "utf8"));
  const tested = JSON.parse(readFileSync(join(REPO_ROOT, "tests/browser/package.json"), "utf8")).devDependencies;
  for (const [name, version] of Object.entries(pkg.devDependencies)) {
    assert.match(version, /^\d+\.\d+\.\d+$/, `${name} must be pinned to an exact version, got ${version}`);
    assert.equal(version, tested[name], `${name} must match the version that tests/browser checks`);
  }
});

test("make-easy-to-read HTML templates meet structure, focus, and AAA contrast invariants", () => {
  for (const rel of [
    "make-easy-to-read/templates/easy-read.html",
    "make-easy-to-read/templates/easy-read-form.html",
  ]) {
    const html = readFileSync(join(REPO_ROOT, rel), "utf8");
    assert.equal((html.match(/<h1\b/g) || []).length, 1, `${rel} must have exactly one <h1>`);
    assert.ok(html.includes('<main id="main-content" tabindex="-1">'), `${rel} must make <main> programmatically focusable`);
    assert.ok(html.includes(".skip-link:focus,"), `${rel} must style .skip-link:focus alongside :focus-visible`);
    const headings = [...html.matchAll(/<h([1-6])\b/g)].map((m) => Number(m[1]));
    for (let i = 1; i < headings.length; i++) {
      assert.ok(headings[i] - headings[i - 1] <= 1, `${rel} skipped heading level: ${headings.join(",")}`);
    }
  }

  // A row without a picture must drop the picture column, or its words are squeezed into it.
  for (const rel of ["easy-read.html", "easy-read-form.html"]) {
    const html = readFileSync(join(REPO_ROOT, "make-easy-to-read/templates", rel), "utf8");
    const rows = html.split(/<div class="er-row(?=[ "])/).slice(1);
    assert.ok(rows.some((row) => row.startsWith(" er-row--text")), rel + " must include a text-only row");
    for (const row of rows) {
      assert.equal(
        row.includes('class="er-picture"'),
        !row.startsWith(" er-row--text"),
        rel + ": text-only rows, and no others, must leave out .er-picture",
      );
    }
  }

  const formHtml = readFileSync(join(REPO_ROOT, "make-easy-to-read/templates/easy-read-form.html"), "utf8");
  assert.ok(formHtml.includes('.er-field input[type="text"]'), "easy-read-form.html must style text inputs");
  assert.ok(formHtml.includes(".er-field select"), "easy-read-form.html must style select controls");

  const pairs = [
    ["easy-read light text/bg", "#111111", "#fffdf5", 7],
    ["easy-read light muted/bg", "#3b3b3b", "#fffdf5", 7],
    ["easy-read light accent/bg", "#004488", "#fffdf5", 7],
    ["easy-read light visited/bg", "#4b2882", "#fffdf5", 7],
    ["easy-read light error/surface", "#9e1b1b", "#ffffff", 7],
    ["easy-read dark text/bg", "#f5f5f5", "#121417", 7],
    ["easy-read dark muted/bg", "#c7cbd1", "#121417", 7],
    ["easy-read dark accent/bg", "#8ec5ff", "#121417", 7],
    ["easy-read dark visited/bg", "#d3b3ff", "#121417", 7],
    ["easy-read dark error/surface", "#ff9e9e", "#1c2026", 7],
  ];
  for (const [label, fg, bg, min] of pairs) {
    assert.ok(formHtml.includes(fg), `Token ${fg} missing from easy-read-form.html`);
    assert.ok(formHtml.includes(bg), `Token ${bg} missing from easy-read-form.html`);
    const ratio = contrastRatio(fg, bg);
    assert.ok(ratio >= min, `${label}: ${ratio}:1 is below ${min}:1`);
  }
});

test("README.MD and ACCESSIBILITY.md list every skill", () => {
  for (const doc of ["README.MD", "ACCESSIBILITY.md"]) {
    const text = readFileSync(join(REPO_ROOT, doc), "utf8");
    for (const { name } of discoverSkillDirs()) {
      assert.ok(text.includes("](./" + name + "/SKILL.md)"), doc + " must link to " + name + "/SKILL.md");
    }
  }
});

test("create-easy-read-picture stays a thin alias for create-easy-read-figure", () => {
  const alias = readFileSync(join(REPO_ROOT, "create-easy-read-picture/SKILL.md"), "utf8");
  assert.ok(alias.includes("](../create-easy-read-figure/SKILL.md)"), "the alias must link to create-easy-read-figure");
  assert.ok(!/^#{2,} /m.test(alias), "the alias must not grow its own guidance; add it to create-easy-read-figure");
});

test("picture scenarios are complete and do not repeat the skill's own evals", () => {
  const { scenarios } = JSON.parse(readFileSync(join(REPO_ROOT, "tests/picture-scenarios/scenarios.json"), "utf8"));
  const { evals } = JSON.parse(readFileSync(join(REPO_ROOT, "create-easy-read-figure/evals/evals.json"), "utf8"));
  assert.equal(new Set(scenarios.map((s) => s.id)).size, scenarios.length, "scenario ids must be unique");
  for (const s of scenarios) {
    assert.ok(["choose", "check", "prompt", "handoff", "bank", "negative"].includes(s.kind), s.id + ": unknown kind " + s.kind);
    assert.ok(["normal", "high"].includes(s.stakes), s.id + ": unknown stakes " + s.stakes);
    assert.ok(s.area && s.prompt.trim() && s.expect.length > 0, s.id + ": needs an area, a prompt, and expectations");
    assert.ok(!evals.some((e) => e.prompt === s.prompt), s.id + ": repeats an eval");
  }
});

test("Easy Read picture guidance stays consistent across both skills", () => {
  const read = (path) => readFileSync(join(REPO_ROOT, path), "utf8").replace(/\r\n/g, "\n");
  // make-easy-to-read must hand pictures over, and must still work when the picture skill is absent.
  const parent = read("make-easy-to-read/SKILL.md");
  assert.ok(parent.includes("](../create-easy-read-figure/SKILL.md)"), "make-easy-to-read must link to the picture skill");
  assert.ok(parent.includes("If the picture skill is not installed"), "make-easy-to-read must say what to do without the picture skill");

  for (const name of ["create-easy-read-figure/REFERENCE.md", "make-easy-to-read/REFERENCE.md"]) {
    for (const field of ["Plain meaning:", "Why this picture:", "- No picture:"]) {
      assert.ok(read(name).includes(field), name + ' must show the "' + field + '" brief field');
    }
  }

  assert.ok(read("make-easy-to-read/EXAMPLES.md").includes("Plain meaning:"), "EXAMPLES.md must show a brief with a plain meaning");
  // A brief that explains the meaning must also explain the choice, and the reverse.
  for (const brief of read("make-easy-to-read/EXAMPLES.md").split(/^- (?=\*\*)/m).filter((part) => part.startsWith("**IMG-"))) {
    assert.equal(
      brief.includes("Plain meaning:"),
      brief.includes("Why this picture:"),
      "EXAMPLES.md brief is incomplete: " + brief.split("\n")[0],
    );
  }
});

test("check-easy-read.mjs catches errors, stops at Production pack, and handles Unicode/acronyms", () => {
  const workDir = mkdtempSync(join(tmpdir(), "a11y-skills-easyread-"));
  try {
    const cleanDraft = join(workDir, "clean.md");
    writeFileSync(
      cleanDraft,
      [
        "> Draft. This version needs people to check it.",
        "",
        "# Your clinic visit",
        "",
        "Bring your NHS GP letter on Thursday 14 May 2026.",
        "Pay €10 at the café desk.",
        "",
        "<!-- easy-read-check: off -->",
        "Don't flag contractions inside skipped blocks.",
        "<!-- easy-read-check: on -->",
        "",
        "## Production pack",
        "",
        "Don't check editor notes: IMG-01 uses approx. 14:30 hrs.",
      ].join("\n"),
    );

    const cleanJson = JSON.parse(
      execFileSync(
        process.execPath,
        [join(REPO_ROOT, "make-easy-to-read/scripts/check-easy-read.mjs"), "--json", cleanDraft],
        { encoding: "utf8" },
      ),
    );
    assert.deepEqual(cleanJson, [], `Expected no findings on clean draft, got: ${JSON.stringify(cleanJson)}`);

    const badDraft = join(workDir, "bad.md");
    writeFileSync(
      badDraft,
      [
        "> Draft.",
        "",
        "# Appointment",
        "",
        "Don't miss Monday 14 May 2026 at 14:30.",
      ].join("\n"),
    );

    let failedStatus = 0;
    let badOut = "";
    try {
      execFileSync(
        process.execPath,
        [join(REPO_ROOT, "make-easy-to-read/scripts/check-easy-read.mjs"), "--json", badDraft],
        { encoding: "utf8" },
      );
    } catch (err) {
      failedStatus = err.status;
      badOut = err.stdout;
    }
    assert.equal(failedStatus, 1, "Expected exit code 1 on weekday mismatch error");
    const badFindings = JSON.parse(badOut);
    const rules = new Set(badFindings.map((f) => f.rule));
    assert.ok(rules.has("weekday-mismatch"), "Expected weekday-mismatch error");
    assert.ok(rules.has("contraction"), "Expected contraction warning");
    assert.ok(rules.has("24-hour-time"), "Expected 24-hour-time warning");
  } finally {
    rmSync(workDir, { recursive: true, force: true });
  }
});

test("check-easy-read.mjs counts wrapped sentences whole and keeps HTML line numbers", () => {
  const workDir = mkdtempSync(join(tmpdir(), "a11y-skills-wrap-"));
  const check = (name, lines) => {
    const file = join(workDir, name);
    writeFileSync(file, lines.join("\n"));
    const out = execFileSync(
      process.execPath,
      [join(REPO_ROOT, "make-easy-to-read/scripts/check-easy-read.mjs"), "--json", file],
      { encoding: "utf8" },
    );
    return JSON.parse(out).map((f) => `${f.rule}:${f.line}`);
  };
  try {
    assert.deepEqual(
      check("wrapped.md", [
        "> Draft.",
        "",
        "Hello. You must bring your letter",
        "and your bus pass when you",
        "come to the clinic for your visit.",
      ]),
      ["long-sentence:3"],
    );
    // Separate blocks stay separate, even with no full stops.
    assert.deepEqual(
      check("blocks.md", [
        "> Draft for people to check",
        ">",
        "> This is not finished yet so please tell us what is wrong",
        "",
        "- Bring your letter and your bus pass",
        "- Bring your glasses and a warm coat",
        "- Bring a friend or a family member",
        "",
        "Mill Lane Clinic near the big park  ",
        "Mill Lane in the middle of town  ",
        "Leeds and the area all around it",
      ]),
      [],
    );
    assert.deepEqual(
      check("page.html", [
        "<!doctype html><html><body><p>Draft</p>",
        "<p",
        '  class="a"',
        '  id="b">Hello.</p>',
        "<p>It is on 14/05/2026.</p>",
        "<h2>Production",
        "  notes</h2>",
        "<p>IMG-01 at 14:30</p>",
        "</body></html>",
      ]),
      ["numeric-date:5"],
    );
  } finally {
    rmSync(workDir, { recursive: true, force: true });
  }
});

test("report.css contrast tokens meet WCAG 2.2 AAA (>=7:1 text, >=3:1 borders)", () => {
  const css = readFileSync(join(REPO_ROOT, "create-standards-tests/templates/report.css"), "utf8");
  const pairs = [
    ["light text/bg", "#111418", "#ffffff", 7],
    ["light text/surface", "#111418", "#f4f6f8", 7],
    ["light muted/surface", "#3d444d", "#f4f6f8", 7],
    ["light accent/surface", "#003e94", "#f4f6f8", 7],
    ["light visited/surface", "#4b237a", "#f4f6f8", 7],
    ["light border/surface", "#68707a", "#f4f6f8", 3],
    ["light critical badge", "#6e0c0c", "#fde8e8", 7],
    ["light serious badge", "#5e2e00", "#fff0df", 7],
    ["light moderate badge", "#4d3b00", "#fef7d6", 7],
    ["light minor badge", "#003366", "#e8f1fb", 7],
    ["dark text/bg", "#f2f4f8", "#101318", 7],
    ["dark text/surface", "#f2f4f8", "#191e26", 7],
    ["dark muted/surface", "#c2c8d4", "#191e26", 7],
    ["dark accent/surface", "#9cc4ff", "#191e26", 7],
    ["dark visited/surface", "#d7b8ff", "#191e26", 7],
    ["dark border/surface", "#8c95a3", "#191e26", 3],
    ["dark critical badge", "#ffd6d8", "#3b1214", 7],
    ["dark serious badge", "#ffe0bf", "#38200a", 7],
    ["dark moderate badge", "#fff0bd", "#332908", 7],
    ["dark minor badge", "#d6e9ff", "#102642", 7],
  ];

  for (const [label, fg, bg, min] of pairs) {
    assert.ok(css.includes(fg), `Token ${fg} missing from report.css`);
    assert.ok(css.includes(bg), `Token ${bg} missing from report.css`);
    const ratio = contrastRatio(fg, bg);
    assert.ok(ratio >= min, `${label}: ${ratio}:1 is below ${min}:1`);
  }
});

// ----------------------------------------------- repo scripts syntax & smoke

test("repository Node scripts pass syntax checks and easy-read checker smoke test", () => {
  for (const rel of [
    "create-standards-tests/scripts/generate-report.mjs",
    "make-easy-to-read/scripts/check-easy-read.mjs",
    "tests/picture-scenarios/run.mjs",
    ".github/workflows/build-explanation.mjs",
  ]) {
    execFileSync(process.execPath, ["--check", join(REPO_ROOT, rel)], { encoding: "utf8" });
  }

  const helpOut = execFileSync(
    process.execPath,
    [join(REPO_ROOT, "make-easy-to-read/scripts/check-easy-read.mjs"), "--help"],
    { encoding: "utf8" },
  );
  assert.ok(helpOut.includes("check-easy-read.mjs"), "Expected help text from check-easy-read.mjs");
});
