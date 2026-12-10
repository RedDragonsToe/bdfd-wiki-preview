import assert from "node:assert/strict";
import test from "node:test";
import { projectLegacyFormat, renderChangelog } from "./build-changelog.mjs";

const entry = (date, overrides = {}) => ({
	date,
	type: "New",
	topic: "Messages and polls",
	function: "$example[]",
	text: "",
	href: "./bdscript/example.md",
	sourceId: `${date}-source`,
	sourceText: "Added $example[].",
	legacyText: "Added $example[].",
	...overrides,
});

test("renders one flat archive per year and leaves the newest three months visible", () => {
	const entries = [
		entry("2026-12"),
		entry("2026-11"),
		entry("2026-10"),
		entry("2026-09"),
		entry("2025-12"),
		entry("2025-11"),
	];
	const markdown = renderChangelog(entries);

	assert.equal((markdown.match(/<details class="changelog-year-archive"/g) ?? []).length, 2);
	let detailsDepth = 0;
	let maxDetailsDepth = 0;
	for (const tag of markdown.match(/<\/?details\b[^>]*>/g) ?? []) {
		detailsDepth += tag.startsWith("</") ? -1 : 1;
		maxDetailsDepth = Math.max(maxDetailsDepth, detailsDepth);
	}
	assert.equal(maxDetailsDepth, 1);
	assert.ok(markdown.indexOf("### December {#month-2026-12}") < markdown.indexOf('<details class="changelog-year-archive" id="archive-2026">'));
	assert.ok(markdown.indexOf("### October {#month-2026-10}") < markdown.indexOf('<details class="changelog-year-archive" id="archive-2026">'));
	assert.ok(markdown.indexOf("### September {#month-2026-09}") > markdown.indexOf('<details class="changelog-year-archive" id="archive-2026">'));
	assert.ok(markdown.indexOf("### December {#month-2025-12}") < markdown.indexOf('<details class="changelog-year-archive" id="archive-2025">'));
	assert.ok(markdown.indexOf("### November {#month-2025-11}") > markdown.indexOf('<details class="changelog-year-archive" id="archive-2025">'));
});

test("groups function changes into linked chips and preserves legacy public arrays", () => {
	const entries = [
		entry("2026-12"),
		entry("2026-12", {
			function: "$other[]",
			href: "./bdscript/other.md",
			sourceId: "second-source",
			sourceText: "Added $other[].",
			legacyText: "Added $other[].",
		}),
		entry("2025-12", {
			function: undefined,
			type: "Fix",
			topic: "App",
			text: "Corrected the editor.",
			href: undefined,
			sourceId: "release-line",
			sourceText: "Fixed the editor.",
			legacyText: "Fixed the editor.",
		}),
	];
	const markdown = renderChangelog(entries);
	const publicJson = projectLegacyFormat(entries);

	assert.equal((markdown.match(/class="changelog-function-group changelog-function-group-added"/g) ?? []).length, 1);
	assert.match(markdown, /href="\.\/bdscript\/example\.html"><span class="changelog-function-action">Added<\/span> <code>\$example\[\]<\/code><\/a>/);
	assert.match(markdown, /href="\.\/bdscript\/other\.html"><span class="changelog-function-action">Added<\/span> <code>\$other\[\]<\/code><\/a>/);
	assert.deepEqual(publicJson["2026"].december, ["Added $example[].", "Added $other[]."]);
	assert.deepEqual(publicJson["2025"].december, ["Fixed the editor."]);
	assert.equal(publicJson._schemaVersion, 2);
	assert.equal(publicJson._entries, entries);
});

test("rejects dates or change types outside the published schema", () => {
	assert.throws(() => renderChangelog([entry("2026-13")]), /invalid month date/);
	assert.throws(() => renderChangelog([entry("2026-12", { type: "Updated" })]), /unsupported type/);
});

test("renders Deprecated independently from Removed", () => {
	const markdown = renderChangelog([
		entry("2026-12", {
			function: undefined,
			type: "Removed",
			topic: "BDScript functions",
			text: "The function was removed.",
			sourceId: "removed-function",
			sourceText: "Removed the function.",
		}),
		entry("2026-11", {
			type: "Deprecated",
			text: "The function was deprecated.",
			sourceId: "deprecated-function",
			sourceText: "Deprecated the function.",
		}),
	]);

	assert.match(markdown, /class="changelog-type-tag changelog-type-removed" data-type="Removed">Removed<\/span>/);
	assert.match(markdown, /class="changelog-type-tag changelog-type-deprecated" data-type="Deprecated">Deprecated<\/span>/);
});

test("labels new function chips as Added without rendering changelog filters", () => {
	const markdown = renderChangelog([
		entry("2026-12"),
		entry("2026-12", {
			function: "$other[]",
			href: "./bdscript/other.md",
			sourceId: "second-function",
			sourceText: "Added $other[].",
			legacyText: "Added $other[].",
		}),
	]);

	assert.match(markdown, /<span class="changelog-function-action">Added<\/span> <code>\$example\[\]<\/code>/);
	assert.match(markdown, /<span class="changelog-function-action">Added<\/span> <code>\$other\[\]<\/code>/);
	assert.doesNotMatch(markdown, /changelog-type-tag changelog-type-new/);
	assert.equal((markdown.match(/class="changelog-function-action">Added<\/span>/g) ?? []).length, 2);
	assert.match(markdown, /id="changelog-month-select"/);
	assert.doesNotMatch(markdown, /changelog-controls|changelog-search|changelog-type-filter|data-search=/);
});

test("keeps matched public JSON rows in their original month order", () => {
	const publicJson = projectLegacyFormat([
		entry("2026-12", {
			legacyPublicRows: [{ text: "Second historical row", order: 1 }],
		}),
		entry("2026-12", {
			function: "$other[]",
			sourceId: "first-source",
			legacyPublicRows: [{ text: "First historical row", order: 0 }],
		}),
		entry("2026-12", {
			function: "$new[]",
			sourceId: "new-source",
			legacyText: "Added $new[].",
		}),
	]);

	assert.deepEqual(publicJson["2026"].december, [
		"First historical row",
		"Second historical row",
		"Added $new[].",
	]);
});

test("keeps an app release under its version without splitting its copy", () => {
	const markdown = renderChangelog([
		entry("2026-12", {
			function: undefined,
			type: "App",
			topic: "App",
			text: "A faster editor, syntax highlighting, autocomplete, and stability fixes.",
			appVersion: "v2.13.1",
			sourceId: "release-v2.13.1",
			sourceText: "Released BDFD app v2.13.1 with a faster editor, syntax highlighting, autocomplete, and stability fixes.",
			legacyText: "Released BDFD app v2.13.1 with a faster editor, syntax highlighting, autocomplete, and stability fixes.",
		}),
	]);

	assert.match(markdown, /<h4 class="changelog-release-heading">v2\.13\.1<\/h4>/);
	assert.equal((markdown.match(/class="changelog-entry"/g) ?? []).length, 1);
	assert.match(markdown, /A faster editor, syntax highlighting, autocomplete, and stability fixes\./);
});
