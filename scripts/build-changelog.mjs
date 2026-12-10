import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const sourcePath = path.join(root, "external", "CHANGELOG.json");
const markdownPath = path.join(root, "src", "CHANGELOG.md");
const publicCopyPath = path.join(root, "src", "CHANGELOG.json");
const monthNames = [
	"January",
	"February",
	"March",
	"April",
	"May",
	"June",
	"July",
	"August",
	"September",
	"October",
	"November",
	"December",
];
const changeTypes = ["New", "Improved", "Fix", "Removed", "Deprecated", "Limits", "App"];
const schema = {
	_sourceOfTruth: "Edit _entries, then run node scripts/build-changelog.mjs to regenerate the markdown and public projection.",
	_legacyFormat: "Year/month arrays remain available; underscore-prefixed keys are metadata for newer consumers.",
	date: "YYYY-MM (historical sources provide month precision only)",
	type: changeTypes,
	topic: "Original changelog category or inferred product area",
	function: "Optional canonical BDScript/callback name; one record per function",
	text: "Optional concise display copy; sourceText retains the original wording",
	appVersion: "Optional app release version, e.g. v2.13.1",
	href: "Optional relative documentation path when the page exists",
	sourceId: "Stable grouping key for records extracted from the same source line",
	sourceText: "Original markdown or legacy JSON line, retained verbatim",
	legacyText: "Plain-text wording used to preserve the public JSON format",
	legacyVariants: "Optional verbatim public-JSON wording that differs from sourceText",
	legacyPublicRows: "Optional exact legacy-array values with their original month order",
	context: "Optional inherited wording from a parent release/category line",
	functionKind: "Optional source area: bdscript, callback, or premium",
	source: "Optional migration provenance for entries present only in legacy JSON",
};

function assertEntries(entries) {
	if (!Array.isArray(entries) || entries.length === 0) {
		throw new Error("The canonical changelog must contain a non-empty _entries array.");
	}
	for (const [index, entry] of entries.entries()) {
		if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(entry.date ?? "")) {
			throw new Error(`Entry ${index} has an invalid month date: ${entry.date}`);
		}
		if (!changeTypes.includes(entry.type)) {
			throw new Error(`Entry ${index} has an unsupported type: ${entry.type}`);
		}
		if (!entry.topic || typeof entry.topic !== "string") {
			throw new Error(`Entry ${index} is missing a topic.`);
		}
		if (typeof entry.text !== "string" || typeof entry.sourceText !== "string") {
			throw new Error(`Entry ${index} must have text and sourceText strings.`);
		}
		if (entry.function && !entry.function.startsWith("$")) {
			throw new Error(`Entry ${index} has an invalid function name: ${entry.function}`);
		}
		if (entry.href && !/^\.\/(?:bdscript|callbacks|premium)\/[^/]+\.md$/.test(entry.href)) {
			throw new Error(`Entry ${index} has an unsupported documentation path: ${entry.href}`);
		}
	}
}

function escapeHtml(value) {
	return String(value)
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#39;");
}

function renderInline(value) {
	const placeholders = [];
	let text = value.replace(/<sup>([\s\S]*?)<\/sup>/gi, (_match, contents) => {
		const token = `__CHANGELOG_INLINE_${placeholders.length}__`;
		placeholders.push(`<sup>${escapeHtml(contents)}</sup>`);
		return token;
	});

	text = text.replace(/`([^`]+)`/g, (_match, contents) => {
		const token = `__CHANGELOG_INLINE_${placeholders.length}__`;
		placeholders.push(`<code>${escapeHtml(contents)}</code>`);
		return token;
	});
	text = escapeHtml(text);
	return text.replace(/__CHANGELOG_INLINE_(\d+)__/g, (_match, index) => placeholders[Number(index)]);
}

function typeTag(type) {
	return `<span class="changelog-type-tag changelog-type-${type.toLowerCase()}" data-type="${type}">${type}</span>`;
}

function renderEntry(entry) {
	const searchable = [entry.function, entry.topic, entry.text, entry.legacyText]
		.filter(Boolean)
		.join(" ");
	return `<li class="changelog-entry" data-type="${entry.type}" data-search="${escapeHtml(searchable.toLowerCase())}">${typeTag(entry.type)}<span class="changelog-entry-copy">${renderInline(entry.text || entry.legacyText || "")}</span></li>`;
}

function renderFunctionChip(entry) {
	const name = escapeHtml(entry.function);
	const search = escapeHtml(
		[entry.function, entry.topic, entry.text, entry.legacyText].filter(Boolean).join(" ").toLowerCase(),
	);
	if (!entry.href) {
		return `<span class="changelog-function-chip is-unlinked" aria-label="${name}; no wiki page is available" data-search="${search}" title="No wiki page is available"><code>${name}</code></span>`;
	}

	const href = entry.href.replace(/\.md$/, ".html");
	return `<a class="changelog-function-chip" data-search="${search}" href="${escapeHtml(href)}"><code>${name}</code></a>`;
}

function renderFunctionGroups(entries) {
	const topics = new Map();
	for (const entry of entries.filter((item) => item.function)) {
		if (!topics.has(entry.topic)) {
			topics.set(entry.topic, []);
		}
		topics.get(entry.topic).push(entry);
	}

	return [...topics.entries()]
		.map(([topic, topicEntries]) => {
			const groups = new Map();
			for (const entry of topicEntries) {
				const key = `${entry.type}\0${entry.appVersion ?? ""}`;
				if (!groups.has(key)) {
					groups.set(key, []);
				}
				groups.get(key).push(entry);
			}

			const rows = [...groups.values()]
				.map((group) => {
					const uniqueEntries = [
						...new Map(group.map((entry) => [entry.function, entry])).values(),
					];
					const contexts = [...new Set(group.map((entry) => entry.text).filter(Boolean))];
					const details = contexts.length
						? `<p class="changelog-function-context">${contexts.map(renderInline).join("; ")}</p>`
						: "";
					const version = group[0].appVersion
						? `<span class="changelog-entry-version">${escapeHtml(group[0].appVersion)}</span>`
						: "";
					const search = escapeHtml(
						[
							topic,
							group[0].type,
							...uniqueEntries.map((entry) => `${entry.function} ${entry.text}`),
						]
							.join(" ")
							.toLowerCase(),
					);
					return `<div class="changelog-function-group" data-type="${group[0].type}" data-search="${search}">${typeTag(group[0].type)}${version}${details}<div class="changelog-function-chips">${uniqueEntries.map(renderFunctionChip).join("")}</div></div>`;
				})
				.join("");
			return `<section class="changelog-topic-group" data-search="${escapeHtml(topic.toLowerCase())}"><h4>${escapeHtml(topic)}</h4>${rows}</section>`;
		})
		.join("");
}

function renderMonth(date, entries) {
	const [year, month] = date.split("-");
	const id = `month-${date}`;
	const heading = `### ${monthNames[Number(month) - 1]} {#${id}}`;
	const functions = entries.filter((entry) => entry.function);
	const otherEntries = entries.filter((entry) => !entry.function);
	const eventGroups = new Map();
	for (const entry of otherEntries) {
		const version = entry.appVersion ?? "";
		if (!eventGroups.has(version)) {
			eventGroups.set(version, []);
		}
		eventGroups.get(version).push(entry);
	}

	const events = [...eventGroups.entries()]
		.map(([version, group]) => {
			const versionHeading = version
				? `<h4 class="changelog-release-heading">${escapeHtml(version)}</h4>`
				: "";
			return `${versionHeading}<ul class="changelog-entry-list">${group.map(renderEntry).join("")}</ul>`;
		})
		.join("");
	const content = `${renderFunctionGroups(functions)}${events}`;
	return `${heading}\n<section class="changelog-month" data-date="${date}" data-year="${year}">\n${content || '<p class="changelog-empty-month">No entries.</p>'}\n</section>`;
}

function renderIndex(months) {
	const byYear = new Map();
	for (const { date } of months) {
		const year = date.slice(0, 4);
		if (!byYear.has(year)) {
			byYear.set(year, []);
		}
		byYear.get(year).push(date);
	}

	const yearLists = [...byYear.entries()]
		.map(
			([year, dates]) =>
				`<li><span class="changelog-index-year-label">${year}</span><ul>${dates
					.map((date) => {
						const [, month] = date.split("-");
						const label = `${monthNames[Number(month) - 1]} ${year}`;
						return `<li><a href="#month-${date}" data-month="${date}">${label}</a></li>`;
					})
					.join("")}</ul></li>`,
		)
		.join("");
	const options = months
		.map(({ date }) => {
			const [year, month] = date.split("-");
			return `<option value="${date}">${monthNames[Number(month) - 1]} ${year}</option>`;
		})
		.join("");

	return `<div id="changelog-controls" class="changelog-controls"></div>
<nav id="changelog-index" class="changelog-index" aria-label="Changelog months">
<label class="changelog-mobile-label" for="changelog-month-select">Jump to month</label>
<select id="changelog-month-select" class="changelog-month-select" aria-label="Jump to a month"><option value="">Select a month</option>${options}</select>
<ul class="changelog-index-years">${yearLists}</ul>
</nav>`;
}

export function renderChangelog(entries) {
	assertEntries(entries);
	const grouped = new Map();
	for (const entry of entries) {
		if (!grouped.has(entry.date)) {
			grouped.set(entry.date, []);
		}
		grouped.get(entry.date).push(entry);
	}
	const months = [...grouped.keys()].sort((left, right) => right.localeCompare(left));
	const years = [...new Set(months.map((date) => date.slice(0, 4)))];
	const latestYear = years[0];
	const visibleCountByYear = new Map();

	for (const year of years) {
		const yearMonths = months.filter((date) => date.startsWith(`${year}-`));
		visibleCountByYear.set(year, year === latestYear ? Math.min(3, yearMonths.length) : 1);
	}

	const groupedByYear = new Map();
	for (const date of months) {
		const year = date.slice(0, 4);
		if (!groupedByYear.has(year)) {
			groupedByYear.set(year, []);
		}
		groupedByYear.get(year).push(date);
	}

	const yearsMarkup = [...groupedByYear.entries()]
		.map(([year, dates]) => {
			const visibleCount = visibleCountByYear.get(year) ?? 1;
			const visible = dates.slice(0, visibleCount);
			const archived = dates.slice(visibleCount);
			const currentMonths = visible.map((date) => renderMonth(date, grouped.get(date))).join("\n\n");
			const archiveMonths = archived.map((date) => renderMonth(date, grouped.get(date))).join("\n\n");
			const archive = archived.length
				? `<details class="changelog-year-archive" id="archive-${year}">
<summary>Earlier in ${year}<span>${archived.length} ${archived.length === 1 ? "month" : "months"}</span></summary>

${archiveMonths}
</details>`
				: "";
			return `## ${year} {#year-${year}}\n\n${currentMonths}${archive ? `\n\n${archive}` : ""}`;
		})
		.join("\n\n");

	return [
		"# Changelog",
		"",
		`<p class="changelog-intro">Product updates, grouped by month. <a href="./DOCS_CHANGELOG.html">Browse recently added wiki pages</a>.</p>`,
		"",
		renderIndex(months.map((date) => ({ date }))),
		"",
		`<script src="./theme/changelog-navigation.js?v=structured-changelog-v2" defer></script>`,
		"",
		yearsMarkup,
		"",
		`<p class="changelog-json-note">The <a href="https://raw.githubusercontent.com/NilPointer-Software/bdfd-wiki/dev/external/CHANGELOG.json">public JSON changelog</a> keeps its original year/month arrays and also exposes the structured <code>_entries</code> data.</p>`,
		"",
	].join("\n");
}

export function projectLegacyFormat(entries) {
	const years = {};
	const monthRows = new Map();
	const seen = new Set();
	for (const [sequence, entry] of entries.entries()) {
		const sourceKey = `${entry.date}\0${entry.sourceId ?? entry.legacyText ?? entry.sourceText}`;
		if (seen.has(sourceKey)) {
			continue;
		}
		seen.add(sourceKey);
		const [year, month] = entry.date.split("-");
		const monthName = monthNames[Number(month) - 1].toLowerCase();
		years[year] ??= {};
		const key = `${year}-${month}`;
		monthRows.set(key, monthRows.get(key) ?? []);
		const values = entry.legacyPublicRows?.length
			? entry.legacyPublicRows
			: entry.legacyVariants?.length
				? entry.legacyVariants.map((text) => ({ text }))
				: [{ text: entry.legacyText || entry.sourceText }];
		for (const value of values) {
			monthRows.get(key).push({
				order: Number.isInteger(value.order) ? value.order : Number.POSITIVE_INFINITY,
				sequence,
				text: value.text,
			});
		}
		years[year][monthName] ??= [];
	}

	for (const [key, values] of monthRows) {
		const [year, month] = key.split("-");
		const monthName = monthNames[Number(month) - 1].toLowerCase();
		years[year][monthName] = values
			.sort((left, right) => left.order - right.order || left.sequence - right.sequence)
			.map((value) => value.text);
	}

	const result = { ...years };
	result._schemaVersion = 2;
	result._schema = schema;
	result._entries = entries;
	return result;
}

function stringify(value) {
	return `${JSON.stringify(value, null, 2)}\n`;
}

async function build({ check = false } = {}) {
	const canonical = JSON.parse(await readFile(sourcePath, "utf8"));
	if (canonical._schemaVersion !== 2 || !Array.isArray(canonical._entries)) {
		throw new Error("external/CHANGELOG.json must contain schema version 2 and _entries.");
	}
	assertEntries(canonical._entries);

	const generatedMarkdown = renderChangelog(canonical._entries);
	const publicJson = stringify(projectLegacyFormat(canonical._entries));
	const outputs = [
		[markdownPath, generatedMarkdown],
		[publicCopyPath, publicJson],
		[sourcePath, stringify(projectLegacyFormat(canonical._entries))],
	];
	const stale = [];

	for (const [file, contents] of outputs) {
		const current = await readFile(file, "utf8").catch((error) => {
			if (error.code === "ENOENT") {
				return null;
			}
			throw error;
		});
		if (current !== contents) {
			stale.push(path.relative(root, file));
			if (!check) {
				await writeFile(file, contents, "utf8");
			}
		}
	}

	if (check && stale.length) {
		throw new Error(`Generated changelog files are out of date: ${stale.join(", ")}.`);
	}

	return { entries: canonical._entries.length, months: new Set(canonical._entries.map((entry) => entry.date)).size, stale };
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
	const check = process.argv.includes("--check");
	try {
		const result = await build({ check });
		console.log(
			`${check ? "Verified" : "Generated"} changelog: ${result.entries} entries across ${result.months} months.`,
		);
	} catch (error) {
		console.error(error.message);
		process.exitCode = 1;
	}
}
