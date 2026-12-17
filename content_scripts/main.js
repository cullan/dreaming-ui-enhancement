async function updatePage() {
  disableObserver();
  const { language, page } = globalThis.lib.currentPage();

  // the extension will need an update if a language is added to the dreaming.com site.
  if (!globalThis.lib.supportedLanguage(language)) {
    return;
  }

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
