(() => {
  function currentVideoID() {
    return window.location.search.split("=").at(-1);
  }

  async function update(language) {
    const badgeSection = document
      .querySelector("[data-testid=video-badges]")
      ?.firstChild;

    if (!badgeSection || badgeSection.getAttribute("data-enhanced")) {
      return;
    }

    const catalog = await globalThis.lib.catalog(language);
    const video = catalog.videos.get(currentVideoID());
    const badge = globalThis.lib.videoCardDifficultyBadge(video.difficultyScore);
    badgeSection.after(badge);
    badgeSection.setAttribute("data-enhanced", true);

    // hide the other video list when not viewing a series
    if (!window.location.search.includes("series=")) {
      document.querySelector("[data-testid=playlist-section]").hidden = true;
    }
  }

  globalThis.watch = { update };
})()
