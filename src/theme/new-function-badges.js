(function addRecentlyAddedFunctionBadges() {
	const sidebar = document.getElementById("sidebar");
	const brandLink = document.querySelector(".navbar-brand[href]");

	if (!sidebar || !brandLink) {
		console.error("Could not highlight recently added functions because the page navigation is missing.");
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

	async function loadRecentlyAddedFunctions() {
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

		const functionSlugs = new Set();
		for (const item of functionsSection.querySelectorAll("li")) {
			if (!item.textContent.trim().startsWith("Added ")) {
				continue;
			}

			const link = item.querySelector("a[href]");
			if (!link) {
				continue;
			}

			const slug = getFunctionSlug(link.getAttribute("href"), changelogUrl);
			if (slug) {
				functionSlugs.add(slug);
			}
		}

		if (!functionSlugs.size) {
			throw new Error("No newly added BDScript function links were found in the latest changelog section.");
		}

		return { functionSlugs, functionsSection };
	}

	loadRecentlyAddedFunctions()
		.then(({ functionSlugs, functionsSection }) => {
			if (window.location.pathname.toLowerCase() === changelogUrl.pathname.toLowerCase()) {
				for (const item of functionsSection.querySelectorAll("li")) {
					const link = item.querySelector("a[href]");
					const slug = link && getFunctionSlug(link.getAttribute("href"), changelogUrl);
					if (
						!slug ||
						!functionSlugs.has(slug) ||
						item.querySelector(".new-function-changelog-badge")
					) {
						continue;
					}

					const badge = document.createElement("span");
					badge.className = "new-function-badge new-function-changelog-badge";
					badge.textContent = "New";
					link.after(document.createTextNode(" "), badge);
				}
			}

			function markSidebarLinks() {
				for (const link of sidebar.querySelectorAll("a[href]")) {
					const slug = getFunctionSlug(link.href, window.location.href);
					if (!slug || !functionSlugs.has(slug) || link.classList.contains("new-function-link")) {
						continue;
					}

					link.classList.add("new-function-link");
					const label = document.createElement("span");
					label.className = "new-function-link-label";
					while (link.firstChild) {
						label.append(link.firstChild);
					}

					const badge = document.createElement("span");
					badge.className = "new-function-badge";
					badge.textContent = "New";
					link.append(label, document.createTextNode(" "), badge);
				}
			}

			const observer = new MutationObserver(markSidebarLinks);
			observer.observe(sidebar, { childList: true, subtree: true });
			markSidebarLinks();
		})
		.catch((error) => {
			console.error("Could not highlight recently added BDScript functions.", error);
		});
})();
