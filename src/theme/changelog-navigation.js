(() => {
	const main = document.querySelector("main");
	const controls = document.getElementById("changelog-controls");
	const index = document.getElementById("changelog-index");
	const monthSelect = document.getElementById("changelog-month-select");

	if (!main || !controls || !index || !monthSelect) {
		console.error("Could not initialize changelog navigation because required page elements are missing.");
		return;
	}

	const firstYear = main.querySelector("h2[id^='year-']");
	if (!firstYear) {
		console.error("Could not initialize changelog navigation because the year history is missing.");
		return;
	}

	const layout = document.createElement("div");
	layout.className = "changelog-layout";
	const history = document.createElement("div");
	history.className = "changelog-history";
	let historyNode = firstYear;
	while (historyNode && !historyNode.classList.contains("changelog-json-note")) {
		const next = historyNode.nextElementSibling;
		history.append(historyNode);
		historyNode = next;
	}
	index.replaceWith(layout);
	layout.append(index, history);

	const months = Array.from(main.querySelectorAll(".changelog-month")).map((content) => ({
		content,
		date: content.dataset.date,
		heading: document.getElementById(`month-${content.dataset.date}`),
	}));
	const invalidMonth = months.find((month) => !month.date || !month.heading);
	if (!months.length || invalidMonth) {
		console.error("Could not initialize changelog navigation because a month heading is missing.", invalidMonth);
		return;
	}

	const monthByDate = new Map(months.map((month) => [month.date, month]));
	const indexLinks = Array.from(index.querySelectorAll("a[data-month]"));
	const archives = Array.from(main.querySelectorAll(".changelog-year-archive"));
	const archiveDefaults = new Map(archives.map((archive) => [archive, archive.open]));
	const programmaticToggles = new WeakSet();
	const queryInput = document.createElement("input");
	queryInput.type = "search";
	queryInput.id = "changelog-search";
	queryInput.autocomplete = "off";
	queryInput.placeholder = "Search updates or functions";
	queryInput.setAttribute("aria-label", "Search changelog");

	const queryLabel = document.createElement("label");
	queryLabel.htmlFor = queryInput.id;
	queryLabel.textContent = "Search";

	const typeSelect = document.createElement("select");
	typeSelect.id = "changelog-type-filter";
	typeSelect.setAttribute("aria-label", "Filter by update type");
	for (const [value, label] of [["", "All types"], ["New", "New"], ["Improved", "Improved"], ["Fix", "Fix"], ["Removed", "Removed"], ["Deprecated", "Deprecated"], ["Limits", "Limits"], ["App", "App"]]) {
		const option = document.createElement("option");
		option.value = value;
		option.textContent = label;
		typeSelect.append(option);
	}

	const typeLabel = document.createElement("label");
	typeLabel.htmlFor = typeSelect.id;
	typeLabel.textContent = "Type";

	const queryField = document.createElement("div");
	queryField.className = "changelog-filter-field";
	queryField.append(queryLabel, queryInput);

	const typeField = document.createElement("div");
	typeField.className = "changelog-filter-field";
	typeField.append(typeLabel, typeSelect);

	const filterRow = document.createElement("div");
	filterRow.className = "changelog-filter-row";
	filterRow.append(queryField, typeField);

	const resultStatus = document.createElement("p");
	resultStatus.className = "changelog-filter-status";
	resultStatus.setAttribute("role", "status");
	resultStatus.setAttribute("aria-live", "polite");

	controls.replaceChildren(filterRow, resultStatus);

	let state = { month: "", type: "", query: "" };
	let filterActive = false;

	function hasFilters() {
		return Boolean(state.type || state.query.trim());
	}

	function setArchiveOpen(archive, open) {
		if (archive.open === open) {
			return;
		}
		programmaticToggles.add(archive);
		archive.open = open;
	}

	for (const archive of archives) {
		archive.addEventListener("toggle", () => {
			if (programmaticToggles.has(archive)) {
				programmaticToggles.delete(archive);
				return;
			}
			archiveDefaults.set(archive, archive.open);
		});
	}

	function matchesType(element) {
		return !state.type || element.dataset.type === state.type;
	}

	function applyFilters() {
		const query = state.query.trim().toLocaleLowerCase();
		const filtering = hasFilters();
		let visibleChanges = 0;
		let visibleMonths = 0;

		for (const month of months) {
			let monthChanges = 0;
			for (const entry of month.content.querySelectorAll(".changelog-entry")) {
				const visible = matchesType(entry) && (!query || entry.dataset.search.includes(query));
				entry.hidden = !visible;
				if (visible) {
					monthChanges += 1;
				}
			}

			for (const group of month.content.querySelectorAll(".changelog-function-group")) {
				if (!matchesType(group)) {
					group.hidden = true;
					for (const chip of group.querySelectorAll(".changelog-function-chip")) {
						chip.hidden = true;
					}
					continue;
				}

				const topic = group.closest(".changelog-topic-group")?.querySelector("h4")?.textContent.toLocaleLowerCase() ?? "";
				const context = group.querySelector(".changelog-function-context")?.textContent.toLocaleLowerCase() ?? "";
				const groupContextMatches = Boolean(query && (topic.includes(query) || context.includes(query)));
				let visibleChips = 0;
				for (const chip of group.querySelectorAll(".changelog-function-chip")) {
					const visible = !query || groupContextMatches || chip.dataset.search.includes(query);
					chip.hidden = !visible;
					if (visible) {
						visibleChips += 1;
					}
				}
				group.hidden = visibleChips === 0;
				monthChanges += visibleChips;
			}

			for (const topic of month.content.querySelectorAll(".changelog-topic-group")) {
				topic.hidden = !Array.from(topic.querySelectorAll(".changelog-function-group")).some(
					(group) => !group.hidden,
				);
			}

			const visible = monthChanges > 0;
			month.content.hidden = !visible;
			month.heading.hidden = !visible;
			if (visible) {
				visibleMonths += 1;
				visibleChanges += monthChanges;
			}
		}

		for (const archive of archives) {
			const hasVisibleMonth = Array.from(archive.querySelectorAll(".changelog-month")).some(
				(month) => !month.hidden,
			);
			archive.hidden = filtering && !hasVisibleMonth;
			if (filtering) {
				setArchiveOpen(archive, hasVisibleMonth);
			} else if (filterActive) {
				setArchiveOpen(archive, archiveDefaults.get(archive) ?? false);
			}
		}

		for (const link of indexLinks) {
			const visible = !monthByDate.get(link.dataset.month)?.content.hidden;
			link.hidden = !visible;
			if (link.dataset.month === state.month && visible) {
				link.setAttribute("aria-current", "location");
			} else {
				link.removeAttribute("aria-current");
			}
		}

		for (const yearItem of index.querySelectorAll(".changelog-index-years > li")) {
			yearItem.hidden = !Array.from(yearItem.querySelectorAll("a[data-month]")).some(
				(link) => !link.hidden,
			);
		}

		monthSelect.value = monthByDate.has(state.month) ? state.month : "";
		resultStatus.textContent = visibleChanges
			? `Showing ${visibleChanges} ${visibleChanges === 1 ? "change" : "changes"} across ${visibleMonths} ${visibleMonths === 1 ? "month" : "months"}.`
			: "No updates match. Clear the search or choose a different type.";
		filterActive = filtering;
	}

	function parseHash() {
		const hash = window.location.hash.slice(1);
		if (hash.startsWith("updates:")) {
			const params = new URLSearchParams(hash.slice("updates:".length));
			return {
				month: params.get("month") ?? "",
				type: params.get("type") ?? "",
				query: params.get("q") ?? "",
			};
		}

		let targetId = hash;
		try {
			targetId = decodeURIComponent(hash);
		} catch {
			targetId = hash;
		}
		const directDate = targetId.match(/^month-(\d{4}-\d{2})$/)?.[1];
		const target = document.getElementById(targetId);
		const date = directDate ?? target?.closest(".changelog-month")?.dataset.date ?? "";
		return { month: monthByDate.has(date) ? date : "", type: "", query: "" };
	}

	function hashForState() {
		const params = new URLSearchParams();
		if (state.month) {
			params.set("month", state.month);
		}
		if (state.type) {
			params.set("type", state.type);
		}
		if (state.query.trim()) {
			params.set("q", state.query.trim());
		}
		return params.size ? `#updates:${params.toString()}` : "";
	}

	function updateUrl({ push = false } = {}) {
		const url = `${window.location.pathname}${window.location.search}${hashForState()}`;
		if (push) {
			window.history.pushState(null, "", url);
		} else {
			window.history.replaceState(null, "", url);
		}
	}

	function openMonth(date, { scroll = false, focus = false } = {}) {
		const month = monthByDate.get(date);
		if (!month || month.content.hidden) {
			return;
		}
		const archive = month.content.closest(".changelog-year-archive");
		if (archive) {
			setArchiveOpen(archive, true);
		}
		if (scroll) {
			const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			month.heading.scrollIntoView({
				block: "start",
				behavior: reducedMotion ? "auto" : "smooth",
			});
			if (focus) {
				month.heading.tabIndex = -1;
				month.heading.focus({ preventScroll: true });
			}
		}
	}

	function navigateToMonth(date, { push = true, scroll = true } = {}) {
		if (!monthByDate.has(date)) {
			return;
		}
		state.month = date;
		applyFilters();
		updateUrl({ push });
		openMonth(date, { scroll, focus: true });
	}

	function syncFromHash({ scroll = true } = {}) {
		state = parseHash();
		queryInput.value = state.query;
		typeSelect.value = state.type;
		applyFilters();
		if (state.month) {
			openMonth(state.month, { scroll, focus: true });
		}
	}

	index.addEventListener("click", (event) => {
		const link = event.target.closest("a[data-month]");
		if (!link) {
			return;
		}
		event.preventDefault();
		navigateToMonth(link.dataset.month);
	});

	monthSelect.addEventListener("change", () => {
		if (monthSelect.value) {
			navigateToMonth(monthSelect.value);
		}
	});

	queryInput.addEventListener("input", () => {
		state.query = queryInput.value;
		applyFilters();
		updateUrl();
	});

	typeSelect.addEventListener("change", () => {
		state.type = typeSelect.value;
		applyFilters();
		updateUrl();
	});

	window.addEventListener("hashchange", () => syncFromHash());
	window.addEventListener("popstate", () => syncFromHash());

	syncFromHash({ scroll: Boolean(window.location.hash) });
})();
