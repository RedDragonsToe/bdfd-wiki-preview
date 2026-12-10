(function addRecentFunctionChangeBadges() {
	const sidebar = document.getElementById("sidebar");
	const brandLink = document.querySelector(".navbar-brand[href]");

	if (!sidebar || !brandLink) {
		console.error("Could not highlight recent function changes because the page navigation is missing.");
		return;
	}

	const changelogUrl = new URL("CHANGELOG.html", brandLink.href);
	const changelogDataUrl = new URL("CHANGELOG.json", changelogUrl);

	function getFunctionSlug(href, baseUrl) {
		if (!href) {
			return null;
		}

		const htmlHref = href.replace(/\.md(?=[?#]|$)/, ".html");
		const functionUrl = new URL(htmlHref, baseUrl);
		return functionUrl.pathname.match(/\/(?:bdscript|callbacks|premium)\/([^/]+)\.html$/)?.[1] ?? null;
	}

	async function loadRecentFunctionChanges() {
		const response = await fetch(changelogDataUrl);
		if (!response.ok) {
			throw new Error(`The changelog data request failed with status ${response.status}.`);
		}

		const data = await response.json();
		if (!Array.isArray(data._entries) || !data._entries.length) {
			throw new Error("The changelog JSON does not contain structured _entries.");
		}

		const functionStatuses = new Map();
		const entries = data._entries
			.map((entry, order) => ({ entry, order }))
			.filter(({ entry }) => entry.function && entry.href)
			.sort(
				(left, right) =>
					right.entry.date.localeCompare(left.entry.date) || left.order - right.order,
			);

		for (const { entry } of entries) {
			const slug = getFunctionSlug(entry.href, changelogUrl);
			if (!slug || functionStatuses.has(slug)) {
				continue;
			}
			functionStatuses.set(
				slug,
				entry.type === "New" ? "New" : entry.type === "Improved" ? "Updated" : null,
			);
		}

		if (!functionStatuses.size) {
			throw new Error("No function records with documentation links were found in the changelog JSON.");
		}

		return functionStatuses;
	}

	loadRecentFunctionChanges()
		.then((functionStatuses) => {
			function markSidebarLinks() {
				for (const link of sidebar.querySelectorAll("a[href]")) {
					const slug = getFunctionSlug(link.href, window.location.href);
					const status = functionStatuses.get(slug);
					if (!slug || !status || link.classList.contains("function-change-link")) {
						continue;
					}

					link.classList.add("function-change-link");
					const label = document.createElement("span");
					label.className = "function-change-link-label";
					while (link.firstChild) {
						label.append(link.firstChild);
					}

					const badge = document.createElement("span");
					badge.className = "function-change-badge";
					badge.textContent = status;
					link.append(label, document.createTextNode(" "), badge);
				}
			}

			const observer = new MutationObserver(markSidebarLinks);
			observer.observe(sidebar, { childList: true, subtree: true });
			markSidebarLinks();
		})
		.catch((error) => {
			console.error("Could not highlight recent BDScript function changes.", error);
		});
})();
