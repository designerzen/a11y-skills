// Reusable Playwright helpers for create-standards-tests.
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
 * Checks whether the page overflows horizontally at 320px width (WCAG 1.4.10 Reflow).
 */
export async function getHorizontalOverflowPx(page: Page): Promise<number> {
  return page.evaluate(() => {
    const doc = document.documentElement;
    return Math.max(0, Math.ceil(doc.scrollWidth - window.innerWidth));
  });
}

/**
 * Checks for active CSS animations or transitions when reduced motion is requested.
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
 * Checks whether the currently focused element is visibly obscured by a fixed/sticky overlay.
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

  // Temporarily mask sensitive inputs and highlight the target element.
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
