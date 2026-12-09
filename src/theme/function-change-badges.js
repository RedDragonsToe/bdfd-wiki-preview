(function addRecentFunctionChangeBadges() {
	const sidebar = document.getElementById("sidebar");
	const brandLink = document.querySelector(".navbar-brand[href]");

	if (!sidebar || !brandLink) {
		console.error("Could not highlight recent function changes because the page navigation is missing.");
		return;
	}

	const changelogUrl = new URL("CHANGELOG.html", brandLink.href);

	function getFunctionSlug(href, baseUrl) {
		if (!href) {
			return null;
		}

		const functionUrl = new URL(href, baseUrl);
		return functionUrl.pathname.match(/\/bdscript\/([^/]+)\.html$/)?.[1] ?? null;
	}

	async function loadRecentFunctionChanges() {
		let sourceDocument = document;

		if (window.location.pathname.toLowerCase() !== changelogUrl.pathname.toLowerCase()) {
			const response = await fetch(changelogUrl);
			if (!response.ok) {
				throw new Error(`The changelog request failed with status ${response.status}.`);
			}

			const html = await response.text();
			sourceDocument = new DOMParser().parseFromString(html, "text/html");
		}

		const functionsSection = Array.from(
			sourceDocument.querySelectorAll(".changelog-disclosure"),
		).find(
			(section) =>
				section.querySelector(":scope > summary .changelog-title")?.textContent.trim() ===
				"BDScript functions",
		);

		if (!functionsSection) {
			throw new Error("The latest BDScript functions section was not found in the changelog.");
		}

		const functionStatuses = new Map();
		for (const item of functionsSection.querySelectorAll("li")) {
			const change = item.textContent.trim().match(/^(Added|Updated)\s/);
			if (!change) {
				continue;
			}

			const link = item.querySelector("a[href]");
			if (!link) {
				continue;
			}

			const slug = getFunctionSlug(link.getAttribute("href"), changelogUrl);
			if (slug) {
				if (!functionStatuses.has(slug) || change[1] === "Added") {
					functionStatuses.set(slug, change[1]);
				}
			}
		}

		if (!functionStatuses.size) {
			throw new Error("No added or updated BDScript function links were found in the latest changelog section.");
		}

		return { functionStatuses, functionsSection };
	}

	loadRecentFunctionChanges()
		.then(({ functionStatuses, functionsSection }) => {
			if (window.location.pathname.toLowerCase() === changelogUrl.pathname.toLowerCase()) {
				for (const item of functionsSection.querySelectorAll("li")) {
					const change = item.textContent.trim().match(/^(Added|Updated)\s/);
					if (!change || item.querySelector(".function-change-changelog-badge")) {
						continue;
					}

					const badge = document.createElement("span");
					badge.className = "function-change-badge function-change-changelog-badge";
					badge.textContent = change[1] === "Added" ? "New" : "Updated";
					item.append(document.createTextNode(" "), badge);
				}
			}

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
					badge.textContent = status === "Added" ? "New" : "Updated";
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
