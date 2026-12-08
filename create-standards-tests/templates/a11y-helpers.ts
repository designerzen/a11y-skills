// Reusable Playwright helpers for create-standards-tests (v1.1).
// Copy into a11y-audit/helpers/a11y-helpers.ts.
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
  | "ada-eaa";

export const STANDARD_TAGS: Record<StandardPreset, string[]> = {
  wcag22a: ["wcag2a", "wcag21a"],
  wcag22aa: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
  wcag22aaa: ["wcag2a", "wcag2aa", "wcag2aaa", "wcag21a", "wcag21aa", "wcag22aa"],
  wcag21a: ["wcag2a", "wcag21a"],
  wcag21aa: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"],
  wcag21aaa: ["wcag2a", "wcag2aa", "wcag2aaa", "wcag21a", "wcag21aa"],
  section508: ["section508", "wcag2a", "wcag2aa"],
  en301549: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
  "ada-eaa": ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"],
};

export async function runAxeForRule(
  page: Page,
  options: {
    standard?: StandardPreset;
    rules?: string[];
    include?: string;
    includeBestPractice?: boolean;
  } = {},
) {
  const tags = [...STANDARD_TAGS[options.standard ?? "wcag22aa"]];
  if (options.includeBestPractice) tags.push("best-practice");

  let builder = new AxeBuilder({ page });
  if (options.include) builder = builder.include(options.include);
  if (options.rules?.length) {
    builder = builder.withRules(options.rules);
  } else {
    builder = builder.withTags(tags);
  }
  return builder.analyze();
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
 * Checks whether the page overflows horizontally at 320px width (WCAG 1.4.10 Reflow).
 */
export async function getHorizontalOverflowPx(page: Page): Promise<number> {
  return page.evaluate(() => {
    const doc = document.documentElement;
    return Math.max(0, Math.ceil(doc.scrollWidth - window.innerWidth));
  });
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
 * Detects non-readonly text, email, and password inputs that block pasting via
 * `paste` event `preventDefault()` (WCAG 3.3.8 Accessible Authentication).
 */
export async function findPasteBlockingInputs(page: Page): Promise<string[]> {
  return page.evaluate(() => {
    const blocked: string[] = [];
    const selector =
      'input:not([type="hidden"]):not([type="checkbox"]):not([type="radio"]):not([type="submit"]):not([type="button"]):not([type="reset"]):not([type="file"]):not([type="range"]):not([type="color"]):not([disabled]):not([readonly]), textarea:not([disabled]):not([readonly])';

    document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(selector).forEach((el, idx) => {
      const style = window.getComputedStyle(el);
      if (style.display === "none" || style.visibility === "hidden") return;

      const event = new Event("paste", { bubbles: true, cancelable: true });
      const allowed = el.dispatchEvent(event);
      if (!allowed || event.defaultPrevented) {
        const label = el.id
          ? `#${el.id}`
          : el.name
            ? `${el.tagName.toLowerCase()}[name="${el.name}"]`
            : `${el.tagName.toLowerCase()}[type="${el.getAttribute("type") || "text"}"]:nth-of-type(${idx + 1})`;
        blocked.push(label);
      }
    });
    return blocked;
  });
}

/**
 * Checks visible interactive targets against WCAG 2.5.8 (24x24 AA) or WCAG 2.5.5 (44x44 AAA),
 * skipping inline links inside running prose paragraphs and honouring the 24px spacing
 * exception when `allowSpacingException` is true (default for AA).
 */
export async function findUndersizedTargets(
  page: Page,
  options: { minPx?: number; allowSpacingException?: boolean } = {},
): Promise<Array<{ selector: string; width: number; height: number }>> {
  const minPx = options.minPx ?? 24;
  const allowSpacingException = options.allowSpacingException ?? minPx <= 24;

  return page.evaluate(
    ({ minSize, useSpacingException }) => {
      const describe = (el: Element): string => {
        if (el.id) return `#${el.id}`;
        const name = el.getAttribute("aria-label") || el.textContent?.trim().slice(0, 32) || "";
        return `${el.tagName.toLowerCase()}${name ? ` ("${name}")` : ""}`;
      };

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
        .map((el) => ({ el, rect: el.getBoundingClientRect() }))
        .filter(({ el, rect }) => {
          const style = window.getComputedStyle(el);
          return (
            style.display !== "none" &&
            style.visibility !== "hidden" &&
            rect.width > 0 &&
            rect.height > 0 &&
            !isInlineInProse(el)
          );
        });

      const failures: Array<{ selector: string; width: number; height: number }> = [];
      for (const item of controls) {
        const w = Math.round(item.rect.width);
        const h = Math.round(item.rect.height);
        if (w >= minSize && h >= minSize) continue;

        if (useSpacingException) {
          const cx = item.rect.left + item.rect.width / 2;
          const cy = item.rect.top + item.rect.height / 2;
          const radius = minSize / 2;
          const overlapsNeighbour = controls.some((other) => {
            if (other.el === item.el) return false;
            const nearestX = Math.max(other.rect.left, Math.min(cx, other.rect.right));
            const nearestY = Math.max(other.rect.top, Math.min(cy, other.rect.bottom));
            return Math.hypot(cx - nearestX, cy - nearestY) < radius;
          });
          if (!overlapsNeighbour) continue;
        }

        failures.push({ selector: describe(item.el), width: w, height: h });
      }
      return failures;
    },
    { minSize: minPx, useSpacingException: allowSpacingException },
  );
}

/**
 * Temporarily applies WCAG 1.4.12 Text Spacing overrides and reports visible containers
 * whose text becomes clipped by overflow rules, then removes the injected stylesheet.
 */
export async function findTextSpacingClipping(
  page: Page,
): Promise<Array<{ selector: string; overflowX: number; overflowY: number }>> {
  const styleId = "__a11y-text-spacing-check";
  await page.evaluate((id) => {
    const style = document.createElement("style");
    style.id = id;
    style.textContent = `
      * {
        line-height: 1.5 !important;
        letter-spacing: 0.12em !important;
        word-spacing: 0.16em !important;
      }
      p { margin-bottom: 2em !important; }
    `;
    document.head.appendChild(style);
  }, styleId);

  try {
    return await page.evaluate(() => {
      const clipped: Array<{ selector: string; overflowX: number; overflowY: number }> = [];
      document.querySelectorAll<HTMLElement>("body *").forEach((el) => {
        if (!el.textContent?.trim()) return;
        const style = window.getComputedStyle(el);
        if (style.display === "none" || style.visibility === "hidden") return;
        const clipsX = style.overflowX === "hidden" || style.overflowX === "clip";
        const clipsY = style.overflowY === "hidden" || style.overflowY === "clip";
        if (!clipsX && !clipsY) return;
        if (el.clientWidth === 0 || el.clientHeight === 0) return;

        const ox = clipsX ? Math.max(0, Math.ceil(el.scrollWidth - el.clientWidth)) : 0;
        const oy = clipsY ? Math.max(0, Math.ceil(el.scrollHeight - el.clientHeight)) : 0;
        if (ox > 4 || oy > 4) {
          const selector = el.id
            ? `#${el.id}`
            : `${el.tagName.toLowerCase()}${el.className ? "." + String(el.className).trim().split(/\s+/).slice(0, 2).join(".") : ""}`;
          clipped.push({ selector, overflowX: ox, overflowY: oy });
        }
      });
      return clipped;
    });
  } finally {
    await page.evaluate((id) => document.getElementById(id)?.remove(), styleId);
  }
}

/**
 * Checks whether the currently focused element is visibly obscured by a fixed/sticky overlay (WCAG 2.4.11).
 */
export async function isFocusedElementObscured(page: Page): Promise<boolean> {
  return page.evaluate(() => {
    const el = document.activeElement as HTMLElement | null;
    if (!el || el === document.body) return false;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return true;
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const topEl = document.elementFromPoint(cx, cy);
    return Boolean(topEl && topEl !== el && !el.contains(topEl) && !topEl.contains(el));
  });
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
  const focusInfo = await page.evaluate(() => {
    const el = document.activeElement;
    if (!el || el === document.body || el === document.documentElement) {
      return { desc: "body", isBody: true };
    }
    const desc = el.id
      ? `${el.tagName.toLowerCase()}#${el.id}`
      : `${el.tagName.toLowerCase()}[role="${el.getAttribute("role") || ""}"]`;
    return { desc, isBody: false };
  });

  return {
    urlChanged: nextUrl !== previousUrl,
    titleChanged: nextTitle !== previousTitle,
    previousTitle,
    nextTitle,
    activeElementAfter: focusInfo.desc,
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
 * Masks password/PII inputs, draws a temporary high-contrast highlight box around the
 * target element, captures a cropped context screenshot, and cleans up all DOM changes.
 */
export async function captureAnnotatedIssue(
  page: Page,
  target: Locator,
  outputPath: string,
  label = "Issue",
  padding = 48,
): Promise<void> {
  mkdirSync(dirname(outputPath), { recursive: true });
  await target.scrollIntoViewIfNeeded();

  const box = await target.boundingBox();
  await page.evaluate(
    ({ rect, badgeText }) => {
      const masked: Array<{ el: HTMLInputElement | HTMLTextAreaElement; prev: string }> = [];
      document
        .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
          'input[type="password"], input[type="email"], input[type="tel"], input[autocomplete*="cc-"], input[name*="token" i], input[name*="secret" i]',
        )
        .forEach((input) => {
          if (input.value) {
            masked.push({ el: input, prev: input.value });
            input.value = "[redacted]";
          }
        });
      (window as unknown as Record<string, unknown>).__a11yMasked = masked;

      if (rect) {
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

        const tag = document.createElement("span");
        tag.textContent = badgeText;
        tag.style.cssText = [
          "position: absolute",
          "left: -4px",
          "top: -28px",
          "background: #b00020",
          "color: #ffffff",
          "font: 700 13px/1.2 system-ui, sans-serif",
          "padding: 3px 7px",
          "border: 2px solid #ffffff",
          "white-space: nowrap",
        ].join(";");
        overlay.appendChild(tag);
        document.body.appendChild(overlay);
      }
    },
    { rect: box, badgeText: label },
  );

  try {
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
      const masked =
        ((window as unknown as Record<string, unknown>).__a11yMasked as
          | Array<{ el: HTMLInputElement | HTMLTextAreaElement; prev: string }>
          | undefined) ?? [];
      for (const item of masked) item.el.value = item.prev;
      delete (window as unknown as Record<string, unknown>).__a11yMasked;
    });
  }
}
