const changelogIndex = document.querySelector(".changelog-index");

if (changelogIndex) {
	const desktopViewport = window.matchMedia("(min-width: 1600px)");
	const syncIndex = () => {
		changelogIndex.open = desktopViewport.matches;
	};

	syncIndex();
	desktopViewport.addEventListener("change", syncIndex);

	const sourceYears = Array.from(changelogIndex.querySelectorAll(".changelog-index-year"));
	const accents = [
		"#a88bff",
		"#83a5ff",
		"#65cfe0",
		"#65d4b0",
		"#f0bd69",
		"#ef9bc8",
		"#bd9cff",
		"#7eb8ed",
	];
	const MAX_FOLDER_PAGES = 4;

	if (sourceYears.length) {
		const explorer = document.createElement("section");
		explorer.className = "changelog-explorer";
		explorer.setAttribute("aria-labelledby", "changelog-explorer-title");
		explorer.innerHTML = `
			<div class="changelog-explorer-heading">
				<h2 id="changelog-explorer-title">Explore updates by year</h2>
				<p>Select a year, then follow a month to its updates.</p>
			</div>
			<div class="changelog-explorer-stage" data-state="years">
				<div class="changelog-year-field" role="group" aria-label="Years"></div>
				<div class="changelog-year-detail" hidden>
					<div class="changelog-year-anchor"></div>
					<section class="changelog-month-panel" id="changelog-month-panel" aria-labelledby="changelog-month-heading">
						<div class="changelog-month-heading">
							<div>
								<h3 id="changelog-month-heading">Months</h3>
								<a class="changelog-all-updates" hidden></a>
							</div>
							<button class="changelog-years-back" type="button">
								<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
									<path d="M12 5 5 12l7 7M5 12h14" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></path>
								</svg>
								All years
							</button>
						</div>
						<nav class="changelog-month-grid" aria-label="Months"></nav>
					</section>
				</div>
			</div>
			<p class="changelog-explorer-status" aria-live="polite"></p>
		`;

		const yearField = explorer.querySelector(".changelog-year-field");
		const yearDetail = explorer.querySelector(".changelog-year-detail");
		const yearAnchor = explorer.querySelector(".changelog-year-anchor");
		const monthPanel = explorer.querySelector(".changelog-month-panel");
		const monthHeading = explorer.querySelector("#changelog-month-heading");
		const allUpdatesLink = explorer.querySelector(".changelog-all-updates");
		const monthGrid = explorer.querySelector(".changelog-month-grid");
		const backButton = explorer.querySelector(".changelog-years-back");
		const status = explorer.querySelector(".changelog-explorer-status");
		const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

		function createFolderMark(includeGlyph = false) {
			const mark = document.createElement("span");
			mark.className = "changelog-folder-mark";
			mark.setAttribute("aria-hidden", "true");

			const shell = document.createElement("span");
			shell.className = "changelog-folder-shell";

			const depth = document.createElement("span");
			depth.className = "changelog-folder-depth";

			const body = document.createElement("span");
			body.className = "changelog-folder-body";

			const pages = document.createElement("span");
			pages.className = "changelog-folder-pages";

			const face = document.createElement("span");
			face.className = "changelog-folder-face";
			if (includeGlyph) {
				const glyph = document.createElementNS("http://www.w3.org/2000/svg", "svg");
				glyph.classList.add("changelog-folder-glyph");
				glyph.setAttribute("viewBox", "0 0 192 192");
				glyph.setAttribute("aria-hidden", "true");
				glyph.setAttribute("focusable", "false");

				const brackets = document.createElementNS("http://www.w3.org/2000/svg", "path");
				brackets.setAttribute("d", "M66 62 32 96l34 34M126 62l34 34-34 34");
				brackets.setAttribute("fill", "none");
				brackets.setAttribute("stroke", "#fff");
				brackets.setAttribute("stroke-width", "11");
				brackets.setAttribute("stroke-linejoin", "miter");
				glyph.append(brackets);

				for (const x of [70, 96, 122]) {
					const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
					dot.setAttribute("cx", String(x));
					dot.setAttribute("cy", "96");
					dot.setAttribute("r", "6.5");
					dot.setAttribute("fill", "#fff");
					glyph.append(dot);
				}

				face.append(glyph);
			}

			shell.append(depth, body, pages, face);
			mark.append(shell);
			return mark;
		}

		function setFolderPages(folderMark, textAmount, maxTextAmount) {
			const relativeAmount = Math.sqrt(textAmount / maxTextAmount);
			const pageCount = Math.min(MAX_FOLDER_PAGES, Math.max(1, Math.round(1 + relativeAmount * 4)));
			const pages = folderMark.querySelector(".changelog-folder-pages");
			pages.replaceChildren(
				...Array.from({ length: pageCount }, (_, index) => {
					const page = document.createElement("span");
					page.className = "changelog-folder-page";
					page.style.setProperty("--page-order", String(index));
					page.style.setProperty("--page-offset", `${(pageCount - index - 1) * 2}px`);
					return page;
				}),
			);
		}

		function animateMove(element, from, to) {
			if (reducedMotion.matches || !from.width || !to.width || typeof element.animate !== "function") {
				return;
			}

			element.animate(
				[
					{
						transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width})`,
					},
					{ transform: "translate(0, 0) scale(1)" },
				],
				{
					duration: 520,
					easing: "cubic-bezier(0.16, 1, 0.3, 1)",
				},
			);
		}

		const entries = sourceYears
			.map((source, order) => {
				const year = source.querySelector(":scope > summary")?.textContent.trim();
				const links = Array.from(source.querySelectorAll(":scope > ul a"));
				const allUpdates = links.find((link) => link.textContent.trim() === "All updates");

				if (!year || !allUpdates) {
					return null;
				}

				const months = links
					.filter((link) => link !== allUpdates)
					.map((link) => ({
						label: link.textContent.trim(),
						href: link.getAttribute("href"),
					}))
					.filter((month) => month.label && month.href);

				const button = document.createElement("button");
				button.className = "changelog-year-link";
				button.type = "button";
				button.dataset.order = String(order);
				button.setAttribute("aria-controls", "changelog-month-panel");
				button.setAttribute("aria-expanded", "false");
				button.setAttribute("aria-label", `Explore ${year} and its ${months.length} months`);
				button.style.setProperty("--changelog-accent", accents[order % accents.length]);
				const folderMark = createFolderMark(true);
				folderMark.style.setProperty("--folder-delay", `${-order * 0.55}s`);

				const label = document.createElement("span");
				label.className = "changelog-year-label";
				label.textContent = year;

				button.append(folderMark, label);

				return {
					year,
					order,
					button,
					folderMark,
					months,
					allUpdatesHref: allUpdates.getAttribute("href"),
					accent: accents[order % accents.length],
				};
			})
			.filter(Boolean);

		if (entries.length) {
			function prepareHistory() {
				const main = document.querySelector("main");
				const missingYear = entries.find((entry) => {
					entry.yearHeading = document.getElementById(entry.year);
					return entry.yearHeading?.tagName !== "H1";
				});
				const missingMonth = entries.flatMap((entry) =>
					entry.months
						.map((month) => {
							month.heading = document.getElementById(month.href.slice(1));
							return month.heading?.tagName === "H2" ? null : `${entry.year} ${month.label}`;
						})
						.filter(Boolean),
				);

				if (!main || missingYear || missingMonth.length) {
					console.error("Unable to enhance the changelog because a year or month heading is missing.", {
						missingYear: missingYear?.year,
						missingMonth,
					});
					throw new Error("Changelog navigation could not be initialized.");
				}

				const archives = Array.from(main.querySelectorAll("details")).filter(
					(disclosure) =>
						disclosure.querySelector(":scope > summary")?.textContent.trim() === "Previous Updates",
				);

				for (const archive of archives) {
					archive.classList.add("changelog-archive");
					archive.hidden = true;
					archive.open = false;
				}

				const sections = new Map();
				for (const entry of entries) {
					entry.yearHeading.hidden = true;

					for (const month of entry.months) {
						const section = document.createElement("section");
						section.className = "changelog-month-content";
						section.hidden = true;
						month.heading.before(section);

						let node = month.heading;
						while (node) {
							const next = node.nextSibling;
							if (node !== month.heading && node.nodeType === Node.ELEMENT_NODE) {
								if (node.matches("h1, h2")) {
									break;
								}

								if (
									node.matches("details") &&
									node.querySelector(":scope > summary")?.textContent.trim() === "Previous Updates"
								) {
									break;
								}
							}

							section.append(node);
							node = next;
						}

						month.content = section;
						sections.set(month.href, section);
					}
				}

				const recentWikis = main.querySelector(".changelog-recent-wikis");
				if (recentWikis) {
					main.append(recentWikis);
				} else {
					console.error("Could not keep recently added wikis below the changelog history.");
				}

				const notes = Array.from(main.children).filter((element) =>
					element.classList.contains("admonition"),
				);
				for (const note of notes) {
					note.hidden = true;
				}

				return { archives, notes, sections };
			}

			const history = prepareHistory();
			const monthTextAmounts = entries.flatMap((entry) =>
				entry.months.map((month) => {
					month.textAmount = month.content.textContent.replace(/\s+/g, " ").trim().length;
					return month.textAmount;
				}),
			);
			const maxMonthTextAmount = Math.max(...monthTextAmounts, 1);
			const yearTextAmounts = entries.map((entry) =>
				entry.months.reduce((total, month) => total + month.textAmount, 0),
			);
			const maxYearTextAmount = Math.max(...yearTextAmounts, 1);
			entries.forEach((entry, order) =>
				setFolderPages(entry.folderMark, yearTextAmounts[order], maxYearTextAmount),
			);

			let activeEntry = null;

			function hideHistory() {
				for (const section of history.sections.values()) {
					section.hidden = true;
				}
				for (const entry of entries) {
					entry.yearHeading.hidden = true;
				}
				for (const archive of history.archives) {
					archive.hidden = true;
					archive.open = false;
				}
				for (const note of history.notes) {
					note.hidden = true;
				}
			}

			function showMonth(entry, month) {
				hideHistory();
				entry.yearHeading.hidden = false;
				month.content.hidden = false;

				const archive = month.content.closest(".changelog-archive");
				if (archive) {
					archive.hidden = false;
					archive.open = true;
				}

				status.textContent = `Showing ${month.label} ${entry.year} updates.`;
				requestAnimationFrame(() => month.content.scrollIntoView({ block: "start" }));
			}

			function showYearUpdates(entry) {
				hideHistory();
				entry.yearHeading.hidden = false;

				for (const month of entry.months) {
					month.content.hidden = false;
					const archive = month.content.closest(".changelog-archive");
					if (archive) {
						archive.hidden = false;
						archive.open = true;
					}
				}

				status.textContent = `Showing all ${entry.year} updates.`;
				requestAnimationFrame(() => entry.yearHeading.scrollIntoView({ block: "start" }));
			}

			function makeMonthLink(month, entry, monthOrder) {
				const link = document.createElement("a");
				link.className = "changelog-month-link";
				link.href = month.href;
				link.style.setProperty(
					"--changelog-accent",
					accents[(entry.order + monthOrder + 1) % accents.length],
				);

				const folderMark = createFolderMark();
				setFolderPages(folderMark, month.textAmount, maxMonthTextAmount);
				const label = document.createElement("span");
				label.className = "changelog-month-label";
				label.textContent = month.label;
				link.append(folderMark, label);

				link.addEventListener("click", () => {
					status.textContent = `Opening ${month.label} ${entry.year} updates.`;
				});

				return link;
			}

			function syncCurrentMonth(hash) {
				for (const link of monthGrid.querySelectorAll("a")) {
					if (link.getAttribute("href") === hash) {
						link.setAttribute("aria-current", "location");
					} else {
						link.removeAttribute("aria-current");
					}
				}
			}

			function showYear(entry, { animate = true, focus = false } = {}) {
				if (activeEntry && activeEntry !== entry) {
					showYears({ animate: false, focus: false });
				}

				const folderMark = entry.folderMark;
				const from = folderMark.getBoundingClientRect();

				yearField.hidden = true;
				yearDetail.hidden = false;
				const selectedYear = document.createElement("span");
				selectedYear.className = "changelog-selected-year";
				selectedYear.textContent = entry.year;
				yearAnchor.replaceChildren(folderMark, selectedYear);
				entry.button.setAttribute("aria-expanded", "true");
				folderMark.style.setProperty("--changelog-accent", entry.accent);
				monthPanel.style.setProperty("--changelog-accent", entry.accent);
				monthHeading.textContent = `Months in ${entry.year}`;
				allUpdatesLink.href = entry.allUpdatesHref;
				allUpdatesLink.textContent = `View all of ${entry.year}`;
				allUpdatesLink.hidden = false;
				monthGrid.setAttribute("aria-label", `Months in ${entry.year}`);
				monthGrid.replaceChildren(...entry.months.map((month, order) => makeMonthLink(month, entry, order)));
				explorer.dataset.state = "months";
				activeEntry = entry;

				const to = folderMark.getBoundingClientRect();
				if (animate) {
					animateMove(folderMark, from, to);
				}

				syncCurrentMonth(window.location.hash);
				status.textContent = `Months in ${entry.year} are shown. Choose one to read its updates.`;
				if (focus) {
					requestAnimationFrame(() => {
						if (activeEntry === entry && folderMark.isConnected) {
							backButton.focus({ preventScroll: true });
						}
					});
				}
			}

			function showYears({ animate = true, focus = true, clearHash = false } = {}) {
				if (!activeEntry) {
					return;
				}

				hideHistory();
				const entry = activeEntry;
				const button = entry.button;
				const folderMark = entry.folderMark;
				const from = folderMark.getBoundingClientRect();

				button.setAttribute("aria-expanded", "false");
				yearDetail.hidden = true;
				yearField.hidden = false;
				yearAnchor.replaceChildren();
				folderMark.style.removeProperty("--changelog-accent");
				button.insertBefore(folderMark, button.firstChild);
				explorer.dataset.state = "years";
				activeEntry = null;

				const to = folderMark.getBoundingClientRect();
				if (animate) {
					animateMove(folderMark, from, to);
				}
				if (focus) {
					button.focus();
				}
				if (clearHash && window.location.hash) {
					window.history.replaceState(
						null,
						"",
						window.location.pathname + window.location.search,
					);
				}
				status.textContent = "Choose a year to browse its updates.";
			}

			for (const entry of entries) {
				entry.button.addEventListener("click", () => {
					if (activeEntry === entry) {
						showYears({ clearHash: true });
					} else {
						showYear(entry, { focus: true });
					}
				});
				yearField.append(entry.button);
			}

			backButton.addEventListener("click", () => showYears({ clearHash: true }));
			document.addEventListener("keydown", (event) => {
				if (event.key === "Escape" && activeEntry) {
					event.preventDefault();
					showYears({ clearHash: true });
				}
			});

			function syncWithHash() {
				const hash = window.location.hash;
				if (!hash) {
					if (activeEntry) {
						showYears({ animate: false, focus: false });
					}
					return;
				}

				const entry = entries.find(
					(candidate) =>
						candidate.allUpdatesHref === hash ||
						candidate.months.some((month) => month.href === hash),
				);

				if (entry) {
					if (activeEntry !== entry) {
						showYear(entry, { animate: false, focus: false });
					}

					const month = entry.months.find((candidate) => candidate.href === hash);
					if (month) {
						syncCurrentMonth(hash);
						showMonth(entry, month);
					} else {
						syncCurrentMonth("");
						showYearUpdates(entry);
					}
				}
			}

			changelogIndex.before(explorer);
			changelogIndex.hidden = true;
			window.addEventListener("hashchange", syncWithHash);
			syncWithHash();
		}
	}
}
