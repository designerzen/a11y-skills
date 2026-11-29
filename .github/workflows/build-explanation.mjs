// Renders README.MD into a styled standalone HTML page in ./dist/index.html.
// Used by the "Build explanation page" GitHub Action.

import { copyFileSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { marked } from "marked";

const __dirname = dirname(fileURLToPath(import.meta.url));
// This script lives at .github/workflows/, so the repo root is two levels up.
const repoRoot = join(__dirname, "..", "..");
const distDir = join(repoRoot, "dist");

const readmePath = existsSync(join(repoRoot, "README.MD"))
	? join(repoRoot, "README.MD")
	: join(repoRoot, "README.md");

const markdown = readFileSync(readmePath, "utf8");

marked.setOptions({ gfm: true, breaks: false, headerIds: true, mangle: false });
const body = marked.parse(markdown);

const title = "Accessibility Skills — Explanation";
const description =
	"Portable Agent Skills for accessibility, inclusive design, and the social model of disability.";

const html = `<!doctype html>
<html lang="en">
<head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<title>${title}</title>
	<meta name="description" content="${description}" />
	<style>
		:root {
			color-scheme: light dark;
			--bg: #ffffff;
			--fg: #1a1a1a;
			--muted: #555;
			--accent: #0b5fff;
			--code-bg: #f4f4f6;
			--border: #e2e2e8;
			--before-bg: #fdecec;
			--after-bg: #e8f6ee;
		}
		@media (prefers-color-scheme: dark) {
			:root {
				--bg: #111418;
				--fg: #e9eaee;
				--muted: #a8acb4;
				--accent: #7aa7ff;
				--code-bg: #1b1f26;
				--border: #2a2f38;
				--before-bg: #3a1d1d;
				--after-bg: #1d3a26;
			}
		}
		* { box-sizing: border-box; }
		html, body { background: var(--bg); color: var(--fg); }
		body {
			font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
			line-height: 1.6;
			max-width: 60rem;
			margin: 0 auto;
			padding: 2rem 1.25rem 4rem;
		}
		a { color: var(--accent); }
		a:focus-visible { outline: 3px solid var(--accent); outline-offset: 2px; }
		h1, h2, h3, h4 { line-height: 1.25; margin-top: 2.25rem; }
		h1 { font-size: 2.25rem; margin-top: 0; }
		h2 { border-bottom: 1px solid var(--border); padding-bottom: 0.25rem; }
		code { background: var(--code-bg); padding: 0.1em 0.35em; border-radius: 4px; font-size: 0.95em; }
		pre {
			background: var(--code-bg);
			padding: 1rem;
			border-radius: 8px;
			overflow-x: auto;
			border: 1px solid var(--border);
		}
		pre code { background: transparent; padding: 0; }
		table { border-collapse: collapse; width: 100%; margin: 1rem 0; }
		th, td { border: 1px solid var(--border); padding: 0.5rem 0.75rem; text-align: left; vertical-align: top; }
		th { background: var(--code-bg); }
		blockquote {
			border-left: 4px solid var(--accent);
			margin: 1rem 0;
			padding: 0.25rem 1rem;
			color: var(--muted);
			background: var(--code-bg);
			border-radius: 0 6px 6px 0;
		}
		hr { border: 0; border-top: 1px solid var(--border); margin: 2rem 0; }
		img { max-width: 100%; height: auto; }
		.skip-link {
			position: absolute; left: -9999px; top: auto;
			background: var(--accent); color: #fff; padding: 0.5rem 0.75rem; border-radius: 4px;
		}
		.skip-link:focus { left: 1rem; top: 1rem; z-index: 1000; }
		footer { margin-top: 3rem; color: var(--muted); font-size: 0.9rem; border-top: 1px solid var(--border); padding-top: 1rem; }
	</style>
</head>
<body>
	<a href="#main" class="skip-link">Skip to main content</a>
	<main id="main">
		${body}
	</main>
	<footer>
		<p>Rendered automatically from <code>README.MD</code> by the <em>Build explanation page</em> GitHub Action.</p>
	</footer>
</body>
</html>
`;

mkdirSync(distDir, { recursive: true });
// Preserve repository-relative links in the README and companion documents.
// Use tracked files so local dependencies and build output are never published.
const trackedFiles = execFileSync("git", ["ls-files", "-z"], {
	cwd: repoRoot,
	encoding: "utf8",
}).split("\0").filter(Boolean);
for (const file of trackedFiles) {
	const destination = join(distDir, file);
	mkdirSync(dirname(destination), { recursive: true });
	copyFileSync(join(repoRoot, file), destination);
}
writeFileSync(join(distDir, "index.html"), html, "utf8");
console.log(`Wrote ${join(distDir, "index.html")}`);
