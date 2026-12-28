// Reusable Playwright helpers for locate-access-violations (v1.2), also used by
// the regression tests that create-standards-tests generates.
// Copy into a11y-audit/helpers/a11y-helpers.ts.
// Pin @axe-core/playwright to an exact version in package.json so new rule sets
// arrive only on deliberate upgrades.
import type { Locator, Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { mkdirSync } from "node:fs";
import { dirname } from "node:path";

export type StandardPreset =
  | "wcag22aa"
  | "wcag22a"
  | "wcag22aaa"
  | "wcag21aa"
  | "wcag21a"
  | "wcag21aaa"
  | "section508"
  | "en301549"
  | "en301549-v4"
  | "ada-eaa";

export type EvidenceStatus =
  | "confirmed"
  | "automated-indicator"
  | "human-required"
  | "cant-tell"
  | "test-error";

export type DecisionState =
  | "auto-fixable"
  | "human-confirmation-needed"
  | "cross-role-decision-needed"
  | "user-research-needed"
  | "specialist-review-needed";

// axe-core has no `wcag22a` or `wcag22aaa` tag, so new WCAG 2.2 A and AAA criteria need manual checks.
export const STANDARD_TAGS: Record<StandardPreset, string[]> = {
  wcag22a: ["wcag2a", "wcag21a"],
  wcag22aa: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
  wcag22aaa: ["wcag2a", "wcag2aa", "wcag2aaa", "wcag21a", "wcag21aa", "wcag22aa"],
  wcag21a: ["wcag2a", "wcag21a"],
  wcag21aa: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
  wcag21aaa: ["wcag2a", "wcag2aa", "wcag2aaa", "wcag21a", "wcag21aa"],
  section508: ["section508", "wcag2a", "wcag2aa"],
  // v3.2.1 maps to WCAG 2.1 AA. v4.1.1 (September 2026) maps to WCAG 2.2 AA.
  en301549: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
  "en301549-v4": ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
  "ada-eaa": ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
};

/**
 * Verifies the page actually loaded the expected route and rendered application-owned
 * content before scanning — prevents blank, error, skeleton, or redirected login pages
 * from silently passing axe-core with zero violations.
 */
export async function assertPageReadyForAudit(
  page: Page,
  options: { expectedUrl?: RegExp | string; readySelector?: string; timeoutMs?: number } = {},
): Promise<void> {
  const timeout = options.timeoutMs ?? 10000;
  await page.waitForLoadState("domcontentloaded", { timeout });
  if (options.expectedUrl) {
    const current = page.url();
    const matches =
      typeof options.expectedUrl === "string"
        ? current.includes(options.expectedUrl)
        : options.expectedUrl.test(current);
    if (!matches) {
      throw new Error(`Audit readiness failed: expected URL matching ${options.expectedUrl}, got ${current}`);
    }
  }
  if (options.readySelector) {
    await page.locator(options.readySelector).first().waitFor({ state: "visible", timeout });
  }
}

/**
 * Runs axe-core for a standard's tags or for named rules. Throws when nothing was tested,
 * so an empty page or bad filter is a test error rather than a pass. Call
 * `assertPageReadyForAudit()` first: a named rule also passes on a blank page.
 */
export async function runAxeForRule(
  page: Page,
  options: {
    standard?: StandardPreset;
    rules?: string[];
    include?: string;
    exclude?: string[];
    includeBestPractice?: boolean;
  } = {},
) {
  const tags = [...STANDARD_TAGS[options.standard ?? "wcag22aa"]];
  if (options.includeBestPractice) tags.push("best-practice");

  let builder = new AxeBuilder({ page });
  if (options.include) builder = builder.include(options.include);
  for (const selector of options.exclude ?? []) {
    builder = builder.exclude(selector);
  }
  if (options.rules?.length) {
    builder = builder.withRules(options.rules);
  } else {
    builder = builder.withTags(tags);
  }
  const results = await builder.analyze();
  const counts = summarizeAxeCounts(results);
  // A named rule that no longer applies is a fixed barrier (for example, the bad
  // `aria-hidden` was removed), so it must pass. In a full scan it means nothing was tested.
  const evaluated =
    counts.violations + counts.passes + counts.incomplete + (options.rules?.length ? counts.inapplicable : 0);
  if (evaluated === 0) {
    throw new Error(
      "axe-core evaluated 0 rules (possible invalid tag/rule filter or empty document). Treating as test-error, not pass.",
    );
  }
  return results;
}

/**
 * Returns sorted unique violating rule IDs — useful for asserting an exact known-gap
 * baseline on third-party embeds you cannot edit so new violations or fixes surface immediately.
 */
export function getViolatingRuleIds(
  results: Awaited<ReturnType<typeof runAxeForRule>>,
): string[] {
  return [...new Set((results.violations ?? []).map((v) => v.id))].sort();
}

/**
 * Preserves raw axe-core outcome counts so tool evidence is never silently dropped.
 */
export function summarizeAxeCounts(
  results: Awaited<ReturnType<typeof runAxeForRule>>,
): { violations: number; incomplete: number; passes: number; inapplicable: number } {
  return {
    violations: results.violations?.length ?? 0,
    incomplete: results.incomplete?.length ?? 0,
    passes: results.passes?.length ?? 0,
    inapplicable: results.inapplicable?.length ?? 0,
  };
}

/**
 * Converts axe-core `incomplete` items (such as contrast over gradients/images or
 * indeterminate ARIA) into structured `needsHumanReview` entries instead of dropping them.
 */
export function extractIncompleteForReview(
  results: Awaited<ReturnType<typeof runAxeForRule>>,
): Array<{ criterion: string; criterionUrl: string; note: string }> {
  return (results.incomplete ?? []).map((item) => {
    const selectors = item.nodes
      .slice(0, 3)
      .map((n) => n.target.join(" "))
      .join(", ");
    const suffix = item.nodes.length > 3 ? ` (+${item.nodes.length - 3} more)` : "";
    return {
      criterion: `axe:${item.id}`,
      criterionUrl: item.helpUrl,
      note: `${item.help} — verify manually on: ${selectors}${suffix}`,
    };
  });
}

/**
 * Waits for document fonts and layout dimensions to remain stable for a quiet period
 * before running behavioral checks (reduces flakiness from late font swaps/animations).
 */
export async function waitForLayoutStability(
  page: Page,
  options: { quietMs?: number; timeoutMs?: number } = {},
): Promise<{ stabilized: boolean }> {
  const quietMs = options.quietMs ?? 250;
  const timeoutMs = options.timeoutMs ?? 4000;

  const stabilized = await page.evaluate(
    async ({ quiet, timeout }) => {
      try {
        await document.fonts?.ready;
      } catch {
        // Ignore font readiness errors on restricted contexts.
      }
      const start = performance.now();
      let lastW = document.documentElement.scrollWidth;
      let lastH = document.documentElement.scrollHeight;
      let quietSince = performance.now();

      while (performance.now() - start < timeout) {
        await new Promise((r) => setTimeout(r, 50));
        const w = document.documentElement.scrollWidth;
        const h = document.documentElement.scrollHeight;
        if (w !== lastW || h !== lastH) {
          lastW = w;
          lastH = h;
          quietSince = performance.now();
        } else if (performance.now() - quietSince >= quiet) {
          return true;
        }
      }
      return false;
    },
    { quiet: quietMs, timeout: timeoutMs },
  );

  return { stabilized };
}

/**
 * Resolves the deepest focused element, traversing open shadow roots.
 */
export async function getDeepActiveElementInfo(page: Page): Promise<{
  selector: string;
  tagName: string;
  inShadowDom: boolean;
  isBody: boolean;
  rect: { x: number; y: number; width: number; height: number } | null;
}> {
  return page.evaluate(() => {
    let el: Element | null = document.activeElement;
    let inShadowDom = false;
    while (el && el.shadowRoot && el.shadowRoot.activeElement) {
      el = el.shadowRoot.activeElement;
      inShadowDom = true;
    }
    if (!el || el === document.body || el === document.documentElement) {
      return {
        selector: "body",
        tagName: "body",
        inShadowDom: false,
        isBody: true,
        rect: null,
      };
    }
    const r = el.getBoundingClientRect();
    const selector = el.id
      ? `#${el.id}`
      : `${el.tagName.toLowerCase()}${el.className && typeof el.className === "string" ? "." + el.className.trim().split(/\s+/).slice(0, 2).join(".") : ""}`;
    return {
      selector,
      tagName: el.tagName.toLowerCase(),
      inShadowDom,
      isBody: false,
      rect: { x: r.x, y: r.y, width: r.width, height: r.height },
    };
  });
}

/**
 * Checks whether the page overflows horizontally at 320px width (WCAG 1.4.10 Reflow).
 * Kept for concise assertions; use `checkReflowRisk()` for RTL-safe scroll delta + verdict.
 */
export async function getHorizontalOverflowPx(page: Page): Promise<number> {
  const result = await checkReflowRisk(page);
  return result.overflowPx;
}

/**
 * Behavioral Reflow risk check (WCAG 1.4.10) with layout stabilization and RTL-safe
 * horizontal scroll magnitude verification. Returns an indicator verdict because
 * automation cannot decide whether an SC 1.4.10 2D-layout exception applies.
 */
export async function checkReflowRisk(page: Page): Promise<{
  verdict: "no-overflow-detected" | "potential-reflow-barrier" | "cant-tell";
  evidenceStatus: EvidenceStatus;
  overflowPx: number;
  scrolledPx: number;
}> {
  const { stabilized } = await waitForLayoutStability(page);
  if (!stabilized) {
    return {
      verdict: "cant-tell",
      evidenceStatus: "cant-tell",
      overflowPx: 0,
      scrolledPx: 0,
    };
  }

  const metrics = await page.evaluate(() => {
    const doc = document.documentElement;
    const overflowPx = Math.max(0, Math.ceil(doc.scrollWidth - window.innerWidth));
    const before = window.scrollX;
    const dir = window.getComputedStyle(doc).direction;
    window.scrollBy(dir === "rtl" ? -200 : 200, 0);
    const after = window.scrollX;
    const scrolledPx = Math.round(Math.abs(after - before));
    window.scrollTo(before, window.scrollY);
    return { overflowPx, scrolledPx };
  });

  const hasOverflow = metrics.overflowPx > 0 || metrics.scrolledPx > 0;
  return {
    verdict: hasOverflow ? "potential-reflow-barrier" : "no-overflow-detected",
    evidenceStatus: hasOverflow ? "automated-indicator" : "confirmed",
    overflowPx: metrics.overflowPx,
    scrolledPx: metrics.scrolledPx,
  };
}

/**
 * Behavioral Focus Visible check (WCAG 2.4.7 AA) using real Tab navigation and
 * region-scoped focused vs. unfocused screenshot comparison (walking open shadow roots).
 * Uses `animations: "disabled"` to avoid false diffs from running animations, skips
 * blurring inside expanded menus/listboxes to avoid collapsing widgets mid-walk, and
 * marks both outcomes as `automated-indicator` because a pixel change does not prove
 * 3:1 focus contrast (1.4.11) or focus size (2.4.13), and no pixel change can occur
 * when focus styling lives outside the clipped region or relies on JS focus state.
 */
export async function checkFocusVisibleRegionDiff(
  page: Page,
  options: { maxStops?: number; padding?: number } = {},
): Promise<
  Array<{
    stop: number;
    selector: string;
    verdict: "visible-change-detected" | "no-visible-change-detected" | "cant-tell";
    evidenceStatus: EvidenceStatus;
  }>
> {
  const maxStops = options.maxStops ?? 15;
  const padding = options.padding ?? 12;
  const results: Array<{
    stop: number;
    selector: string;
    verdict: "visible-change-detected" | "no-visible-change-detected" | "cant-tell";
    evidenceStatus: EvidenceStatus;
  }> = [];

  const { stabilized } = await waitForLayoutStability(page);
  if (!stabilized) {
    return [
      {
        stop: 0,
        selector: "document",
        verdict: "cant-tell",
        evidenceStatus: "cant-tell",
      },
    ];
  }

  const vp = page.viewportSize() ?? { width: 1280, height: 800 };

  for (let stop = 1; stop <= maxStops; stop++) {
    await page.keyboard.press("Tab");
    const info = await getDeepActiveElementInfo(page);
    if (info.isBody || !info.rect || info.rect.width === 0 || info.rect.height === 0) {
      results.push({
        stop,
        selector: info.selector,
        verdict: "cant-tell",
        evidenceStatus: "cant-tell",
      });
      continue;
    }

    const clipX = Math.max(0, Math.floor(info.rect.x - padding));
    const clipY = Math.max(0, Math.floor(info.rect.y - padding));
    const clipW = Math.min(vp.width - clipX, Math.ceil(info.rect.width + padding * 2));
    const clipH = Math.min(vp.height - clipY, Math.ceil(info.rect.height + padding * 2));
    if (clipW <= 0 || clipH <= 0) {
      results.push({
        stop,
        selector: info.selector,
        verdict: "cant-tell",
        evidenceStatus: "cant-tell",
      });
      continue;
    }

    // Avoid blurring elements inside expanded menus/listboxes/comboboxes, which can
    // dismiss the open widget and disrupt the remaining Tab walk.
    const unsafeToBlur = await page.evaluate(() => {
      let el: Element | null = document.activeElement;
      while (el && el.shadowRoot && el.shadowRoot.activeElement) {
        el = el.shadowRoot.activeElement;
      }
      if (!el) return true;
      return Boolean(
        el.closest('[role="menu"], [role="listbox"], [role="combobox"], [aria-expanded="true"]'),
      );
    });
    if (unsafeToBlur) {
      results.push({
        stop,
        selector: info.selector,
        verdict: "cant-tell",
        evidenceStatus: "cant-tell",
      });
      continue;
    }

    const clip = { x: clipX, y: clipY, width: clipW, height: clipH };
    const focusedPng = await page.screenshot({ clip, animations: "disabled" });

    // Blur temporarily to capture unfocused reference of the exact same region, then restore focus.
    const restored = await page.evaluate(() => {
      let el: Element | null = document.activeElement;
      while (el && el.shadowRoot && el.shadowRoot.activeElement) {
        el = el.shadowRoot.activeElement;
      }
      if (!(el instanceof HTMLElement)) return false;
      (window as unknown as Record<string, unknown>).__a11yPrevFocused = el;
      el.blur();
      return true;
    });

    if (!restored) {
      results.push({
        stop,
        selector: info.selector,
        verdict: "cant-tell",
        evidenceStatus: "cant-tell",
      });
      continue;
    }

    const unfocusedPng = await page.screenshot({ clip, animations: "disabled" });

    await page.evaluate(() => {
      const prev = (window as unknown as Record<string, unknown>).__a11yPrevFocused as
        | HTMLElement
        | undefined;
      prev?.focus({ preventScroll: true });
      delete (window as unknown as Record<string, unknown>).__a11yPrevFocused;
    });

    const changed = Buffer.compare(focusedPng, unfocusedPng) !== 0;
    results.push({
      stop,
      selector: info.selector,
      verdict: changed ? "visible-change-detected" : "no-visible-change-detected",
      evidenceStatus: "automated-indicator",
    });
  }

  return results;
}

/**
 * Checks for active CSS animations or transitions when reduced motion is requested (WCAG 2.3.3).
 */
export async function findActiveAnimations(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const running = document.getAnimations?.() ?? [];
    return running
      .filter((anim) => {
        if (anim.playState !== "running") return false;
        const timing = anim.effect?.getComputedTiming?.();
        const duration = typeof timing?.duration === "number" ? timing.duration : 0;
        const iterations = timing?.iterations ?? 1;
        return duration > 50 || iterations === Infinity;
      })
      .map((anim) => {
        const target = (anim.effect as KeyframeEffect | null)?.target as Element | null;
        if (!target) return "unknown-element";
        return target.id
          ? `#${target.id}`
          : `${target.tagName.toLowerCase()}${target.className ? "." + String(target.className).trim().split(/\s+/).slice(0, 2).join(".") : ""}`;
      });
  });
}

/**
 * Detects text, email, and password inputs that block pasting via `paste` event
 * `preventDefault()` (WCAG 3.3.8 Accessible Authentication). Fields that cancel the
 * event but read the clipboard, such as one-time-code inputs that insert the text
 * themselves, are not reported. No text is pasted, so nothing is filled in or submitted.
 */
export async function findPasteBlockingInputs(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const blocked: string[] = [];
    const selector =
      'input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="file"]):not([type="range"]):not([type="color"]):not([disabled]):not([readonly]), textarea:not([disabled]):not([readonly])';

    document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(selector).forEach((el) => {
      const style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden") return;

      let readsClipboard = false;
      const read = <T>(value: T): T => {
        readsClipboard = true;
        return value;
      };
      const event = new Event("paste", { bubbles: true, cancelable: true });
      Object.defineProperty(event, "clipboardData", {
        value: {
          getData: () => read(""),
          get items() {
            return read([]);
          },
          get files() {
            return read([]);
          },
          get types() {
            return read(["text/plain"]);
          },
        },
      });
      el.dispatchEvent(event);
      if (event.defaultPrevented && !readsClipboard) {
        const tag = el.tagName.toLowerCase();
        blocked.push(
          el.id
            ? `#${CSS.escape(el.id)}`
            : el.name
              ? `${tag}[name="${CSS.escape(el.name)}"]`
              : tag === "input"
                ? `input[type="${el.getAttribute("type") || "text"}"]`
                : tag,
        );
      }
    });
    return blocked;
  });
}

/**
 * Detects interactive controls (including labelled form controls) where an explicit
 * `aria-label` or `aria-labelledby` drops or reorders visible label text, breaking
 * speech recognition / voice control commands (WCAG 2.5.3 Label in Name).
 * Excludes visually hidden (`.sr-only`) text, icon ligatures, and control values.
 */
export async function findLabelInNameMismatches(
  page: Page,
): Promise<Array<{ selector: string; visibleText: string; accessibleName: string }>> {
  return page.evaluate(() => {
    const norm = (s: string) =>
      s
        .toLowerCase()
        .replace(/[^\p{L}\p{N}\s]/gu, " ")
        .replace(/\s+/g, " ")
        .trim();

    const isVisuallyHidden = (el: Element): boolean => {
      const style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden" || style.opacity === "0") {
        return true;
      }
      const rect = el.getBoundingClientRect();
      return (
        rect.width <= 1 && rect.height <= 1 && (style.overflow === "hidden" || style.clipPath !== "none")
      );
    };

    // Not visible label text: icon ligatures, and the values of controls inside a label.
    // Glyph icon fonts need no special case, because norm() drops private-use characters.
    const NOT_LABEL_TEXT =
      '[aria-hidden="true"], [class*="material-icons"], [class*="material-symbols"], select, textarea, script, style';

    const extractVisibleText = (root: Element): string => {
      let text = "";
      const walk = (node: Node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          text += node.textContent ?? "";
        } else if (node instanceof Element) {
          if (isVisuallyHidden(node) || (node !== root && node.matches(NOT_LABEL_TEXT))) return;
          // Inline elements join their neighbours, as in "<u>S</u>ave". Other boxes separate words.
          const gap = window.getComputedStyle(node).display === "inline" && node.tagName !== "BR" ? "" : " ";
          text += gap;
          node.childNodes.forEach(walk);
          text += gap;
        }
      };
      walk(root);
      return text.replace(/\s+/g, " ").trim();
    };

    const getVisibleControlLabel = (el: HTMLElement): string => {
      if (el instanceof HTMLInputElement && ["submit", "button", "reset"].includes(el.type)) {
        return el.value;
      }
      if (
        el instanceof HTMLInputElement ||
        el instanceof HTMLSelectElement ||
        el instanceof HTMLTextAreaElement
      ) {
        return Array.from(el.labels ?? [], extractVisibleText).join(" ");
      }
      // The text inside a combobox is its current value, not its label.
      if (el.getAttribute("role") === "combobox") return "";
      return extractVisibleText(el);
    };

    const buildSafeSelector = (el: HTMLElement): string => {
      if (el.id) return `#${CSS.escape(el.id)}`;
      const tag = el.tagName.toLowerCase();
      const nameAttr = el.getAttribute("name");
      if (nameAttr) return `${tag}[name="${CSS.escape(nameAttr)}"]`;
      const ariaLabel = el.getAttribute("aria-label");
      if (ariaLabel) {
        const prefix = ariaLabel.slice(0, 32).replace(/["\\]/g, "\\$&");
        return ariaLabel.length > 32
          ? `${tag}[aria-label^="${prefix}"]`
          : `${tag}[aria-label="${prefix}"]`;
      }
      const role = el.getAttribute("role");
      return role ? `${tag}[role="${CSS.escape(role)}"]` : tag;
    };

    const mismatches: Array<{ selector: string; visibleText: string; accessibleName: string }> = [];
    const controls = document.querySelectorAll<HTMLElement>(
      'a[href], button, input:not([type="hidden"]), select, textarea, [role="button"], [role="link"], [role="menuitem"], [role="tab"], [role="checkbox"], [role="radio"], [role="switch"], [role="combobox"], summary',
    );

    controls.forEach((el) => {
      // Custom checkboxes and radios are often visually hidden while their label is visible,
      // so visibility is judged on the label text, not the control.
      if (el.closest('[aria-hidden="true"], [inert]') || !el.getClientRects().length) return;
      if (window.getComputedStyle(el).visibility === "hidden") return;

      const rawVisible = getVisibleControlLabel(el).trim();
      const visibleText = norm(rawVisible);
      if (visibleText.length < 2) return;

      let explicitName = "";
      const labelledBy = el.getAttribute("aria-labelledby");
      if (labelledBy) {
        explicitName = labelledBy
          .split(/\s+/)
          .map((id) => document.getElementById(id)?.textContent || "")
          .join(" ");
      } else if (el.hasAttribute("aria-label")) {
        explicitName = el.getAttribute("aria-label") || "";
      }
      if (!explicitName.trim()) return;

      const normName = norm(explicitName);
      if (!normName.includes(visibleText)) {
        mismatches.push({
          selector: buildSafeSelector(el),
          visibleText: rawVisible,
          accessibleName: explicitName.trim(),
        });
      }
    });
    return mismatches;
  });
}

/**
 * Checks visible interactive targets against WCAG 2.5.8 (24x24 AA) or WCAG 2.5.5 (44x44 AAA),
 * skipping inline links inside running prose paragraphs and hidden/inert subtrees.
 * When `allowSpacingException` is true (default for AA), checks the full WCAG 2.5.8 rule:
 * an undersized target's 24px-diameter circle must not intersect either another target's
 * bounding box OR the 24px-diameter circle of another undersized target.
 */
export async function findUndersizedTargets(
  page: Page,
  options: { minPx?: number; allowSpacingException?: boolean } = {},
): Promise<Array<{ selector: string; label: string; width: number; height: number }>> {
  const minPx = options.minPx ?? 24;
  const allowSpacingException = options.allowSpacingException ?? minPx <= 24;

  return page.evaluate(
    ({ minSize, useSpacingException }) => {
      const cssSelector = (el: Element): string => {
        if (el.id) return `#${CSS.escape(el.id)}`;
        const tag = el.tagName.toLowerCase();
        const nameAttr = el.getAttribute("name");
        if (nameAttr) return `${tag}[name="${CSS.escape(nameAttr)}"]`;
        const ariaLabel = el.getAttribute("aria-label");
        if (ariaLabel) {
          const escaped = ariaLabel.slice(0, 32).replace(/["\\]/g, "\\$&");
          return ariaLabel.length > 32
            ? `${tag}[aria-label^="${escaped}"]`
            : `${tag}[aria-label="${escaped}"]`;
        }
        const classes =
          typeof el.className === "string"
            ? el.className
                .trim()
                .split(/\s+/)
                .filter(Boolean)
                .slice(0, 2)
                .map((c) => `.${CSS.escape(c)}`)
                .join("")
            : "";
        return `${tag}${classes}`;
      };

      const labelOf = (el: Element): string =>
        (el.getAttribute("aria-label") || el.textContent?.trim() || "").slice(0, 48);

      const isInlineInProse = (el: Element): boolean => {
        if (el.tagName.toLowerCase() !== "a") return false;
        const style = window.getComputedStyle(el);
        if (style.display !== "inline") return false;
        const parent = el.closest("p, li, dd, blockquote");
        if (!parent) return false;
        const parentText = parent.textContent?.trim() ?? "";
        const linkText = el.textContent?.trim() ?? "";
        return parentText.length > linkText.length + 12;
      };

      const controls = Array.from(
        document.querySelectorAll(
          'a[href], button:not([disabled]), input:not([type="hidden"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), summary, [role="button"], [role="link"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"]',
        ),
      )
        .map((el) => {
          const rect = el.getBoundingClientRect();
          const undersized = rect.width < minSize || rect.height < minSize;
          return { el, rect, undersized };
        })
        .filter(({ el, rect }) => {
          if (el.closest('[aria-hidden="true"], [inert]')) return false;
          const style = window.getComputedStyle(el);
          return (
            style.display !== "none" &&
            style.visibility !== "hidden" &&
            rect.width > 0 &&
            rect.height > 0 &&
            !isInlineInProse(el)
          );
        });

      const failures: Array<{ selector: string; label: string; width: number; height: number }> = [];
      for (const item of controls) {
        if (!item.undersized) continue;
        const w = Math.round(item.rect.width);
        const h = Math.round(item.rect.height);

        if (useSpacingException) {
          const cx = item.rect.left + item.rect.width / 2;
          const cy = item.rect.top + item.rect.height / 2;
          const radius = minSize / 2;
          const overlapsNeighbour = controls.some((other) => {
            if (other.el === item.el) return false;
            // 1. Does item's 24px circle intersect other's bounding box?
            const nearestX = Math.max(other.rect.left, Math.min(cx, other.rect.right));
            const nearestY = Math.max(other.rect.top, Math.min(cy, other.rect.bottom));
            if (Math.hypot(cx - nearestX, cy - nearestY) < radius) return true;
            // 2. If other is also undersized, do the two 24px circles intersect?
            if (other.undersized) {
              const ox = other.rect.left + other.rect.width / 2;
              const oy = other.rect.top + other.rect.height / 2;
              if (Math.hypot(cx - ox, cy - oy) < minSize) return true;
            }
            return false;
          });
          if (!overlapsNeighbour) continue;
        }

        failures.push({ selector: cssSelector(item.el), label: labelOf(item.el), width: w, height: h });
      }
      return failures;
    },
    { minSize: minPx, useSpacingException: allowSpacingException },
  );
}

type ClippedText = { selector: string; overflowX: number; overflowY: number };

/**
 * Applies CSS, compares the page before and after, then removes the CSS. Reports text
 * containers that clip only once the CSS applies, and lists those that clipped already
 * (such as carousels) separately. Skips screen-reader-only text. Uses a constructed
 * stylesheet, because a strict Content-Security-Policy blocks injected <style> elements.
 */
async function measureTextUnderCss(
  page: Page,
  options: { css?: string; rootScalePercent?: number },
): Promise<{
  clipped: ClippedText[];
  alreadyClipped: string[];
  unscaledText: string[];
  bodyRatio: number;
}> {
  return page.evaluate(({ css = "", rootScalePercent }) => {
    const root = document.documentElement;
    const fontPx = (el: Element) => parseFloat(window.getComputedStyle(el).fontSize) || 16;
    const describe = (el: Element) => {
      if (el.id) return `#${CSS.escape(el.id)}`;
      const classes = Array.from(el.classList).slice(0, 2).map((name) => `.${CSS.escape(name)}`);
      return el.tagName.toLowerCase() + classes.join("");
    };

    const isHidden = (el: HTMLElement): boolean => {
      for (let node: HTMLElement | null = el; node; node = node.parentElement) {
        const style = window.getComputedStyle(node);
        if (style.display === "none" || style.visibility === "hidden") return true;
        if (style.clipPath === "inset(50%)" || style.clipPath === "inset(100%)") return true;
        if (style.position === "absolute" && /^rect\((?:0px|1px)(?:,? (?:0px|1px)){3}\)$/.test(style.clip)) return true;
        const clips = style.overflowX !== "visible" || style.overflowY !== "visible";
        if (clips && node !== document.body && node !== root && (node.clientWidth <= 1 || node.clientHeight <= 1)) {
          return true;
        }
      }
      return false;
    };

    const overflowOf = (el: HTMLElement) => {
      const style = window.getComputedStyle(el);
      const clips = (value: string) => value === "hidden" || value === "clip";
      return {
        x: clips(style.overflowX) ? Math.max(0, Math.ceil(el.scrollWidth - el.clientWidth)) : 0,
        y: clips(style.overflowY) ? Math.max(0, Math.ceil(el.scrollHeight - el.clientHeight)) : 0,
      };
    };

    const before = Array.from(document.querySelectorAll<HTMLElement>("body *"))
      .filter((el) => el.textContent?.trim() && !el.matches("script, style, noscript, template") && !isHidden(el))
      .map((el) => ({
        el,
        overflow: overflowOf(el),
        fontPx: fontPx(el),
        ownsText: Array.from(el.childNodes).some((n) => n.nodeType === Node.TEXT_NODE && n.nodeValue?.trim()),
      }));
    const bodyPx = fontPx(document.body);

    // Scale from the computed root size: "font-size: 200%" would ignore a 62.5% root.
    const rootRule = rootScalePercent
      ? `html { font-size: ${(fontPx(root) * rootScalePercent) / 100}px !important; }`
      : "";
    const sheet = new CSSStyleSheet();
    sheet.replaceSync(`*, *::before, *::after { transition: none !important; } ${rootRule} ${css}`);
    const previousSheets = [...document.adoptedStyleSheets];
    document.adoptedStyleSheets = [...previousSheets, sheet];

    try {
      const clipped: Array<{ selector: string; overflowX: number; overflowY: number }> = [];
      const alreadyClipped: string[] = [];
      const unscaledText = new Set<string>();
      const minRatio = rootScalePercent ? Math.max(1.2, (rootScalePercent / 100) * 0.75) : 0;

      for (const item of before) {
        if (rootScalePercent && item.ownsText && fontPx(item.el) / item.fontPx < minRatio) {
          unscaledText.add(describe(item.el));
        }
        if (item.overflow.x > 4 || item.overflow.y > 4) {
          alreadyClipped.push(describe(item.el));
          continue;
        }
        const now = overflowOf(item.el);
        if (now.x > 4 || now.y > 4) {
          clipped.push({ selector: describe(item.el), overflowX: now.x, overflowY: now.y });
        }
      }
      return {
        clipped,
        alreadyClipped,
        unscaledText: [...unscaledText],
        bodyRatio: Number((fontPx(document.body) / bodyPx).toFixed(2)),
      };
    } finally {
      document.adoptedStyleSheets = previousSheets;
    }
  }, options);
}

/**
 * Behavioral WCAG 1.4.4 Resize Text check: doubles the root font size and reports text
 * that becomes clipped. Text sized in fixed `px` does not respond, so when any is found
 * (`unscaledText`) and nothing clipped, the verdict is `cant-tell`: check browser zoom by
 * hand. `alreadyClipped` lists containers that hid content before the resize. A clean
 * result is an `automated-indicator`, not proof that 1.4.4 passes.
 */
export async function checkResizeTextRisk(
  page: Page,
  scalePercent = 200,
): Promise<{
  verdict: "clipped" | "no-clipping-detected" | "cant-tell";
  evidenceStatus: EvidenceStatus;
  scaledRatio: number;
  clipped: ClippedText[];
  alreadyClipped: string[];
  unscaledText: string[];
}> {
  const { bodyRatio, ...result } = await measureTextUnderCss(page, { rootScalePercent: scalePercent });
  const verdict = result.clipped.length
    ? "clipped"
    : result.unscaledText.length
      ? "cant-tell"
      : "no-clipping-detected";
  return {
    verdict,
    evidenceStatus: verdict === "cant-tell" ? "cant-tell" : "automated-indicator",
    scaledRatio: bodyRatio,
    ...result,
  };
}

/**
 * Returns only the text that `checkResizeTextRisk()` found clipped. An empty list can also
 * mean `cant-tell`, so use `checkResizeTextRisk()` when discovering issues.
 */
export async function findResizeTextClipping(page: Page, scalePercent = 200): Promise<ClippedText[]> {
  return (await checkResizeTextRisk(page, scalePercent)).clipped;
}

/**
 * Temporarily applies WCAG 1.4.12 Text Spacing overrides and reports visible containers
 * whose text becomes clipped by them.
 */
export async function findTextSpacingClipping(page: Page): Promise<ClippedText[]> {
  const { clipped } = await measureTextUnderCss(page, {
    css: `
      * {
        line-height: 1.5 !important;
        letter-spacing: 0.12em !important;
        word-spacing: 0.16em !important;
      }
      p { margin-bottom: 2em !important; }
    `,
  });
  return clipped;
}

/**
 * Checks whether the currently focused element (walking open shadow roots) is obscured
 * by a fixed/sticky overlay by sampling its center and four inset corners.
 * Distinguishes `fully-obscured` (WCAG 2.4.11 AA) from `partially-obscured` (WCAG 2.4.12 AAA).
 * Points outside the viewport are not sampled; `off-screen` means none were inside it.
 */
export async function checkFocusedElementObscuration(page: Page): Promise<{
  state: "none" | "partially-obscured" | "fully-obscured" | "off-screen";
  coveredPoints: number;
  totalPoints: number;
}> {
  return page.evaluate(() => {
    let el: Element | null = document.activeElement;
    while (el && el.shadowRoot && el.shadowRoot.activeElement) {
      el = el.shadowRoot.activeElement;
    }
    if (!el || el === document.body) {
      return { state: "none", coveredPoints: 0, totalPoints: 0 };
    }
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) {
      return { state: "fully-obscured", coveredPoints: 5, totalPoints: 5 };
    }

    // elementFromPoint() stops at a shadow host, and contains() stops at a shadow root.
    const topElementAt = (x: number, y: number): Element | null => {
      let top = document.elementFromPoint(x, y);
      while (top?.shadowRoot) {
        const inner = top.shadowRoot.elementFromPoint(x, y);
        if (!inner || inner === top) break;
        top = inner;
      }
      return top;
    };
    const contains = (ancestor: Element, node: Element): boolean => {
      for (let current: Node | null = node; current; ) {
        if (current === ancestor) return true;
        current =
          (current as Element).assignedSlot ??
          current.parentNode ??
          (current instanceof ShadowRoot ? current.host : null);
      }
      return false;
    };
    const ownLabels: Element[] = Array.from((el as HTMLInputElement).labels ?? []);

    const insetX = Math.min(2, rect.width / 4);
    const insetY = Math.min(2, rect.height / 4);
    const points = [
      [rect.left + rect.width / 2, rect.top + rect.height / 2],
      [rect.left + insetX, rect.top + insetY],
      [rect.right - insetX, rect.top + insetY],
      [rect.left + insetX, rect.bottom - insetY],
      [rect.right - insetX, rect.bottom - insetY],
    ].filter(([x, y]) => x >= 0 && y >= 0 && x < window.innerWidth && y < window.innerHeight);
    if (points.length === 0) return { state: "off-screen", coveredPoints: 0, totalPoints: 0 };

    let coveredPoints = 0;
    for (const [x, y] of points) {
      const top = topElementAt(x, y);
      if (!top || contains(el, top) || contains(top, el)) continue;
      if (ownLabels.some((label) => contains(label, top))) continue;
      coveredPoints++;
    }
    const state =
      coveredPoints === 0
        ? "none"
        : coveredPoints === points.length
          ? "fully-obscured"
          : "partially-obscured";
    return { state, coveredPoints, totalPoints: points.length };
  });
}

/**
 * Convenience boolean wrapper over `checkFocusedElementObscuration()`: returns true if
 * the focused element is partially or fully obscured, or off-screen.
 */
export async function isFocusedElementObscured(page: Page): Promise<boolean> {
  const res = await checkFocusedElementObscuration(page);
  return res.state !== "none";
}

/**
 * Activates an internal navigation control with the keyboard and verifies whether SPA
 * route transitions update `document.title` and manage focus (WCAG 2.4.2 & 2.4.3).
 */
export async function checkSpaRouteTransition(
  page: Page,
  trigger: Locator,
): Promise<{
  urlChanged: boolean;
  titleChanged: boolean;
  previousTitle: string;
  nextTitle: string;
  activeElementAfter: string;
  focusStayedOnBody: boolean;
}> {
  const previousUrl = page.url();
  const previousTitle = await page.title();

  await trigger.focus();
  await page.keyboard.press("Enter");
  await page.waitForTimeout(300);

  const nextUrl = page.url();
  const nextTitle = await page.title();
  const focusInfo = await getDeepActiveElementInfo(page);

  return {
    urlChanged: nextUrl !== previousUrl,
    titleChanged: nextTitle !== previousTitle,
    previousTitle,
    nextTitle,
    activeElementAfter: focusInfo.selector,
    focusStayedOnBody: focusInfo.isBody,
  };
}

/**
 * Measures unexpected layout shifts (CLS without recent user input) over a short window
 * to flag visual instability affecting low-vision, magnifier, cognitive, and motor users.
 */
export async function measureLayoutShift(
  page: Page,
  windowMs = 1500,
): Promise<{ cls: number; entries: number }> {
  return page.evaluate(
    (ms) =>
      new Promise<{ cls: number; entries: number }>((resolve) => {
        let cls = 0;
        let entries = 0;
        if (typeof PerformanceObserver === "undefined") {
          resolve({ cls: 0, entries: 0 });
          return;
        }
        const observer = new PerformanceObserver((list) => {
          for (const entry of list.getEntries() as Array<
            PerformanceEntry & { hadRecentInput?: boolean; value?: number }
          >) {
            if (!entry.hadRecentInput && typeof entry.value === "number") {
              cls += entry.value;
              entries += 1;
            }
          }
        });
        try {
          observer.observe({ type: "layout-shift", buffered: true });
        } catch {
          resolve({ cls: 0, entries: 0 });
          return;
        }
        setTimeout(() => {
          observer.disconnect();
          resolve({ cls: Number(cls.toFixed(4)), entries });
        }, ms);
      }),
    windowMs,
  );
}

/**
 * Detects visible <img> elements that finished loading with zero natural width (broken images).
 */
export async function findBrokenImages(
  page: Page,
): Promise<Array<{ src: string; alt: string }>> {
  return page.evaluate(() => {
    const broken: Array<{ src: string; alt: string }> = [];
    document.querySelectorAll<HTMLImageElement>("img").forEach((img) => {
      const style = window.getComputedStyle(img);
      if (style.display === "none" || style.visibility === "hidden") return;
      if (img.complete && img.naturalWidth === 0) {
        broken.push({
          src: img.currentSrc || img.getAttribute("src") || "(missing src)",
          alt: img.getAttribute("alt") ?? "(missing alt)",
        });
      }
    });
    return broken;
  });
}

/**
 * Collects uncaught runtime page errors and console errors during audit interactions.
 */
export function attachConsoleErrorCollector(page: Page): () => string[] {
  const errors: string[] = [];
  page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));
  page.on("console", (msg) => {
    if (msg.type() === "error") errors.push(`console.error: ${msg.text()}`);
  });
  return () => [...errors];
}

/**
 * Masks sensitive inputs and visible email addresses (plus optional custom selectors),
 * draws a temporary high-contrast highlight box around the target element, captures a
 * cropped context screenshot, and restores the page, even when a step fails.
 * Does not reach into shadow roots or iframes: check those screenshots by eye.
 */
export async function captureAnnotatedIssue(
  page: Page,
  target: Locator,
  outputPath: string,
  label = "Issue",
  padding = 48,
  options: { redactSelectors?: string[] } = {},
): Promise<void> {
  mkdirSync(dirname(outputPath), { recursive: true });
  const firstTarget = target.first();

  try {
    await page.evaluate((extraSelectors) => {
      const restore: Array<() => void> = [];
      (window as unknown as Record<string, unknown>).__a11yRestore = restore;

      const emailRe = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b/g;
      const sensitive =
        'input[type="password"], input[type="email"], input[type="tel"], input[autocomplete*="cc-"], input[name*="token" i], input[name*="secret" i]';
      document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>("input, textarea").forEach((input) => {
        const prev = input.value;
        if (!prev || input.type === "file" || !(input.matches(sensitive) || prev.search(emailRe) >= 0)) return;
        restore.push(() => {
          input.value = prev;
        });
        input.value = "[redacted]";
      });

      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        const textNode = node;
        const prev = textNode.nodeValue ?? "";
        const masked = prev.replace(emailRe, "[redacted-email]");
        if (masked === prev) continue;
        restore.push(() => {
          textNode.nodeValue = prev;
        });
        textNode.nodeValue = masked;
      }

      for (const selector of extraSelectors) {
        document.querySelectorAll<HTMLElement>(selector).forEach((el) => {
          const prev = el.style.filter;
          restore.push(() => {
            el.style.filter = prev;
          });
          el.style.filter = "blur(8px)";
        });
      }
    }, options.redactSelectors ?? []);

    // Measure after masking, because replacing text can move the target.
    await firstTarget.scrollIntoViewIfNeeded();
    const box = await firstTarget.boundingBox();

    await page.evaluate(
      ({ rect, badgeText }) => {
        if (!rect) return;
        const overlay = document.createElement("div");
        overlay.id = "__a11y-issue-highlight";
        overlay.style.cssText = [
          "position: fixed",
          `left: ${Math.max(0, rect.x - 4)}px`,
          `top: ${Math.max(0, rect.y - 4)}px`,
          `width: ${rect.width + 8}px`,
          `height: ${rect.height + 8}px`,
          "border: 4px solid #b00020",
          "outline: 3px solid #ffffff",
          "box-sizing: border-box",
          "pointer-events: none",
          "z-index: 2147483647",
        ].join(";");

        const placeBelow = rect.y < 32;
        const tag = document.createElement("span");
        tag.textContent = badgeText;
        tag.style.cssText = [
          "position: absolute",
          "left: -4px",
          placeBelow ? "bottom: -28px" : "top: -28px",
          "background: #b00020",
          "color: #ffffff",
          "font: 700 13px/1.2 system-ui, sans-serif",
          "padding: 3px 7px",
          "border: 2px solid #ffffff",
          "white-space: nowrap",
        ].join(";");
        overlay.appendChild(tag);
        document.body.appendChild(overlay);
      },
      { rect: box, badgeText: label },
    );

    const vp = page.viewportSize() ?? { width: 1280, height: 800 };
    if (box && box.width > 0 && box.height > 0) {
      const clipX = Math.max(0, Math.floor(box.x - padding));
      const clipY = Math.max(0, Math.floor(box.y - padding));
      const clipWidth = Math.min(vp.width - clipX, Math.ceil(box.width + padding * 2));
      const clipHeight = Math.min(vp.height - clipY, Math.ceil(box.height + padding * 2));
      await page.screenshot({
        path: outputPath,
        clip: {
          x: clipX,
          y: clipY,
          width: Math.max(1, clipWidth),
          height: Math.max(1, clipHeight),
        },
      });
    } else {
      await page.screenshot({ path: outputPath });
    }
  } finally {
    await page.evaluate(() => {
      document.getElementById("__a11y-issue-highlight")?.remove();
      const state = window as unknown as Record<string, unknown>;
      for (const undo of (state.__a11yRestore as Array<() => void> | undefined) ?? []) undo();
      delete state.__a11yRestore;
    });
  }
}
