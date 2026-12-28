// The starter config must find the saved login wherever Playwright is started from.
import { expect, test } from "@playwright/test";
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const suite = join(root, ".generated", "a11y-audit");

test("loads .auth/user.json from the project root and from inside a11y-audit", () => {
  test.setTimeout(60_000);
  rmSync(suite, { recursive: true, force: true });
  mkdirSync(join(suite, ".auth"), { recursive: true });
  mkdirSync(join(suite, "tests"));
  copyFileSync(join(root, ".generated", "starter.config.ts"), join(suite, "playwright.config.ts"));
  const cookie = { name: "sid", value: "1", domain: "localhost", path: "/", expires: -1, httpOnly: false, secure: false, sameSite: "Lax" };
  writeFileSync(join(suite, ".auth/user.json"), JSON.stringify({ cookies: [cookie], origins: [] }));
  writeFileSync(
    join(suite, "tests/auth.spec.ts"),
    `import { expect, test } from "@playwright/test";
test("has the session", async ({ context }) => { expect(await context.cookies()).toHaveLength(1); });`,
  );

  const env = Object.fromEntries(
    Object.entries(process.env).filter(([key]) => !/^(TEST_|A11Y_|PLAYWRIGHT_)/.test(key)),
  );
  const cli = join(root, "node_modules/@playwright/test/cli.js");
  for (const [cwd, args] of [
    [dirname(suite), ["-c", "a11y-audit"]],
    [suite, []],
  ] as const) {
    const out = execFileSync(process.execPath, [cli, "test", ...args, "--project=desktop-light"], {
      cwd,
      env,
      encoding: "utf8",
    });
    expect(out).toContain("1 passed");
  }
});
