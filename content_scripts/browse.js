(() => {
  function videoCards() {
    return document.querySelectorAll('[data-video-id]');
  }

  function removeOriginalDifficultyBadge(card) {
    card
      .querySelectorAll(".ds-video-thumbnail__badge--vocab-range")
      .forEach(e => e.hidden = true);
  }

  async function update(language) {
    const catalog = await globalThis.lib.catalog(language)
    videoCards().forEach(card => {
      removeOriginalDifficultyBadge(card);
      globalThis.lib.addVideoCardDifficultyBadge(card, catalog);
    });
  }

  globalThis.browse = { update };
})()
