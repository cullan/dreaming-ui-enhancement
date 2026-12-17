async function updatePage() {
  const { language, page } = globalThis.lib.currentPage();

  // the extension will need an update if a language is added to the dreaming.com site.
  if (language && !globalThis.lib.supportedLanguage(language)) {
    return;
  }

  disableObserver();

  if (page == "browse") {
    await globalThis.browse.update(language);
  }

  else if (page === "watch") {
    await globalThis.watch.update(language);
  }

  else if (page === "series") {
    const urlID = window.location.search.split("=").at(-1);

    if (!urlID) { // main series page
      await globalThis.series.update(language);
    } else { // viewing details of a particular series
      await globalThis.seriesDetail.update(language, urlID);
    }
  }

  else if (page === "library") {
    await globalThis.library.update(language);
  }

  else if (page === "settings") {
    await globalThis.settings.update();
  }

  globalThis.lib.setCollapseSidebar(globalThis.lib.settings.get("collapse_sidebar"));

  enableObserver();
}

function disableObserver() {
  observer.disconnect();
}

function enableObserver() {
  observer.observe(document.body, { childList: true, subtree: true });
}

const observer = new MutationObserver(updatePage);
enableObserver();
