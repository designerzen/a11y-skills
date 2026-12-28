// Each helper is run against a page with the barrier and a page without it, so a
// change that causes false alarms fails as loudly as one that misses a barrier.
import { expect, test, type Page } from "@playwright/test";
import { existsSync } from "node:fs";
import {
  captureAnnotatedIssue,
  checkFocusedElementObscuration,
  checkFocusVisibleRegionDiff,
  checkReflowRisk,
  checkResizeTextRisk,
  findLabelInNameMismatches,
  findPasteBlockingInputs,
  findTextSpacingClipping,
  findUndersizedTargets,
  isFocusedElementObscured,
  runAxeForRule,
  STANDARD_TAGS,
} from "../.generated/a11y-helpers";

const SR_ONLY =
  ".sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap}";

async function render(page: Page, body: string, css = "", head = "") {
  await page.setContent(
    `<!doctype html><html lang="en"><head><title>Test</title>${head}<style>${css}</style></head><body>${body}</body></html>`,
  );
}

test.describe("runAxeForRule", () => {
  test("goes green when the fix makes the rule inapplicable", async ({ page }) => {
    await render(page, `<main><div aria-hidden="true"><button>Go</button></div></main>`);
    const before = await runAxeForRule(page, { rules: ["aria-hidden-focus"] });
    expect(before.violations).toHaveLength(1);

    await render(page, `<main><div><button>Go</button></div></main>`);
    const after = await runAxeForRule(page, { rules: ["aria-hidden-focus"] });
    expect(after.violations).toEqual([]);
  });

  test("rejects an unknown rule instead of passing", async ({ page }) => {
    await render(page, "<main>Hi</main>");
    await expect(runAxeForRule(page, { rules: ["not-a-rule"] })).rejects.toThrow();
  });

  test("uses only tags that the pinned axe-core knows", async ({ page }) => {
    await render(page, "<main><h1>Hi</h1></main>");
    const results = await runAxeForRule(page, { standard: "wcag22aaa", includeBestPractice: true });
    expect(results.violations).toEqual([]);

    const { default: axe } = await import("axe-core");
    const known = new Set(axe.getRules().flatMap((rule: { tags: string[] }) => rule.tags));
    for (const [preset, tags] of Object.entries(STANDARD_TAGS)) {
      for (const tag of tags) expect(known.has(tag), `${preset} uses unknown tag ${tag}`).toBe(true);
    }
  });
});

test.describe("checkResizeTextRisk", () => {
  test("reports text that clips only once enlarged", async ({ page }) => {
    await render(page, `<div class="tab">Billing</div>`, ".tab{font-size:1rem;height:24px;overflow:hidden}");
    const result = await checkResizeTextRisk(page);
    expect(result.verdict).toBe("clipped");
    expect(result.clipped.map((c) => c.selector)).toEqual(["div.tab"]);
  });

  test("ignores screen-reader-only text", async ({ page }) => {
    await render(page, `<p>Hi</p><a href="#">Read<span class="sr-only"> more about pricing</span></a>`, SR_ONLY);
    const result = await checkResizeTextRisk(page);
    expect(result.verdict).toBe("no-clipping-detected");
    expect(result.evidenceStatus).not.toBe("confirmed");
  });

  test("scales to exactly 200% on a 62.5% root", async ({ page }) => {
    await render(
      page,
      `<div class="card">One line</div>`,
      "html{font-size:62.5%}body{font-size:1.6rem}.card{height:50px;overflow:hidden;line-height:1.2}",
    );
    const result = await checkResizeTextRisk(page);
    expect(result.scaledRatio).toBe(2);
    expect(result.verdict).toBe("no-clipping-detected");
  });

  test("cannot tell when px text does not scale, on the body or in a component", async ({ page }) => {
    await render(page, "<p>Hi</p>", `body{font-size:16px}${SR_ONLY}`);
    expect((await checkResizeTextRisk(page)).verdict).toBe("cant-tell");

    await render(page, `<p>Hi</p><div class="card">Card</div>`, "body{font-size:1rem}.card{font-size:14px}");
    const result = await checkResizeTextRisk(page);
    expect(result.verdict).toBe("cant-tell");
    expect(result.unscaledText).toEqual(["div.card"]);
  });

  test("lists containers that already clipped instead of blaming the resize", async ({ page }) => {
    await render(
      page,
      `<div class="track"><div style="width:4000px">Slides</div></div>`,
      ".track{width:300px;overflow:hidden}",
    );
    const result = await checkResizeTextRisk(page);
    expect(result.verdict).toBe("no-clipping-detected");
    expect(result.alreadyClipped).toEqual(["div.track"]);
  });

  test("leaves the page as it found it", async ({ page }) => {
    await render(page, "<p>Hi</p>");
    const size = () => page.evaluate(() => getComputedStyle(document.documentElement).fontSize);
    const before = await size();
    await checkResizeTextRisk(page);
    expect(await size()).toBe(before);
  });
});

test.describe("findTextSpacingClipping", () => {
  test("reports clipped text and ignores screen-reader-only text", async ({ page }) => {
    await render(
      page,
      `<div class="pill">Save changes</div><span class="sr-only">More about pricing</span>`,
      `.pill{width:110px;white-space:nowrap;overflow:hidden;font:16px/1 Arial}${SR_ONLY}`,
    );
    const clipped = await findTextSpacingClipping(page);
    expect(clipped.map((c) => c.selector)).toEqual(["div.pill"]);
  });

  test("still applies under a strict Content-Security-Policy", async ({ page }) => {
    await page.route("https://csp.test/**", (route) =>
      route.request().url().endsWith(".css")
        ? route.fulfill({
            contentType: "text/css",
            body: ".pill{width:88px;white-space:nowrap;overflow:hidden;font:14px/1 Arial}",
          })
        : route.fulfill({
            contentType: "text/html",
            headers: { "content-security-policy": "default-src 'self'; style-src 'self'" },
            body: `<!doctype html><html lang="en"><head><title>T</title><link rel="stylesheet" href="/a.css"></head><body><div class="pill">Save changes</div></body></html>`,
          }),
    );
    await page.goto("https://csp.test/");
    expect((await findTextSpacingClipping(page)).map((c) => c.selector)).toEqual(["div.pill"]);
  });
});

test.describe("checkFocusedElementObscuration", () => {
  const shadowButton = (extra = "") => `<x-b></x-b>${extra}<script>
    customElements.define("x-b", class extends HTMLElement {
      constructor() { super(); this.attachShadow({ mode: "open" }).innerHTML = "<button>Hello there</button>"; }
    });</script>`;

  test("sees an uncovered button inside a shadow root", async ({ page }) => {
    await render(page, shadowButton());
    await page.keyboard.press("Tab");
    expect((await checkFocusedElementObscuration(page)).state).toBe("none");
    expect(await isFocusedElementObscured(page)).toBe(false);
  });

  test("sees a covered button inside a shadow root", async ({ page }) => {
    await render(page, shadowButton(`<div style="position:fixed;inset:0 0 auto;height:200px;background:#fff"></div>`));
    await page.keyboard.press("Tab");
    expect((await checkFocusedElementObscuration(page)).state).toBe("fully-obscured");
  });

  test("tells partial from full cover", async ({ page }) => {
    await render(
      page,
      `<button style="position:absolute;top:0;left:0;width:200px;height:60px">Go</button>
       <div style="position:fixed;top:0;left:0;width:100%;height:20px;background:#000"></div>`,
    );
    await page.keyboard.press("Tab");
    expect((await checkFocusedElementObscuration(page)).state).toBe("partially-obscured");
  });

  test("reports focus that is entirely off-screen", async ({ page }) => {
    await render(page, `<button style="position:absolute;top:-500px">Hidden</button>`);
    await page.locator("button").evaluate((el: HTMLElement) => el.focus({ preventScroll: true }));
    expect((await checkFocusedElementObscuration(page)).state).toBe("off-screen");
    expect(await isFocusedElementObscured(page)).toBe(true);
  });

  test("does not count the control's own label as cover", async ({ page }) => {
    await render(
      page,
      `<div style="position:relative"><input id="n" style="width:200px;height:40px">
       <label for="n" style="position:absolute;left:0;top:0;width:200px;height:40px">Name</label></div>`,
    );
    await page.keyboard.press("Tab");
    expect((await checkFocusedElementObscuration(page)).state).toBe("none");
  });
});

test.describe("findLabelInNameMismatches", () => {
  for (const [name, html] of Object.entries({
    "a button whose class mentions icons": `<button class="icon-button" aria-label="Dismiss">Close panel</button>`,
    "a visually hidden checkbox with a visible label": `<label><input type="checkbox" style="opacity:0;position:absolute" aria-label="Opt in"> Send me news</label>`,
    "a plain mismatch": `<button aria-label="Search options">Filter results</button>`,
  })) {
    test(`reports ${name}`, async ({ page }) => {
      await render(page, html);
      expect(await findLabelInNameMismatches(page)).toHaveLength(1);
    });
  }

  for (const [name, html] of Object.entries({
    "an underlined access key": `<button aria-label="Save file"><u>S</u>ave file</button>`,
    "a select nested in its label": `<label>Country <select aria-label="Country"><option>UK<option>France</select></label>`,
    "a combobox showing its value": `<button role="combobox" aria-expanded="false" aria-label="Country">France</button>`,
    "an icon ligature": `<button aria-label="Close dialog"><span class="material-icons">cancel</span> Close</button>`,
    "words in separate flex items": `<button style="display:flex" aria-label="Sign in now"><span>Sign</span><span>in</span></button>`,
    "screen-reader-only extra text": `<style>${SR_ONLY}</style><a href="#" aria-label="Read about pricing">Read<span class="sr-only"> more</span></a>`,
  })) {
    test(`accepts ${name}`, async ({ page }) => {
      await render(page, html);
      expect(await findLabelInNameMismatches(page)).toEqual([]);
    });
  }
});

test.describe("findPasteBlockingInputs", () => {
  test("reports a field that blocks paste", async ({ page }) => {
    await render(page, `<input id="pw" type="password" aria-label="Password" onpaste="return false">`);
    expect(await findPasteBlockingInputs(page)).toEqual(["#pw"]);
  });

  test("accepts a one-time-code field that inserts the pasted text itself, without filling it in", async ({ page }) => {
    await render(
      page,
      `<input id="otp" aria-label="Code"><script>
        otp.addEventListener("paste", (e) => { e.preventDefault(); otp.value = "x" + e.clipboardData.getData("text"); otp.value = otp.value.slice(1); });
      </script>`,
    );
    expect(await findPasteBlockingInputs(page)).toEqual([]);
    await expect(page.locator("#otp")).toHaveValue("");
  });
});

test.describe("findUndersizedTargets", () => {
  const button = (left: number) =>
    `<button aria-label="B${left}" style="position:absolute;top:50px;left:${left}px;width:10px;height:10px;padding:0"></button>`;

  test("applies the 24px spacing exception", async ({ page }) => {
    await render(page, button(50) + button(68));
    expect(await findUndersizedTargets(page)).toHaveLength(2);
    await render(page, button(50) + button(80));
    expect(await findUndersizedTargets(page)).toEqual([]);
  });
});

test.describe("checkReflowRisk and checkFocusVisibleRegionDiff", () => {
  test("detects horizontal overflow at 320px", async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await render(page, `<div style="width:600px">Wide</div>`);
    expect((await checkReflowRisk(page)).verdict).toBe("potential-reflow-barrier");
    await render(page, "<p>Narrow</p>");
    expect((await checkReflowRisk(page)).verdict).toBe("no-overflow-detected");
  });

  test("tells visible focus from invisible focus", async ({ page }) => {
    await render(page, `<button>One</button>`);
    expect((await checkFocusVisibleRegionDiff(page, { maxStops: 1 }))[0].verdict).toBe("visible-change-detected");
    await render(page, `<button>One</button>`, "*{outline:none!important}");
    expect((await checkFocusVisibleRegionDiff(page, { maxStops: 1 }))[0].verdict).toBe("no-visible-change-detected");
  });
});

test.describe("captureAnnotatedIssue", () => {
  const body = `<div id="who" style="width:300px">Signed in as a.very.long.address.for.testing.purposes@department.example.org and another.long.address.here@department.example.org</div>
    <button id="b" style="margin:20px">Pay</button><input id="t" type="text" value="zoe@example.org">`;

  test("masks emails everywhere, boxes the right place, and restores the page", async ({ page }, testInfo) => {
    await render(page, body);
    await page.evaluate(() => {
      new MutationObserver(() => {
        const overlay = document.getElementById("__a11y-issue-highlight");
        if (!overlay) return;
        const top = (el: Element) => el.getBoundingClientRect().top;
        (window as unknown as Record<string, unknown>).__seen = {
          gap: top(document.getElementById("b")!) - top(overlay),
          text: document.getElementById("who")!.textContent,
          input: (document.getElementById("t") as HTMLInputElement).value,
        };
      }).observe(document.body, { childList: true });
    });
    const file = testInfo.outputPath("shot.png");
    await captureAnnotatedIssue(page, page.locator("#b"), file, "Issue");

    const seen = await page.evaluate(
      () => (window as unknown as Record<string, unknown>).__seen as { gap: number; text: string; input: string },
    );
    expect(seen.gap).toBe(4);
    expect(seen.text).not.toContain("@");
    expect(seen.input).not.toContain("@");

    expect(existsSync(file)).toBe(true);
    await expect(page.locator("#who")).toContainText("a.very.long.address");
    await expect(page.locator("#t")).toHaveValue("zoe@example.org");
    await expect(page.locator("#__a11y-issue-highlight")).toHaveCount(0);
  });

  test("restores the page when a redaction selector is invalid", async ({ page }, testInfo) => {
    await render(page, body);
    await expect(
      captureAnnotatedIssue(page, page.locator("#b"), testInfo.outputPath("x.png"), "Issue", 48, {
        redactSelectors: ["###"],
      }),
    ).rejects.toThrow();
    await expect(page.locator("#who")).toContainText("a.very.long.address");
  });
});
