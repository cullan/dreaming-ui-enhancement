(() => {
  function addSeriesDifficulty(difficultyRange) {
    const badges = document.querySelector(".ds-series-modal__information");
    if (badges.getAttribute("data-enhanced")) {
      return
    }
    const badgeClassList = ["badge", "neutral", "sm"];
    const badge = globalThis.lib.videoCardDifficultyBadge(difficultyRange, badgeClassList);
    badges.firstChild.after(badge);
    badges.setAttribute("data-enhanced", true);
  }

  function videoCards() {
    return document
      .querySelector(".ds-series-modal__grid")
      .querySelectorAll("[class^=_card_]");
  }

  function addDifficultyBadge(card, catalog) {
    if (card.getAttribute("data-enhanced")) {
      return;
    }

    const id = card.getAttribute("data-video-id");
    const video = catalog.videos.get(id);
    const badges = card.querySelector('[class^="_badges_"]')
    const badge = globalThis.lib.videoCardDifficultyBadge(video.difficultyScore);
    badges.prepend(badge);
    card.setAttribute("data-enhanced", true);
  }

  async function update(language, seriesID) {
    const catalog = await globalThis.lib.catalog(language);
    const series = catalog.series.get(seriesID);
    const [min, max] = series.difficultyRange;
    addSeriesDifficulty(`${min}-${max}`);
    videoCards().forEach(card => {
      addDifficultyBadge(card, catalog);
    });
  }

  globalThis.seriesDetail = { update };
})()
