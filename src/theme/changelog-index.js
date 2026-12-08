const changelogIndex = document.querySelector(".changelog-index");

if (changelogIndex) {
	const desktopViewport = window.matchMedia("(min-width: 1500px)");
	const syncIndex = () => {
		changelogIndex.open = desktopViewport.matches;
	};

	syncIndex();
	desktopViewport.addEventListener("change", syncIndex);
}
