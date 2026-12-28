#!/usr/bin/env node
// check-easy-read.mjs — lint an Easy Read reader draft (Markdown, HTML, or text).
//
// Usage:
//   node scripts/check-easy-read.mjs [options] <file...>
//
// Options:
//   --max-words <n>  Flag sentences longer than n words (default 15).
//   --all            Also check text after a "Production notes" / "for editors"
//                    heading. By default checking stops there, because editor
//                    notes are not reader text.
//   --json           Print findings as JSON.
//   --strict         Exit with code 1 on warnings as well as errors.
//   --quiet-notes    Hide "note" level findings.
//
// Skip a passage with <!-- easy-read-check: off --> ... <!-- easy-read-check: on -->.
//
// The findings are prompts to look again. They are not a readability score,
// and the script cannot tell whether the meaning of the source was kept.
// No dependencies; needs Node 18 or later.

import { readFileSync, existsSync } from "node:fs";
import { dirname, extname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MONTHS = [
	"january", "february", "march", "april", "may", "june",
	"july", "august", "september", "october", "november", "december",
];
const WEEKDAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

// ---------------------------------------------------------------- arguments

const args = process.argv.slice(2);
const options = { maxWords: 15, all: false, json: false, strict: false, quietNotes: false };
const files = [];
for (let i = 0; i < args.length; i++) {
	const arg = args[i];
	if (arg === "--max-words") options.maxWords = Number(args[++i]);
	else if (arg === "--all") options.all = true;
	else if (arg === "--json") options.json = true;
	else if (arg === "--strict") options.strict = true;
	else if (arg === "--quiet-notes") options.quietNotes = true;
	else if (arg === "--help" || arg === "-h") {
		console.log(readFileSync(fileURLToPath(import.meta.url), "utf8").split("\n").slice(1, 20).map((l) => l.replace(/^\/\/ ?/, "")).join("\n"));
		process.exit(0);
	} else files.push(arg);
}
if (!files.length || !Number.isFinite(options.maxWords)) {
	console.error("Usage: node check-easy-read.mjs [--max-words n] [--all] [--json] [--strict] [--quiet-notes] <file...>");
	process.exit(2);
}

// ------------------------------------------------- word list from REFERENCE

// Reads the replacement tables from REFERENCE.md so the list stays in sync.
function loadWordList() {
	const referencePath = join(dirname(fileURLToPath(import.meta.url)), "..", "REFERENCE.md");
	if (!existsSync(referencePath)) return [];
	const text = readFileSync(referencePath, "utf8");
	const start = text.indexOf("## 4.");
	const end = text.indexOf("## 5.", start);
	if (start < 0 || end < 0) return [];
	const entries = [];
	const rows = text.slice(start, end).split("\n");
	rows.forEach((line, index) => {
		const cells = line.split("|").map((c) => c.trim());
		// A table's header row is the row directly above its |---| separator.
		const isHeader = /^\s*\|\s*:?-{3,}/.test(rows[index + 1] || "");
		if (cells.length < 4 || !cells[1] || /^:?-+:?$/.test(cells[1]) || isHeader) return;
		const suggestion = cells[2].replace(/\*\*/g, "");
		for (let term of cells[1].split("/")) {
			term = term.replace(/\(.*?\)/g, "").trim();
			if (term.length < 3) continue;
			entries.push({ term, suggestion });
		}
	});
	return entries;
}

function termPattern(term) {
	const words = term.toLowerCase().split(/\s+/).map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
	const last = words.pop();
	// Allow simple inflections on the last word: submit → submitted, provide → providing.
	const stem = last.length > 4 && last.endsWith("e") ? last.slice(0, -1) : last;
	const tail = `${stem}(?:${last === stem ? "" : "e|"}s|es|d|ed|ing|ted|ting)?`;
	return new RegExp(`\\b${[...words, tail].join("\\s+")}\\b`, "i");
}

const WORD_LIST = loadWordList().map((e) => ({ ...e, re: termPattern(e.term) }));

// ---------------------------------------------------------------- patterns

const RE = {
	contraction: [
		/\b[a-z]+n['’]t\b/gi,
		/\b(?:i|you|we|they|he|she|it|that|there|who|what)['’](?:ll|re|ve|d)\b/gi,
		/\bi['’]m\b/gi,
		/\b(?:it|that|there|here|what|who|where|let)['’]s\b/gi,
	],
	time24: /\b(?:0\d|1[3-9]|2[0-3]):[0-5]\d\b/g,
	hrs: /\b\d{1,2}[:.]?\d{2}\s?hrs?\b/gi,
	noonAmbiguous: /\b12(?::00)?\s?(?:am|pm|a\.m\.|p\.m\.)(?![a-z])/gi,
	twelveBare: /\b12:00\b(?!\s*(?:midday|midnight|noon))/gi,
	timeNoPeriod: /\b(?:[1-9]|1[0-2]):[0-5]\d\b(?!\s*(?:in the|at night|am\b|pm\b|a\.m\.|p\.m\.|midday|midnight|noon|o['’]clock|to\b|and\b|-|–))/gi,
	numericDate: /\b\d{1,2}[/.-]\d{1,2}[/.-](?:\d{4}|\d{2})\b|\b\d{4}-\d{2}-\d{2}\b/g,
	ordinal: /\b\d{1,2}(?:st|nd|rd|th)\b/gi,
	weekdayDate: new RegExp(
		`\\b(${WEEKDAYS.join("|")}),?\\s+(?:the\\s+)?(\\d{1,2})(?:st|nd|rd|th)?(?:\\s+of)?\\s+(${MONTHS.join("|")}),?\\s+(\\d{4})\\b`,
		"gi",
	),
	weekdayDateUS: new RegExp(
		`\\b(${WEEKDAYS.join("|")}),?\\s+(${MONTHS.join("|")})\\s+(\\d{1,2})(?:st|nd|rd|th)?,?\\s+(\\d{4})\\b`,
		"gi",
	),
	abbreviation: /(?:\be\.g\.|\bi\.e\.|\betc\b\.?|\bapprox\.|\bN\.B\.|\bincl\.|\bw\/c\b|\bc\/o\b|\btel\.|\bno\.(?=\s*\d)|\bN\/A\b|\bASAP\b|(?<=\s)(?:&amp;|&)(?=\s))/gi,
	italicMd: /(?<![*\w\\])\*(?!\*|\s)([^*\n]*?[^*\s])\*(?![*\w])|(?<![_\w])_(?!_|\s)([^_\n]*?[^_\s])_(?![_\w])/g,
	italicHtml: /<(?:em|i)(?:\s[^>]*)?>/gi,
	allCaps: /\b(?:[A-Z][A-Z'’]{3,}\s+[A-Z][A-Z'’]{1,}|[A-Z][A-Z'’]{1,}\s+[A-Z][A-Z'’]{3,}|[A-Z][A-Z'’]{1,}(?:\s+[A-Z][A-Z'’]{1,}){2,})\b/g,
	semicolon: /;/g,
	slash: /\b(?:and\/or|or\/and|he\/she|s\/he)\b/gi,
	ellipsis: /\.\.\.|…/g,
	dash: /—|\s–\s/g,
	bracket: /\([^)]*\)/g,
	doubleNegative: /\bnot\s+(?:un(?:usual|common|likely|reasonable|important|helpful)|in(?:frequent|significant|correct)|im(?:possible|probable))\b/gi,
	vague: /\b(?:see (?:above|below|overleaf)|the (?:former|latter)|as (?:mentioned|stated|noted) (?:above|earlier|before|previously)|aforementioned|the above)\b/gi,
	numberWord: /\b(?:two|three|four|five|six|seven|eight|nine|ten|eleven|twelve)\b/gi,
	imageId: /\bIMG-\d+\b/g,
	placeholder: /\[(?:Add|Picture to add)\b[^\]]*\]/gi,
};

// ------------------------------------------------------------- preparation

const ABBREVIATIONS = [
	[/^e\.g\.$/i, "Write “for example”."],
	[/^i\.e\.$/i, "Write “that means” or explain it in a new sentence."],
	[/^etc\.?$/i, "List the items, or write “and other things like this”."],
	[/^approx\.$/i, "Write “about”."],
	[/^no\.$/i, "Write “number”."],
	[/^tel\.$/i, "Write “phone”."],
	[/^N\/A$/i, "Write “does not apply” or “you do not need to fill this in”."],
	[/^ASAP$/i, "Write “as soon as you can”, or the date if the source gives one."],
	[/^&(?:amp;)?$/i, "Write “and”."],
];
const abbreviationAdvice = (s) => (ABBREVIATIONS.find(([re]) => re.test(s)) || [null, "Write the words in full."])[1];

// Headings that end the reader text and start the editor's notes.
const EDITOR_HEADING = /production (?:notes|pack)|for editors|image briefs|accuracy and omissions|review and production checks/i;

// Tags that start or end a block, so text on either side is never one sentence.
const HTML_BLOCK =
	/<\/?(?:address|article|aside|blockquote|button|dd|details|div|dl|dt|fieldset|figcaption|figure|footer|form|h[1-6]|header|label|legend|li|main|nav|ol|option|p|section|select|summary|table|tbody|td|tfoot|th|thead|tr|ul|br|hr)\b[^>]*>/gi;

const keepNewlines = (s) => s.replace(/[^\n]/g, " ");

// Turns a file into reader-text lines, keeping original line numbers.
function readerLines(path, raw) {
	const isHtml = /\.html?$/i.test(extname(path));
	let text = raw.replace(/\r\n?/g, "\n");
	const italicLines = new Set();

	if (isHtml) {
		text = text
			.replace(/<(style|script|head)\b[\s\S]*?<\/\1>/gi, keepNewlines)
			.replace(/<!--([\s\S]*?)-->/g, (m) => (/easy-read-check:\s*(on|off)/i.test(m) ? m : keepNewlines(m)));
		if (!options.all) {
			for (const heading of text.matchAll(/<(h[1-6])\b[^>]*>([\s\S]*?)<\/\1>/gi)) {
				if (!EDITOR_HEADING.test(heading[2].replace(/<[^>]+>/g, " ").replace(/\s+/g, " "))) continue;
				text = text.slice(0, heading.index);
				break;
			}
		}
		text.split("\n").forEach((line, i) => {
			if (RE.italicHtml.test(line)) italicLines.add(i);
			RE.italicHtml.lastIndex = 0;
		});
		text = text
			.replace(/<!--\s*easy-read-check:\s*(on|off)\s*-->/gi, "\u0000$1\u0000")
			// Tags can span lines. Keep their newlines so line numbers stay correct.
			.replace(HTML_BLOCK, (m) => ` \u0001 ${keepNewlines(m)}`)
			.replace(/<[^>]+>/g, (m) => ` ${keepNewlines(m)}`)
			.replace(/&nbsp;/g, " ")
			.replace(/&amp;/g, "&")
			.replace(/&lt;/g, "<")
			.replace(/&gt;/g, ">")
			.replace(/&quot;/g, '"')
			.replace(/&#39;|&apos;/g, "'")
			.replace(/\u0000(on|off)\u0000/g, "<!-- easy-read-check: $1 -->");
	}

	const out = [];
	let inFence = false;
	let skipping = false;
	const lines = text.split("\n");
	for (let i = 0; i < lines.length; i++) {
		let line = lines[i];
		const directive = line.match(/<!--\s*easy-read-check:\s*(on|off)\s*-->/i);
		if (directive) {
			skipping = directive[1].toLowerCase() === "off";
			continue;
		}
		if (/^\s*(```|~~~)/.test(line)) {
			inFence = !inFence;
			continue;
		}
		if (inFence || skipping) continue;
		if (!options.all && !isHtml && /^\s*#{1,6}\s/.test(line) && EDITOR_HEADING.test(line)) break;
		if (!isHtml && /^\s*\|?\s*:?-{3,}/.test(line)) continue; // table divider
		out.push({ number: i + 1, raw: line, italicHtml: italicLines.has(i), isHtml });
	}
	return out;
}

// Removes Markdown syntax and links so words can be counted.
function cleanText(raw, isHtml) {
	let s = raw;
	if (!isHtml) {
		s = s
			.replace(/`([^`]*)`/g, "$1")
			.replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
			.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
			.replace(/^\s{0,3}>\s?/, "")
			.replace(/^\s{0,3}#{1,6}\s+/, "")
			.replace(/^\s*(?:[-*+]|\d+[.)])\s+/, "")
			.replace(/\*\*|__/g, "")
			.replace(/\s*\|\s*/g, " \u0001 ");
	}
	return s
		.replace(/\bhttps?:\/\/\S+|\bwww\.\S+|\b[\w.+-]+@[\w-]+\.[\w.-]+/g, "LINK")
		.replace(/\b\w+(?:\.\w+)+\/\S*/g, "LINK");
}

const IS_PLACEHOLDER = /^\s*\[(?:Picture to add|Add)\b/i;
const isBlank = (raw) => /^[\s>]*$/.test(raw); // a bare ">" separates quoted paragraphs
const STARTS_MD_BLOCK = /^\s*(?:[-*+]\s|\d+[.)]\s|#{1,6}\s|\||>)/;

// Joins lines that render as one paragraph, so a sentence wrapped over several lines is
// counted whole. Returns each sentence with the line it starts on.
function sentences(lines) {
	const text = [];
	const lineAt = []; // [offset, line number]
	let offset = 0;
	const push = (s) => {
		text.push(s);
		offset += s.length;
	};
	let previous = null;
	for (const line of lines) {
		const { number, raw, isHtml } = line;
		const clean = cleanText(raw, isHtml);
		const isPlaceholder = IS_PLACEHOLDER.test(clean);
		const continues =
			previous &&
			number === previous.number + 1 &&
			(isHtml ||
				(!isBlank(raw) &&
					!isBlank(previous.raw) &&
					!/^\s*(?:#{1,6}\s|\|)/.test(previous.raw) &&
					!/(?: {2,}|\\)$/.test(previous.raw) && // hard line break
					(!STARTS_MD_BLOCK.test(raw) || (/^\s*>/.test(raw) && /^\s*>/.test(previous.raw)))));
		push(continues && !isPlaceholder && !previous.isPlaceholder ? " " : "\u0001");
		lineAt.push([offset, number]);
		push(isPlaceholder ? "" : clean.replace(/\\$/, ""));
		previous = { number, raw, isPlaceholder };
	}

	const parts = [];
	let at = 0;
	for (const segment of text.join("").split("\u0001")) {
		let from = at;
		for (const s of segment.split(/(?<=[.!?])\s+(?=["“(\[]?[\p{Lu}\p{N}£$€])/u)) {
			const trimmed = s.trim();
			if (trimmed) {
				const start = at + segment.indexOf(trimmed, from - at);
				from = start + trimmed.length;
				parts.push({ text: trimmed.replace(/\s+/g, " "), line: lineAt.findLast(([o]) => o <= start)[1] });
			}
		}
		at += segment.length + 1;
	}
	return parts;
}

const wordCount = (s) => s.split(/\s+/).filter((w) => /[\p{L}\p{N}£$€]/u.test(w)).length;

// ------------------------------------------------------------------- checks

function weekdayOf(day, monthName, year) {
	const month = MONTHS.indexOf(monthName.toLowerCase());
	const date = new Date(Date.UTC(Number(year), month, Number(day)));
	if (date.getUTCMonth() !== month) return null; // invalid date such as 31 June
	return WEEKDAYS[date.getUTCDay()];
}

function checkFile(path) {
	const findings = [];
	const add = (line, column, level, rule, message, excerpt) =>
		findings.push({ file: path, line, column, level, rule, message, excerpt });
	const lines = readerLines(path, readFileSync(path, "utf8"));
	const seenTerms = new Map();
	let placeholders = 0;
	let draftSeen = false;

	for (const { number, raw, italicHtml, isHtml } of lines) {
		if (!raw.trim()) continue;
		const clean = cleanText(raw, isHtml);
		if (/\bdraft\b/i.test(clean)) draftSeen = true;
		const each = (re, fn) => {
			re.lastIndex = 0;
			for (const m of clean.matchAll(re)) fn(m, m.index + 1);
		};

		for (const re of RE.contraction)
			each(re, (m, c) => add(number, c, "warn", "contraction", `Write the full form instead of “${m[0]}”.`, m[0]));
		each(RE.time24, (m, c) => add(number, c, "warn", "24-hour-time", "Use the 12-hour clock with words, such as “2:30 in the afternoon”.", m[0]));
		each(RE.hrs, (m, c) => {
			if (!findings.some((f) => f.line === number && f.column === c && f.rule === "24-hour-time"))
				add(number, c, "warn", "24-hour-time", "Avoid “hrs”; use the 12-hour clock with words.", m[0]);
		});
		each(RE.noonAmbiguous, (m, c) => add(number, c, "warn", "midday-midnight", "12am and 12pm are often confused; write “12 midday” or “12 midnight”.", m[0]));
		each(RE.twelveBare, (m, c) => add(number, c, "note", "midday-midnight", "Say whether 12:00 is midday or midnight.", m[0]));
		each(RE.timeNoPeriod, (m, c) => add(number, c, "note", "time-of-day", "Add “in the morning”, “in the afternoon”, or “in the evening” if the reader needs it.", m[0]));
		each(RE.numericDate, (m, c) => add(number, c, "warn", "numeric-date", "Write the date in words, such as “Thursday 14 May 2026”.", m[0]));
		each(RE.ordinal, (m, c) => add(number, c, "warn", "ordinal", "Write the number without “st”, “nd”, “rd”, or “th”.", m[0]));

		for (const re of [RE.weekdayDate, RE.weekdayDateUS]) {
			const us = re === RE.weekdayDateUS;
			each(re, (m, c) => {
				const [, weekday, a, b, year] = m;
				const actual = us ? weekdayOf(b, a, year) : weekdayOf(a, b, year);
				if (!actual) add(number, c, "error", "invalid-date", "This date does not exist.", m[0]);
				else if (actual !== weekday.toLowerCase())
					add(number, c, "error", "weekday-mismatch", `This date is a ${actual[0].toUpperCase() + actual.slice(1)}. Ask the source to confirm which is right; do not choose one.`, m[0]);
			});
		}

		each(RE.abbreviation, (m, c) => add(number, c, "warn", "abbreviation", abbreviationAdvice(m[0]), m[0]));
		each(RE.numberWord, (m, c) => add(number, c, "note", "number-word", "Prefer digits, such as “5” instead of “five”.", m[0]));
		if (italicHtml) add(number, 1, "warn", "italics", "Use bold, not italics, for emphasis.", "<em>/<i>");
		if (!isHtml) {
			RE.italicMd.lastIndex = 0;
			for (const m of raw.matchAll(RE.italicMd))
				add(number, m.index + 1, "warn", "italics", "Use bold, not italics, for emphasis.", m[0]);
		}
		each(RE.allCaps, (m, c) => add(number, c, "warn", "all-caps", "Avoid capitals for emphasis; use bold.", m[0]));
		each(RE.semicolon, (m, c) => add(number, c, "note", "punctuation", "Split at the semicolon into 2 sentences.", ";"));
		each(RE.slash, (m, c) => add(number, c, "note", "punctuation", "Say each option in words instead of using a slash.", m[0]));
		each(RE.ellipsis, (m, c) => add(number, c, "note", "punctuation", "Avoid ellipses.", m[0]));
		each(RE.dash, (m, c) => add(number, c, "note", "punctuation", "Use a full stop or a comma instead of a dash.", m[0].trim()));
		each(RE.bracket, (m, c) => add(number, c, "note", "punctuation", "Could the words in brackets be their own sentence?", m[0].length > 40 ? `${m[0].slice(0, 37)}…` : m[0]));
		each(RE.doubleNegative, (m, c) => add(number, c, "note", "double-negative", "Say it positively, such as “common” instead of “not unusual”.", m[0]));
		each(RE.vague, (m, c) => add(number, c, "warn", "vague-reference", "Repeat the noun so the block makes sense on its own.", m[0]));
		each(RE.imageId, (m, c) => add(number, c, "warn", "production-id", "Image IDs belong in the production notes, not the reader text.", m[0]));
		each(RE.placeholder, () => placeholders++);

		for (const entry of WORD_LIST) {
			const m = clean.match(entry.re);
			if (!m) continue;
			const key = entry.term.toLowerCase();
			const seen = seenTerms.get(key);
			if (seen) seen.count++;
			else seenTerms.set(key, { count: 1, line: number, column: m.index + 1, match: m[0], suggestion: entry.suggestion });
		}
	}

	for (const { text, line } of sentences(lines)) {
		const n = wordCount(text);
		if (n > options.maxWords)
			add(line, 1, "warn", "long-sentence", `${n} words. Could this be shorter or split at a meaningful boundary, keeping any condition with its action?`, text.length > 70 ? `${text.slice(0, 67)}…` : text);
	}

	for (const [, t] of seenTerms)
		add(t.line, t.column, "note", "hard-word", `Consider: ${t.suggestion}${t.count > 1 ? ` (used ${t.count} times)` : ""}. Check the meaning in context first.`, t.match);
	if (placeholders)
		add(0, 0, "note", "placeholders", `${placeholders} placeholder${placeholders > 1 ? "s" : ""} still to fill before publication.`, "");
	if (!draftSeen)
		add(0, 0, "note", "draft-status", "No visible draft status found. Keep the draft notice until factual and reader checks have passed.", "");

	return findings.sort((a, b) => a.line - b.line || a.column - b.column);
}

// ------------------------------------------------------------------- output

const all = [];
for (const file of files) {
	if (!existsSync(file)) {
		console.error(`Not found: ${file}`);
		process.exit(2);
	}
	all.push(...checkFile(file));
}
const shown = options.quietNotes ? all.filter((f) => f.level !== "note") : all;

if (options.json) {
	console.log(JSON.stringify(shown, null, 2));
} else {
	for (const f of shown) {
		const where = f.line ? `${f.file}:${f.line}:${f.column}` : f.file;
		const excerpt = f.excerpt ? `  “${f.excerpt}”` : "";
		console.log(`${where}  ${f.level.padEnd(5)}  ${f.rule}  ${f.message}${excerpt}`);
	}
	const count = (level) => all.filter((f) => f.level === level).length;
	console.log(
		`\n${count("error")} errors, ${count("warn")} warnings, ${count("note")} notes.` +
			"\nThese are prompts to look again. They do not measure understanding, and they cannot check that the meaning of the source was kept.",
	);
}

const errors = all.some((f) => f.level === "error");
const warnings = all.some((f) => f.level === "warn");
process.exit(errors || (options.strict && warnings) ? 1 : 0);
