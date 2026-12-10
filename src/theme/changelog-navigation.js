(() => {
	const main = document.querySelector("main");
	const index = document.getElementById("changelog-index");
	const monthSelect = document.getElementById("changelog-month-select");

	if (!main || !index || !monthSelect) {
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
	const state = { month: "" };

	function syncIndex() {
		for (const link of indexLinks) {
			if (link.dataset.month === state.month) {
				link.setAttribute("aria-current", "location");
			} else {
				link.removeAttribute("aria-current");
			}
		}
		monthSelect.value = monthByDate.has(state.month) ? state.month : "";
	}

	function parseHash() {
		const hash = window.location.hash.slice(1);
		if (hash.startsWith("updates:")) {
			const params = new URLSearchParams(hash.slice("updates:".length));
			const date = params.get("month") ?? "";
			return monthByDate.has(date) ? date : "";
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
		return monthByDate.has(date) ? date : "";
	}

	function updateUrl({ push = false } = {}) {
		const hash = state.month ? `#updates:month=${encodeURIComponent(state.month)}` : "";
		const url = `${window.location.pathname}${window.location.search}${hash}`;
		if (push) {
			window.history.pushState(null, "", url);
		} else {
			window.history.replaceState(null, "", url);
		}
	}

	function openMonth(date, { scroll = false, focus = false } = {}) {
		const month = monthByDate.get(date);
		if (!month) {
			return;
		}
		const archive = month.content.closest(".changelog-year-archive");
		if (archive) {
			archive.open = true;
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
		syncIndex();
		updateUrl({ push });
		openMonth(date, { scroll, focus: true });
	}

	function syncFromHash({ scroll = true } = {}) {
		const isUpdatesHash = window.location.hash.startsWith("#updates:");
		state.month = parseHash();
		syncIndex();
		if (state.month) {
			openMonth(state.month, { scroll, focus: true });
		}
		if (isUpdatesHash) {
			updateUrl();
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

	window.addEventListener("hashchange", () => syncFromHash());
	window.addEventListener("popstate", () => syncFromHash());

	syncFromHash({ scroll: Boolean(window.location.hash) });
})();
