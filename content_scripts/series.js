(() => {
  function seriesCards() {
    return document.querySelectorAll(
      "[data-testid=series-catalog-card],[data-testid=series-card]"
    );
  }

  function carouselSlides() {
    return document.querySelectorAll(".ds-series-carousel__slide");
  }

  function addSlideDifficultyBadge(slide, catalog) {
    const id = globalThis.lib.seriesID(slide);
    if (!id || slide.getAttribute("data-enhanced")) {
      return;
    }
    const series = catalog.series.get(id);
    const [min, max] = series.difficultyRange;
    const badgeClassList = ["badge", "neutral", "sm"];
    const badge = globalThis.lib.videoCardDifficultyBadge(`${min}-${max}`, badgeClassList);

    const badges = slide.querySelector(".ds-series-carousel__information");
    badges.firstChild.after(badge);
    slide.setAttribute("data-enhanced", true);
  }

  async function update(language) {
    const catalog = await globalThis.lib.catalog(language);
    const watchHistory = await globalThis.lib.watchHistory(language);
    carouselSlides().forEach(slide => {
      addSlideDifficultyBadge(slide, catalog);
    });
    seriesCards().forEach(card => {
      globalThis.lib.addSeriesCardDifficultyBadge(card, catalog);
      // continue watching cards already have a watch progress bar under them.
      // they can be identified by the presence of a play button.
      card.querySelector("[class^=_playButton_]") ||
        globalThis.lib.addSeriesWatchProgress(card, catalog, watchHistory);
    });
  }

  globalThis.series = { update };
})()
