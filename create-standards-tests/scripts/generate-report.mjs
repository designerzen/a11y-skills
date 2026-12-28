#!/usr/bin/env node
// generate-report.mjs — build concise, WCAG 2.2 AAA-targeted HTML reports
// from structured accessibility audit findings JSON, with optional baseline diffing.
//
// Usage:
//   node scripts/generate-report.mjs --automated <file.json> [--baseline <prev.json>] \
//     [--assistive-tech <file.json>] [--assistive-tech-baseline <prev-at.json>] --out <dir>
//
// Outputs:
//   <out>/report.css
//   <out>/index.html                (when --automated is supplied)
//   <out>/assistive-tech.html       (when --assistive-tech is supplied)
//   <out>/pages/<slug>.html         (automated per-page logs)
//   <out>/pages/at-<slug>.html      (keyboard & screen-reader simulation per-page logs)
//
// Zero dependencies; requires Node 18 or later.

import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const defaultCssPath = join(__dirname, "..", "templates", "report.css");

// ------------------------------------------------------------------ CLI args

const args = process.argv.slice(2);
const opts = {
  automated: null,
  baseline: null,
  assistiveTech: null,
  assistiveTechBaseline: null,
  out: null,
};

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === "--automated") opts.automated = args[++i];
  else if (arg === "--baseline") opts.baseline = args[++i];
  else if (arg === "--assistive-tech") opts.assistiveTech = args[++i];
  else if (arg === "--assistive-tech-baseline") opts.assistiveTechBaseline = args[++i];
  else if (arg === "--out") opts.out = args[++i];
  else if (arg === "--help" || arg === "-h") {
    console.log(
      readFileSync(fileURLToPath(import.meta.url), "utf8")
        .split("\n")
        .slice(1, 16)
        .map((line) => line.replace(/^\/\/ ?/, ""))
        .join("\n"),
    );
    process.exit(0);
  }
}

if (!opts.out || (!opts.automated && !opts.assistiveTech)) {
  console.error(
    "Usage: node generate-report.mjs [--automated findings-automated.json] [--baseline prev.json] [--assistive-tech findings-assistive-tech.json] [--assistive-tech-baseline prev-at.json] --out <dir>",
  );
  process.exit(2);
}

// ------------------------------------------------------------------ helpers

const SEVERITY_ORDER = ["critical", "serious", "moderate", "minor"];
const SEVERITY_LABELS = {
  critical: "Critical",
  serious: "Serious",
  moderate: "Moderate",
  minor: "Minor",
};

// Fill-shape symbols convey evidence basis by shape rather than colour.
const EVIDENCE_LABELS = {
  confirmed: "● Verified (tested instance)",
  "automated-indicator": "◐ Flagged / automated indicator",
  "human-required": "○ Human-required (AT / lived experience)",
  "cant-tell": "◐ Can't tell (needs manual check)",
  "test-error": "✕ Test error",
};

const DECISION_LABELS = {
  "auto-fixable": "Auto-fixable",
  "human-confirmation-needed": "Human confirmation needed",
  "cross-role-decision-needed": "Cross-role design/content decision",
  "user-research-needed": "User research with disabled people needed",
  "specialist-review-needed": "Specialist review needed",
};

const SCOPE_LABELS = {
  "single-page-scan": "Single-page scan (not a whole-site audit)",
  "journey-audit": "Directed user-journey audit",
  "sampled-site-audit": "WCAG-EM sampled site audit",
};

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[ch]);
}

function safeHref(url) {
  if (!url) return null;
  const trimmed = String(url).trim();
  if (/^(?:https?:\/\/|\/|\.\/|\.\.\/|#)/i.test(trimmed)) return trimmed;
  return null;
}

function safeAssetPath(relPath, prefix = "") {
  if (!relPath) return null;
  const clean = String(relPath).replace(/\\/g, "/").replace(/^\/+/, "");
  if (clean.includes("..")) return null;
  return `${prefix}${clean}`;
}

const VALID_VIOLATION_EVIDENCE = new Set(["confirmed", "automated-indicator"]);
const NON_VIOLATION_EVIDENCE = new Set(["human-required", "cant-tell", "test-error"]);

function slugify(value) {
  return String(value || "page")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "page";
}

function normaliseSeverity(value) {
  const key = String(value || "moderate").toLowerCase();
  return SEVERITY_ORDER.includes(key) ? key : "moderate";
}

function assignUniquePageSlugs(pages, prefix = "") {
  const baseCounts = new Map();
  for (const page of pages) {
    const base = slugify(page.slug || page.title || page.url);
    baseCounts.set(base, (baseCounts.get(base) || 0) + 1);
  }
  const used = new Set();
  return pages.map((page) => {
    const base = slugify(page.slug || page.title || page.url);
    let candidate =
      baseCounts.get(base) > 1 && page.state
        ? `${prefix}${base}-${slugify(page.state)}`
        : `${prefix}${base}`;
    if (used.has(candidate)) {
      let suffix = 2;
      while (used.has(`${candidate}-${suffix}`)) suffix++;
      candidate = `${candidate}-${suffix}`;
    }
    used.add(candidate);
    return candidate;
  });
}

function pageKeyOf(page) {
  const state = page.state ? slugify(page.state) : "default";
  return `${slugify(page.slug || page.url || page.title)}@${state}`;
}

function indexFindings(pages) {
  const map = new Map();
  for (const page of pages || []) {
    const pageLabel = page.title || page.slug || page.url || "Page";
    for (const v of page.violations || []) {
      // Number repeats, so fixing one of two findings with the same id still shows.
      const base = `${pageKeyOf(page)}::${String(v.id || v.title || "").trim().toLowerCase()}`;
      let key = base;
      for (let n = 2; map.has(key); n++) key = `${base}#${n}`;
      map.set(key, {
        id: String(v.id || "").trim().toLowerCase(),
        pageKey: pageKeyOf(page),
        pageLabel: page.state ? `${pageLabel} (${page.state})` : pageLabel,
        title: v.title || v.id || "Untitled finding",
        severity: normaliseSeverity(v.severity),
      });
    }
  }
  return map;
}

// A finding counts as fixed only when its page and state were audited again and it is not
// waiting for a human decision. Otherwise its absence proves nothing.
function computeBaselineDiff(currentPages, baselinePages, needsHumanReview) {
  if (!baselinePages) return null;
  const auditedPages = new Set(currentPages.map(pageKeyOf));
  const underReview = new Set(
    (needsHumanReview || []).map((item) => String(item.id || "").trim().toLowerCase()).filter(Boolean),
  );
  const currentMap = indexFindings(currentPages);
  const baselineMap = indexFindings(baselinePages);

  const added = [];
  const fixed = [];
  const notRetested = [];
  let unchanged = 0;

  for (const [key, item] of currentMap.entries()) {
    if (baselineMap.has(key)) unchanged++;
    else added.push(item);
  }
  for (const [key, item] of baselineMap.entries()) {
    if (currentMap.has(key)) continue;
    if (!auditedPages.has(item.pageKey)) notRetested.push({ ...item, reason: "page or state not audited this time" });
    else if (underReview.has(item.id)) notRetested.push({ ...item, reason: "now needs human review" });
    else fixed.push(item);
  }
  return { added, fixed, notRetested, unchanged };
}

function summarizeFindings(pages) {
  const counts = {
    total: 0,
    instances: 0,
    critical: 0,
    serious: 0,
    moderate: 0,
    minor: 0,
    clusters: new Map(),
  };

  for (const page of pages) {
    const pageLabel = page.title || page.slug || page.url || "Page";
    for (const v of page.violations || []) {
      const sev = normaliseSeverity(v.severity);
      const inst = Number.isInteger(v.affectedInstances) && v.affectedInstances > 0 ? v.affectedInstances : 1;
      counts[sev]++;
      counts.total++;
      counts.instances += inst;

      if (v.rootCauseCluster) {
        const key = String(v.rootCauseCluster).trim();
        if (!counts.clusters.has(key)) {
          counts.clusters.set(key, {
            cluster: key,
            findings: 0,
            instances: 0,
            pages: new Set(),
            highestSeverity: sev,
          });
        }
        const entry = counts.clusters.get(key);
        entry.findings++;
        entry.instances += inst;
        entry.pages.add(pageLabel);
        if (SEVERITY_ORDER.indexOf(sev) < SEVERITY_ORDER.indexOf(entry.highestSeverity)) {
          entry.highestSeverity = sev;
        }
      }
    }
  }
  return counts;
}

function loadJson(filePath, { isBaseline = false } = {}) {
  const raw = readFileSync(resolve(filePath), "utf8");
  const data = JSON.parse(raw);
  if (!data || !Array.isArray(data.pages)) {
    throw new Error(`Invalid findings JSON in ${filePath}: expected a "pages" array.`);
  }
  if (isBaseline) {
    // Reports made before version 2.0 mixed undecided items into violations. Leave them out
    // of the comparison rather than refusing the whole baseline.
    for (const page of data.pages) {
      page.violations = (page.violations || []).filter(
        (v) => !NON_VIOLATION_EVIDENCE.has(String(v.evidenceStatus || "").toLowerCase()),
      );
    }
    return data;
  }

  const problems = [];
  for (const page of data.pages) {
    for (const v of page.violations || []) {
      const name = `"${v.title || v.id || "untitled"}" on ${page.title || page.slug || page.url || "a page"}`;
      if (!String(v.title || "").trim()) problems.push(`${name} has no title.`);
      if (!SEVERITY_ORDER.includes(String(v.severity || "").toLowerCase())) {
        problems.push(`${name} has severity "${v.severity ?? ""}". Use ${SEVERITY_ORDER.join(", ")}.`);
      }
      const status = String(v.evidenceStatus || "").toLowerCase();
      if (NON_VIOLATION_EVIDENCE.has(status)) {
        problems.push(`${name} has evidenceStatus "${status}", which belongs in "needsHumanReview".`);
      } else if (status && !VALID_VIOLATION_EVIDENCE.has(status)) {
        problems.push(`${name} has unknown evidenceStatus "${v.evidenceStatus}".`);
      }
    }
  }
  if (problems.length) {
    throw new Error(`Invalid findings JSON in ${filePath}:\n- ${problems.join("\n- ")}`);
  }
  return data;
}

// ------------------------------------------------------------ shared layout

function renderLayout({ title, heading, subtitle, cssHref, navLinks, mainHtml, footerText }) {
  const navHtml = navLinks.length
    ? `<nav class="top-nav" aria-label="Audit report navigation">
        ${navLinks
          .map(
            (item) =>
              `<a href="${escapeHtml(item.href)}"${item.current ? ' aria-current="page"' : ""}>${escapeHtml(item.label)}</a>`,
          )
          .join("\n        ")}
      </nav>`
    : "";

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1" />
  <title>${escapeHtml(title)}</title>
  <link rel="stylesheet" href="${escapeHtml(cssHref)}" />
</head>
<body>
  <a class="skip-link" href="#main">Skip to main content</a>
  <div class="wrap">
    <header>
      ${navHtml}
      <h1>${escapeHtml(heading)}</h1>
      ${subtitle ? `<p class="subtitle">${escapeHtml(subtitle)}</p>` : ""}
    </header>
    <main id="main" tabindex="-1">
      ${mainHtml}
    </main>
    <footer>
      <p>${escapeHtml(footerText)}</p>
    </footer>
  </div>
</body>
</html>
`;
}

// --------------------------------------------------------- violation markup

function renderViolationCard(v, index, assetPrefix, usedIds) {
  const sev = normaliseSeverity(v.severity);
  const sevLabel = SEVERITY_LABELS[sev];
  const evidenceKey = String(v.evidenceStatus || "").toLowerCase();
  const evidenceLabel = EVIDENCE_LABELS[evidenceKey] || null;
  const decisionKey = String(v.decisionState || "").toLowerCase();
  const decisionLabel = DECISION_LABELS[decisionKey] || null;

  const criterionHref = safeHref(v.criterionUrl);
  const criterionHtml = criterionHref
    ? `<a href="${escapeHtml(criterionHref)}">${escapeHtml(v.criterion || v.criterionUrl)}</a>`
    : escapeHtml(v.criterion || "Not specified");

  const envs = Array.isArray(v.environments) && v.environments.length
    ? `<ul class="env-list" aria-label="Affected environments">${v.environments
        .map((env) => `<li>${escapeHtml(env)}</li>`)
        .join("")}</ul>`
    : "";

  const shotSrc = safeAssetPath(v.screenshot, assetPrefix);
  const shotAlt = v.screenshotAlt || `Highlighted screenshot showing ${v.title || "accessibility barrier"}.`;
  const shotCaption = v.selector
    ? `Annotated screenshot of ${v.selector}.`
    : `Annotated screenshot for this finding.`;
  const shotHtml = shotSrc
    ? `<figure class="shot">
          <img src="${escapeHtml(shotSrc)}" alt="${escapeHtml(shotAlt)}" loading="lazy" />
          <figcaption>${escapeHtml(shotCaption)}</figcaption>
        </figure>`
    : "";

  const fixes = Array.isArray(v.fix) ? v.fix : v.fix ? [v.fix] : [];
  const fixListHtml = fixes.length
    ? `<ul>${fixes.map((step) => `<li>${escapeHtml(step)}</li>`).join("")}</ul>`
    : "<p>No remediation notes recorded.</p>";

  const codeFixHtml = v.codeFix
    ? `<pre><code>${escapeHtml(v.codeFix)}</code></pre>`
    : "";

  const replayHtml = v.replayCommand
    ? `<pre><code>${escapeHtml(v.replayCommand)}</code></pre>`
    : "";

  const baseCardId = slugify(v.id || `issue-${index + 1}`);
  let cardId = baseCardId;
  if (usedIds) {
    let suffix = 2;
    while (usedIds.has(cardId)) {
      cardId = `${baseCardId}-${suffix}`;
      suffix++;
    }
    usedIds.add(cardId);
  }

  return `<article class="violation-card" aria-labelledby="${escapeHtml(cardId)}">
        <div class="violation-head">
          <span class="badge badge-${sev}">${sevLabel}</span>
          ${evidenceLabel ? `<span class="pill">${escapeHtml(evidenceLabel)}</span>` : ""}
          <h3 id="${escapeHtml(cardId)}">${escapeHtml(v.title)}</h3>
        </div>
        ${envs}
        <p>${escapeHtml(v.description)}</p>
        ${shotHtml}
        <dl class="violation-meta">
          <div>
            <dt>Standard reference</dt>
            <dd>${criterionHtml}</dd>
          </div>
          ${
            decisionLabel
              ? `<div>
            <dt>Decision state</dt>
            <dd>${escapeHtml(decisionLabel)}</dd>
          </div>`
              : ""
          }
          ${
            v.rootCauseCluster
              ? `<div>
            <dt>Probable root-cause cluster</dt>
            <dd>${escapeHtml(v.rootCauseCluster)}${Number.isInteger(v.affectedInstances) && v.affectedInstances > 1 ? ` (${v.affectedInstances} affected instances)` : ""}</dd>
          </div>`
              : ""
          }
          ${
            v.selector
              ? `<div>
            <dt>Affected element</dt>
            <dd><code>${escapeHtml(v.selector)}</code></dd>
          </div>`
              : ""
          }
          <div>
            <dt>How to fix</dt>
            <dd>${fixListHtml}${codeFixHtml}</dd>
          </div>
          ${
            v.testFile || v.replayCommand
              ? `<div>
            <dt>Replayable Playwright test</dt>
            <dd>${v.testFile ? `<p>File: <code>${escapeHtml(v.testFile)}</code></p>` : ""}${replayHtml}</dd>
          </div>`
              : ""
          }
        </dl>
      </article>`;
}

// ------------------------------------------------------------ page builders

function buildRound({ data, baselineData, roundType, hasAutomated, hasAssistiveTech, outDir }) {
  const isAt = roundType === "assistive-tech";
  const indexFilename = isAt ? "assistive-tech.html" : "index.html";
  const pagePrefix = isAt ? "at-" : "";
  const meta = data.meta || {};
  const siteName = meta.siteName || meta.baseUrl || "Audited site";
  const standard = meta.standard || "WCAG 2.2 Level AA";
  const scopeLabel = SCOPE_LABELS[String(meta.auditScope || "").toLowerCase()] || meta.auditScope || null;
  const pages = data.pages || [];
  const pageSlugs = assignUniquePageSlugs(pages, pagePrefix);
  const counts = summarizeFindings(pages);
  const clusterList = [...counts.clusters.values()];
  const diff = computeBaselineDiff(pages, baselineData?.pages, data.needsHumanReview);

  const indexNav = [];
  if (hasAutomated && hasAssistiveTech) {
    indexNav.push({ label: "Automated standards audit", href: "index.html", current: !isAt });
    indexNav.push({
      label: "Keyboard & screen-reader simulation",
      href: "assistive-tech.html",
      current: isAt,
    });
  }

  const defaultDisclaimer = isAt
    ? "Keyboard-only navigation was executed in a real browser, paired with Playwright Accessibility Tree / ARIA snapshot inspection as a simulation. This does not simulate lived experience, does not replicate real NVDA, JAWS, VoiceOver, or TalkBack speech output, and does not certify conformance."
    : "Automated and behavioral checks produce evidence, not conformance decisions. Unexercised or flagged criteria remain undetermined until a human reviews them.";

  const noticeHtml = `<section class="notice" aria-label="Scope and verification notice">
        <p><strong>${isAt ? "Simulation notice:" : "Evidence notice:"}</strong> ${escapeHtml(meta.disclaimer || defaultDisclaimer)}</p>
      </section>`;

  const diffHtml = diff
    ? `<section class="diff-panel" aria-labelledby="diff-heading">
        <h2 id="diff-heading">Changes vs. baseline (${escapeHtml(baselineData?.meta?.auditDate || "previous run")})</h2>
        <p><strong>+${diff.added.length} new</strong> · <strong>-${diff.fixed.length} fixed</strong> · <strong>${diff.unchanged} unchanged</strong>${diff.notRetested.length ? ` · <strong>${diff.notRetested.length} not confirmed</strong>` : ""}</p>
        ${
          diff.added.length
            ? `<h3>New findings</h3><ul>${diff.added
                .map(
                  (item) =>
                    `<li><span class="badge badge-${item.severity}">${SEVERITY_LABELS[item.severity]}</span> <strong>${escapeHtml(item.pageLabel)}:</strong> ${escapeHtml(item.title)}</li>`,
                )
                .join("")}</ul>`
            : ""
        }
        ${
          diff.fixed.length
            ? `<h3>Fixed since baseline</h3><ul>${diff.fixed
                .map((item) => `<li><strong>${escapeHtml(item.pageLabel)}:</strong> ${escapeHtml(item.title)}</li>`)
                .join("")}</ul>`
            : ""
        }
        ${
          diff.notRetested.length
            ? `<h3>Not confirmed as fixed</h3><ul>${diff.notRetested
                .map(
                  (item) =>
                    `<li><span class="badge badge-${item.severity}">${SEVERITY_LABELS[item.severity]}</span> <strong>${escapeHtml(item.pageLabel)}:</strong> ${escapeHtml(item.title)} — ${escapeHtml(item.reason)}</li>`,
                )
                .join("")}</ul>`
            : ""
        }
      </section>`
    : "";

  const axeCountsText = meta.axeCounts
    ? `${meta.axeCounts.violations ?? 0} violations, ${meta.axeCounts.incomplete ?? 0} incomplete, ${meta.axeCounts.passes ?? 0} passes, ${meta.axeCounts.inapplicable ?? 0} inapplicable`
    : null;

  const summaryHtml = `<section aria-labelledby="summary-heading">
        <h2 id="summary-heading">Summary</h2>
        <div class="summary-grid">
          <div class="stat"><span class="stat-label">Unique findings</span><span class="stat-value">${counts.total}</span></div>
          ${counts.instances !== counts.total ? `<div class="stat"><span class="stat-label">Affected instances</span><span class="stat-value">${counts.instances}</span></div>` : ""}
          ${clusterList.length ? `<div class="stat"><span class="stat-label">Root-cause clusters</span><span class="stat-value">${clusterList.length}</span></div>` : ""}
          <div class="stat"><span class="stat-label">Critical</span><span class="stat-value">${counts.critical}</span></div>
          <div class="stat"><span class="stat-label">Serious</span><span class="stat-value">${counts.serious}</span></div>
          <div class="stat"><span class="stat-label">Moderate</span><span class="stat-value">${counts.moderate}</span></div>
          <div class="stat"><span class="stat-label">Minor</span><span class="stat-value">${counts.minor}</span></div>
          <div class="stat"><span class="stat-label">Pages / states</span><span class="stat-value">${pages.length}</span></div>
        </div>
        <dl class="meta-list">
          <div><dt>Target</dt><dd>${escapeHtml(meta.baseUrl || siteName)}</dd></div>
          <div><dt>Standard</dt><dd>${escapeHtml(standard)}</dd></div>
          ${scopeLabel ? `<div><dt>Evaluation scope</dt><dd>${escapeHtml(scopeLabel)}</dd></div>` : ""}
          <div><dt>Audit date</dt><dd>${escapeHtml(meta.auditDate || "Not recorded")}</dd></div>
          <div><dt>Tooling</dt><dd>${escapeHtml(meta.toolMode || "Playwright MCP + @playwright/test")}</dd></div>
          <div><dt>Environments</dt><dd>${escapeHtml((meta.environmentsTested || []).join(", ") || "Desktop, 320px reflow, dark, forced-colors, reduced-motion")}</dd></div>
          ${axeCountsText ? `<div><dt>Raw axe-core counts</dt><dd>${escapeHtml(axeCountsText)}</dd></div>` : ""}
        </dl>
      </section>`;

  const ledger = data.criterionLedger || null;
  const ledgerHtml = ledger
    ? `<section aria-labelledby="ledger-heading">
        <h2 id="ledger-heading">Per-criterion ledger</h2>
        <dl class="meta-list">
          <div><dt>● Failed criteria</dt><dd>${escapeHtml((ledger.failed || []).join(", ") || "None observed")}</dd></div>
          <div><dt>● Verified passed (sample only)</dt><dd>${escapeHtml((ledger.verifiedPassed || []).join(", ") || "None recorded")}</dd></div>
          ${
            Array.isArray(ledger.undeterminedGroups) && ledger.undeterminedGroups.length
              ? `<div><dt>◐ / ○ Undetermined (needs human review)</dt><dd><ul>${ledger.undeterminedGroups
                  .map(
                    (g) =>
                      `<li><strong>${escapeHtml(g.reason)}:</strong> ${escapeHtml((g.criteria || []).join(", "))}</li>`,
                  )
                  .join("")}</ul></dd></div>`
              : ""
          }
        </dl>
      </section>`
    : "";

  const clustersHtml = clusterList.length
    ? `<section aria-labelledby="clusters-heading">
        <h2 id="clusters-heading">Probable root-cause clusters</h2>
        <div class="table-wrap" tabindex="0" role="group" aria-labelledby="clusters-heading">
          <table>
            <thead>
              <tr>
                <th scope="col">Shared component / cluster</th>
                <th scope="col">Highest severity</th>
                <th scope="col">Unique findings</th>
                <th scope="col">Affected instances</th>
                <th scope="col">Affected pages</th>
              </tr>
            </thead>
            <tbody>
              ${clusterList
                .map(
                  (c) => `<tr>
                <td>${escapeHtml(c.cluster)}</td>
                <td><span class="badge badge-${c.highestSeverity}">${SEVERITY_LABELS[c.highestSeverity]}</span></td>
                <td>${c.findings}</td>
                <td>${c.instances}</td>
                <td>${escapeHtml([...c.pages].join(", "))}</td>
              </tr>`,
                )
                .join("\n")}
            </tbody>
          </table>
        </div>
      </section>`
    : "";

  const pageRows = pages
    .map((page, pageIndex) => {
      const slug = pageSlugs[pageIndex];
      const c = summarizeFindings([page]);
      const stateText = page.state ? ` — ${page.state}` : "";
      return `<tr>
              <td><a href="pages/${escapeHtml(slug)}.html">${escapeHtml(page.title || slug)}${escapeHtml(stateText)}</a></td>
              <td><code>${escapeHtml(page.url || "")}</code></td>
              <td>${c.total}</td>
              <td>${c.critical}</td>
              <td>${c.serious}</td>
              <td>${c.moderate + c.minor}</td>
              <td><code>${escapeHtml(page.testFile || "")}</code></td>
            </tr>`;
    })
    .join("\n");

  const pagesTableHtml = `<section aria-labelledby="pages-heading">
        <h2 id="pages-heading">Audited pages and states</h2>
        <div class="table-wrap" tabindex="0" role="group" aria-labelledby="pages-heading">
          <table>
            <thead>
              <tr>
                <th scope="col">Page / state</th>
                <th scope="col">URL</th>
                <th scope="col">Total</th>
                <th scope="col">Critical</th>
                <th scope="col">Serious</th>
                <th scope="col">Moderate / Minor</th>
                <th scope="col">Test file</th>
              </tr>
            </thead>
            <tbody>
              ${pageRows || '<tr><td colspan="7">No pages logged.</td></tr>'}
            </tbody>
          </table>
        </div>
      </section>`;

  const reviewItems = Array.isArray(data.needsHumanReview) ? data.needsHumanReview : [];
  const reviewHtml = reviewItems.length
    ? `<section aria-labelledby="review-heading">
        <h2 id="review-heading">Needs human review</h2>
        <ul>
          ${reviewItems
            .map((item) => {
              const href = safeHref(item.criterionUrl);
              const label = href
                ? `<a href="${escapeHtml(href)}">${escapeHtml(item.criterion)}</a>`
                : `<strong>${escapeHtml(item.criterion)}</strong>`;
              return `<li>${label}: ${escapeHtml(item.note)}</li>`;
            })
            .join("\n          ")}
        </ul>
      </section>`
    : "";

  const handoffs = Array.isArray(data.humanAtHandoffs) ? data.humanAtHandoffs : [];
  const atNotes = Array.isArray(data.humanAtNotes) ? data.humanAtNotes : [];
  const atHandoffHtml =
    handoffs.length || atNotes.length
      ? `<section aria-labelledby="at-notes-heading">
        <h2 id="at-notes-heading">○ Human assistive-technology handoff</h2>
        ${
          handoffs.length
            ? `<div class="table-wrap" tabindex="0" role="group" aria-labelledby="at-notes-heading">
          <table>
            <thead>
              <tr>
                <th scope="col">Functional ability</th>
                <th scope="col">Assistive technology</th>
                <th scope="col">Flow exercised</th>
                <th scope="col">What to verify</th>
              </tr>
            </thead>
            <tbody>
              ${handoffs
                .map(
                  (h) => `<tr>
                <td>${escapeHtml(h.ability || "")}</td>
                <td>${escapeHtml(h.assistiveTech || "")}</td>
                <td>${escapeHtml(h.flow || "")}</td>
                <td>${escapeHtml(h.check || "")}</td>
              </tr>`,
                )
                .join("\n")}
            </tbody>
          </table>
        </div>`
            : ""
        }
        ${atNotes.length ? `<ul>${atNotes.map((note) => `<li>${escapeHtml(note)}</li>`).join("\n          ")}</ul>` : ""}
      </section>`
      : "";

  const skipped = Array.isArray(meta.skippedUrls) ? meta.skippedUrls : [];
  const skippedHtml = skipped.length
    ? `<section aria-labelledby="skipped-heading">
        <h2 id="skipped-heading">Skipped URLs</h2>
        <ul>
          ${skipped
            .map((entry) => `<li><code>${escapeHtml(entry.url)}</code> — ${escapeHtml(entry.reason)}</li>`)
            .join("\n          ")}
        </ul>
      </section>`
    : "";

  const indexHtml = renderLayout({
    title: `${isAt ? "Keyboard & Screen-Reader Simulation" : "Automated Accessibility Audit"} — ${siteName}`,
    heading: isAt
      ? `Keyboard & screen-reader simulation: ${siteName}`
      : `Automated accessibility audit: ${siteName}`,
    subtitle: `${standard} · ${counts.total} unique finding${counts.total === 1 ? "" : "s"} across ${pages.length} page${pages.length === 1 ? "" : "s"}`,
    cssHref: "report.css",
    navLinks: indexNav,
    mainHtml: `${noticeHtml}\n${diffHtml}\n${summaryHtml}\n${ledgerHtml}\n${clustersHtml}\n${pagesTableHtml}\n${reviewHtml}\n${atHandoffHtml}\n${skippedHtml}`,
    footerText: `Generated by create-standards-tests. Automated and simulated findings are evidence for human review and testing with disabled users, not conformance certification.`,
  });

  writeFileSync(join(outDir, indexFilename), indexHtml, "utf8");

  // Build individual per-page detail HTML files
  const pagesDir = join(outDir, "pages");
  mkdirSync(pagesDir, { recursive: true });

  for (let pageIndex = 0; pageIndex < pages.length; pageIndex++) {
    const page = pages[pageIndex];
    const slug = pageSlugs[pageIndex];
    const violations = Array.isArray(page.violations) ? [...page.violations] : [];
    violations.sort(
      (a, b) => SEVERITY_ORDER.indexOf(normaliseSeverity(a.severity)) - SEVERITY_ORDER.indexOf(normaliseSeverity(b.severity)),
    );

    const pageNav = [
      { label: `Back to ${isAt ? "simulation" : "automated"} index`, href: `../${indexFilename}`, current: false },
    ];
    if (hasAutomated && isAt) {
      pageNav.push({ label: "Automated standards audit", href: "../index.html", current: false });
    }
    if (hasAssistiveTech && !isAt) {
      pageNav.push({ label: "Keyboard & screen-reader simulation", href: "../assistive-tech.html", current: false });
    }

    const usedCardIds = new Set();
    const cardsHtml = violations.length
      ? violations.map((v, idx) => renderViolationCard(v, idx, "../", usedCardIds)).join("\n")
      : `<p>No ${isAt ? "keyboard or Accessibility Tree" : "automated"} violations were detected on this page/state. Check the index page for criteria that still need human review.</p>`;

    const pageMain = `${noticeHtml}
      <dl class="meta-list">
        <div><dt>URL</dt><dd><code>${escapeHtml(page.url || "")}</code></dd></div>
        ${page.state ? `<div><dt>Tested state</dt><dd>${escapeHtml(page.state)}</dd></div>` : ""}
        <div><dt>Standard</dt><dd>${escapeHtml(standard)}</dd></div>
        ${page.testFile ? `<div><dt>Test suite</dt><dd><code>${escapeHtml(page.testFile)}</code></dd></div>` : ""}
      </dl>
      <section aria-labelledby="violations-heading">
        <h2 id="violations-heading">Violations (${violations.length})</h2>
        ${cardsHtml}
      </section>`;

    const pageHtml = renderLayout({
      title: `${page.title || slug} — ${isAt ? "Keyboard & SR Simulation" : "Automated Audit"}`,
      heading: `${page.title || slug}${page.state ? ` (${page.state})` : ""}`,
      subtitle: `${isAt ? "Keyboard & Accessibility Tree simulation" : "Automated standards audit"} · ${violations.length} violation${violations.length === 1 ? "" : "s"}`,
      cssHref: "../report.css",
      navLinks: pageNav,
      mainHtml: pageMain,
      footerText: `Generated by create-standards-tests. Every violation title matches its replayable Playwright test.`,
    });

    writeFileSync(join(pagesDir, `${slug}.html`), pageHtml, "utf8");
  }
}

// ---------------------------------------------------------------------- main

// Check every input before writing anything, so bad data never leaves half a report.
let automatedData, automatedBaseline, assistiveTechData, assistiveTechBaseline;
try {
  automatedData = opts.automated ? loadJson(opts.automated) : null;
  automatedBaseline = opts.baseline ? loadJson(opts.baseline, { isBaseline: true }) : null;
  assistiveTechData = opts.assistiveTech ? loadJson(opts.assistiveTech) : null;
  assistiveTechBaseline = opts.assistiveTechBaseline
    ? loadJson(opts.assistiveTechBaseline, { isBaseline: true })
    : null;
} catch (error) {
  console.error(error.message);
  process.exit(1);
}

const outDir = resolve(opts.out);
mkdirSync(outDir, { recursive: true });

if (existsSync(defaultCssPath)) {
  copyFileSync(defaultCssPath, join(outDir, "report.css"));
}

if (automatedData) {
  buildRound({
    data: automatedData,
    baselineData: automatedBaseline,
    roundType: "automated",
    hasAutomated: true,
    hasAssistiveTech: Boolean(assistiveTechData),
    outDir,
  });
}

if (assistiveTechData) {
  buildRound({
    data: assistiveTechData,
    baselineData: assistiveTechBaseline,
    roundType: "assistive-tech",
    hasAutomated: Boolean(automatedData),
    hasAssistiveTech: true,
    outDir,
  });
}

console.log(
  `Generated accessibility report in ${outDir}` +
    (automatedData ? " (index.html)" : "") +
    (assistiveTechData ? " (assistive-tech.html)" : ""),
);
