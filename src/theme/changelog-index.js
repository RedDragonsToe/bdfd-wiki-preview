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

		function createFigureMark() {
			const mark = document.createElement("span");
			mark.className = "changelog-figure-mark";
			mark.setAttribute("aria-hidden", "true");
			mark.innerHTML = `
				<svg viewBox="0 0 96 96" focusable="false">
					<path class="figure-shell" d="M48 4 87 27v42L48 92 9 69V27Z"></path>
					<path class="figure-facets" d="M48 4v44m39-21L48 48 9 27m39 21v44"></path>
					<path class="figure-code" d="m36 34-8 8 8 8m24-16 8 8-8 8"></path>
					<circle class="figure-dot" cx="43" cy="42" r="2.2"></circle>
					<circle class="figure-dot" cx="48" cy="42" r="2.2"></circle>
					<circle class="figure-dot" cx="53" cy="42" r="2.2"></circle>
				</svg>
			`;
			return mark;
		}

		function animateMove(button, from, to) {
			if (reducedMotion.matches || !from.width || !to.width || typeof button.animate !== "function") {
				return;
			}

			button.animate(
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
				button.className = "changelog-figure changelog-year-figure";
				button.type = "button";
				button.dataset.order = String(order);
				button.setAttribute("aria-controls", "changelog-month-panel");
				button.setAttribute("aria-expanded", "false");
				button.setAttribute("aria-label", `Explore ${year} and its ${months.length} months`);
				button.style.setProperty("--figure-accent", accents[order % accents.length]);
				button.style.setProperty("--float-delay", `${-order * 0.43}s`);

				const label = document.createElement("span");
				label.className = "changelog-year-label";
				label.textContent = year;

				button.append(createFigureMark(), label);

				return {
					year,
					order,
					button,
					months,
					allUpdatesHref: allUpdates.getAttribute("href"),
					accent: accents[order % accents.length],
				};
			})
			.filter(Boolean);

		if (entries.length) {
			let activeEntry = null;

			function makeMonthLink(month, entry, monthOrder) {
				const link = document.createElement("a");
				link.className = "changelog-month-figure";
				link.href = month.href;
				link.style.setProperty(
					"--figure-accent",
					accents[(entry.order + monthOrder + 1) % accents.length],
				);
				link.style.setProperty("--float-delay", `${-monthOrder * 0.37}s`);

				const label = document.createElement("span");
				label.className = "changelog-month-label";
				label.textContent = month.label;
				link.append(createFigureMark(), label);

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

				const button = entry.button;
				const from = button.getBoundingClientRect();

				yearField.hidden = true;
				yearDetail.hidden = false;
				yearAnchor.replaceChildren(button);
				button.classList.add("is-selected");
				button.setAttribute("aria-expanded", "true");
				monthPanel.style.setProperty("--figure-accent", entry.accent);
				monthHeading.textContent = `Months in ${entry.year}`;
				allUpdatesLink.href = entry.allUpdatesHref;
				allUpdatesLink.textContent = `View all of ${entry.year}`;
				allUpdatesLink.hidden = false;
				monthGrid.setAttribute("aria-label", `Months in ${entry.year}`);
				monthGrid.replaceChildren(...entry.months.map((month, order) => makeMonthLink(month, entry, order)));
				explorer.dataset.state = "months";
				activeEntry = entry;

				const to = button.getBoundingClientRect();
				if (animate) {
					animateMove(button, from, to);
				}

				syncCurrentMonth(window.location.hash);
				status.textContent = `Months in ${entry.year} are shown. Choose one to jump to its updates.`;
				if (focus) {
					requestAnimationFrame(() => {
						if (activeEntry === entry && button.isConnected) {
							button.focus({ preventScroll: true });
						}
					});
				}
			}

			function showYears({ animate = true, focus = true } = {}) {
				if (!activeEntry) {
					return;
				}

				const entry = activeEntry;
				const button = entry.button;
				const from = button.getBoundingClientRect();

				button.classList.remove("is-selected");
				button.setAttribute("aria-expanded", "false");
				yearDetail.hidden = true;
				yearField.hidden = false;
				const next = Array.from(yearField.children).find(
					(child) => Number(child.dataset.order) > entry.order,
				);
				yearField.insertBefore(button, next || null);
				explorer.dataset.state = "years";
				activeEntry = null;

				const to = button.getBoundingClientRect();
				if (animate) {
					animateMove(button, from, to);
				}
				if (focus) {
					button.focus();
				}
				status.textContent = "Choose a year to browse its updates.";
			}

			for (const entry of entries) {
				entry.button.addEventListener("click", () => {
					if (activeEntry === entry) {
						showYears();
					} else {
						showYear(entry, { focus: true });
					}
				});
				yearField.append(entry.button);
			}

			backButton.addEventListener("click", () => showYears());
			document.addEventListener("keydown", (event) => {
				if (event.key === "Escape" && activeEntry) {
					event.preventDefault();
					showYears();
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
					} else {
						syncCurrentMonth(hash);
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
