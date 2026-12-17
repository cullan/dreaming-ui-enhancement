(() => {
  function videoCards() {
    return document.querySelectorAll("[data-video-id]");
  }

  function seriesCards() {
    return document.querySelectorAll(
      "[data-testid='series-card'],[data-testid='library-series-card']"
    );
  }

  function addDifficultyToSeriesDetailsModal(catalog) {
    const modal = document.querySelector("[data-testid=series-modal]");
    if (!modal || modal.getAttribute("data-enhanced")) {
      return
    }
    const seriesID = modal.querySelector("a").href.split("=").at(1);
    const series = catalog.series.get(seriesID);
    const [min, max] = series.difficultyRange;
    const difficultyRange = `${min}-${max}`;
    const badges = modal.querySelector(".ds-series-modal__information");
    const badgeClassList = ["badge", "neutral", "sm"];
    const badge = globalThis.lib.videoCardDifficultyBadge(difficultyRange, badgeClassList);
    badges.firstChild.after(badge);
    modal.setAttribute("data-enhanced", true);
  }

  async function update(language) {
    const catalog = await globalThis.lib.catalog(language);
    const watchHistory = await globalThis.lib.watchHistory(language);

    videoCards().forEach(card => {
      globalThis.lib.addVideoCardDifficultyBadge(card, catalog);
    });
    seriesCards().forEach(card => {
      globalThis.lib.addSeriesCardDifficultyBadge(card, catalog);
      globalThis.lib.addSeriesWatchProgress(card, catalog, watchHistory);
    });
    addDifficultyToSeriesDetailsModal(catalog);
  }

  globalThis.library = { update };
})()
