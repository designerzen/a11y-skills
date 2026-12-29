// Builds the GitHub Pages guide from README.MD. No browser JavaScript required.
import { copyFileSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { Marked } from "marked";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "..", "..");
const distDir = join(repoRoot, "dist");
const readmePath = existsSync(join(repoRoot, "README.MD"))
	? join(repoRoot, "README.MD")
	: join(repoRoot, "README.md");
const markdown = readFileSync(readmePath, "utf8");
// GitHub supplies these values for forks and branches as well as the main repo.
const repository = process.env.GITHUB_REPOSITORY || "designerzen/a11y-skills";
const branch = process.env.GITHUB_REF_NAME || "main";
const repositoryUrl = `https://github.com/${repository}`;
const sourceUrl = `${repositoryUrl}/blob/${encodeURIComponent(branch)}`;
const escapeHtml = (value) => value.replace(/[&<>"']/g, (character) => ({
	"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
})[character]);

const sections = [];
const headingIds = new Set();
const parser = new Marked({
	gfm: true,
	renderer: {
		heading({ tokens, depth, text }) {
			const base = text.toLowerCase().replace(/[^\p{L}\p{N}\s-]/gu, "").trim().replace(/\s+/g, "-");
			let id = base || "section";
			for (let suffix = 2; headingIds.has(id); suffix++) id = `${base}-${suffix}`;
			headingIds.add(id);
			if (depth === 2) sections.push({ id, text });
			return `<h${depth} id="${id}">${this.parser.parseInline(tokens)}</h${depth}>\n`;
		},
		link({ href, title, tokens }) {
			// Companion Markdown and source files are readable on GitHub rather than
			// being served as raw downloads or broken relative links on Pages.
			if (!/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(href)) {
				href = `${sourceUrl}/${href.replace(/^\.\//, "")}`;
			}
			return `<a href="${escapeHtml(href)}"${title ? ` title="${escapeHtml(title)}"` : ""}>${this.parser.parseInline(tokens)}</a>`;
		},
	},
});
const body = parser.parse(markdown);
const navigation = sections.map(({ id, text }) =>
	`<li><a href="#${id}">${escapeHtml(text)}</a></li>`).join("\n");
const pageNavigation = `<nav aria-label="On this page">
	<p><strong>On this page</strong></p>
	<ul>${navigation}</ul>
</nav>`;

const html = `<!doctype html>
<html lang="en">
<head>
	<meta charset="utf-8" />
	<meta name="viewport" content="width=device-width, initial-scale=1" />
	<title>Accessibility skills for AI assistants</title>
	<meta name="description" content="Choose an accessibility skill, install it in your AI assistant, and try prompts for inclusive content, Easy Read drafts and pictures, accessibility issue discovery, and replayable Playwright standards tests." />
	<style>
		:root {
			color-scheme: light dark;
			--bg: #ffffff;
			--fg: #1a1a1a;
			--muted: #444444;
			--accent: #0044a3;
			--panel: #f3f5f7;
			--border: #707070;
		}
		@media (prefers-color-scheme: dark) {
			:root {
				--bg: #111418;
				--fg: #f0f1f4;
				--muted: #c0c5ce;
				--accent: #a8c8ff;
				--panel: #1b1f26;
				--border: #969da8;
			}
		}
		* { box-sizing: border-box; }
		html { background: var(--bg); color: var(--fg); }
		body {
			font-family: system-ui, "Segoe UI", sans-serif;
			font-size: 1.125rem;
			line-height: 1.6;
			max-width: 72ch;
			margin: 0 auto;
			padding: 1.5rem clamp(1rem, 4vw, 2rem) 3rem;
			text-align: left;
			hyphens: none;
			overflow-wrap: anywhere;
		}
		a { color: var(--accent); text-underline-offset: 0.18em; }
		a:hover { text-decoration-thickness: 0.15em; }
		:focus-visible { outline: 3px solid var(--accent); outline-offset: 4px; }
		h1, h2, h3 { line-height: 1.3; text-wrap: balance; scroll-margin-top: 1rem; }
		h1 { font-size: clamp(2rem, 6vw, 2.75rem); margin-top: 0; }
		h2 { font-size: 1.65rem; margin-top: 3rem; border-top: 1px solid var(--border); padding-top: 1rem; }
		h3 { font-size: 1.25rem; margin-top: 2rem; }
		p { margin: 0 0 1.5em; }
		li { margin-bottom: 0.75em; }
		ul, ol { padding-inline-start: 1.5rem; }
		code { background: var(--panel); padding: 0.1em 0.3em; border-radius: 0.2rem; font-size: 0.95em; }
		pre { background: var(--panel); border: 1px solid var(--border); border-radius: 0.4rem; padding: 1rem; white-space: pre-wrap; overflow-wrap: anywhere; }
		pre code { background: transparent; padding: 0; }
		blockquote { margin: 1.5rem 0; padding: 1rem; border-inline-start: 4px solid var(--accent); background: var(--panel); }
		blockquote p:last-child { margin-bottom: 0; }
		img { max-width: 100%; height: auto; }
		header { margin-bottom: 2rem; border-bottom: 1px solid var(--border); padding-bottom: 1rem; }
		.site-links { display: flex; flex-wrap: wrap; gap: 0.5rem 1.5rem; }
		.site-links a, nav a { display: inline-flex; align-items: center; min-height: 44px; padding-block: 0.5rem; }
		nav { padding: 1rem; background: var(--panel); border: 1px solid var(--border); border-radius: 0.4rem; }
		nav p { margin-bottom: 0.5rem; }
		nav ul { list-style: none; margin: 0; padding: 0; }
		nav li { margin: 0; }
		.skip-link { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
		.skip-link:focus { top: 1rem; left: 1rem; width: auto; height: auto; clip-path: none; z-index: 1; background: var(--bg); color: var(--accent); padding: 0.75rem; }
		footer { margin-top: 3rem; color: var(--muted); font-size: 1rem; border-top: 1px solid var(--border); padding-top: 1.5rem; }
		@media (forced-colors: active) {
			:root { --bg: Canvas; --fg: CanvasText; --muted: CanvasText; --accent: LinkText; --panel: Canvas; --border: CanvasText; }
			:focus-visible { outline-color: Highlight; }
		}
		@media (prefers-reduced-motion: reduce) {
			*, *::before, *::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
		}
		@media print {
			body { max-width: none; padding: 0; font-size: 12pt; }
			header, nav, .skip-link, .back-to-top { display: none; }
			h2, h3 { break-after: avoid; }
			pre { break-inside: avoid; }
		}
	</style>
</head>
<body>
	<a href="#main" class="skip-link">Skip to main content</a>
	<header id="top">
		<div class="site-links">
			<a href="${escapeHtml(repositoryUrl)}">View repository on GitHub</a>
			<a href="${escapeHtml(repositoryUrl)}/issues">Report a problem</a>
		</div>
	</header>
	<main id="main" tabindex="-1">
		${body.replace(/(?=<h2\b)/, pageNavigation)}
	</main>
	<footer>
		<p>Have a suggestion? <a href="${escapeHtml(repositoryUrl)}/issues">Share feedback on GitHub</a>. Plain-text descriptions are welcome.</p>
		<p><a href="${escapeHtml(sourceUrl)}/ACCESSIBILITY.md">Accessibility requirements and known limitations</a> · <a href="${escapeHtml(sourceUrl)}/LICENSE">License</a></p>
		<p class="back-to-top"><a href="#top">Back to top</a></p>
	</footer>
</body>
</html>
`;

mkdirSync(distDir, { recursive: true });
// Keep existing URLs to tracked companion files available on Pages.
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
