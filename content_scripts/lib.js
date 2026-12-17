(() => {
  const LANGUAGE_CODES = {
    "spanish": "es",
    "french": "fr",
  };
  const CATALOG_EXPIRATION_INTERVAL = 1000 * 60 * 60; // 1 hour
  const CATALOG = {};
  const WATCH_HISTORY = {};

  function currentPage() {
    const [_, language, page, subpage] = window.location.pathname.split("/");
    return { language, page, subpage };
  }

  function supportedLanguage(language) {
    return language in LANGUAGE_CODES;
  }

  async function updateCatalog(language) {
    const code = LANGUAGE_CODES[language];
    const response = await fetch(
      `https://app.dreaming.com/videos/prod/${code}.json`,
    );
    const catalog = await response.json();
    const videos = new Map();
    const seriesEpisodes = new Map();

    for (const video of catalog.videos) {
      video.difficultyScore = difficulty(video.difficultyScore);
      videos.set(video._id, video);
      const seriesID = video?.seriesId;

      if (seriesID) {
        const episodes = seriesEpisodes.get(seriesID) ?? new Map();
        episodes.set(video._id, video);
        seriesEpisodes.set(seriesID, episodes);
      }
    }
    const updateSeries = ([k, v]) => {
      return [k, { difficultyRange: seriesDifficultyRange(v.values()), episodes: v }]
    };
    const series = new Map(Array.from(seriesEpisodes, updateSeries));
    CATALOG[language] = { videos, series, lastUpdate: Date.now() };
  }

  async function catalog(language) {
    const catalog = CATALOG[language];
    if (!catalog || Date.now() - catalog.lastUpdate > CATALOG_EXPIRATION_INTERVAL) {
      await updateCatalog(language);
    }
    return CATALOG[language];
  }

  async function fetchWatchHistory(languageCode, since) {
    const token = window.localStorage.getItem("token");
    const url = `https://app.dreaming.com/api/watchedVideo?language=${languageCode}`;
    const response = await fetch(
      since ? url + `&since=${since}` : url,
      {
        headers: new Headers({Authorization: `Bearer ${token}`})
      }
    )
    const json = await response.json();
    const watched = new Map();
    for (const video of json.watchedVideos) {
      watched.set(video.videoId, video);
    }
    return watched;
  }

  async function updateWatchHistory(language) {
    const code = LANGUAGE_CODES[language];
    const history = WATCH_HISTORY[language];
    const newHistory = history
      ? await mergeLatestHistory(code, history)
      : await fetchWatchHistory(code);
    WATCH_HISTORY[language] = { history: newHistory, lastUpdate: Date.now()};
  }

  async function mergeLatestHistory(languageCode, { history, lastUpdate }) {
    const since = (new Date(lastUpdate)).toISOString();
    const update = await fetchWatchHistory(languageCode, since);
    return new Map([...history, ...update]);
  }

  async function watchHistory(language) {
    await updateWatchHistory(language);
    return WATCH_HISTORY[language];
  }

  function difficulty(score) {
    const min = 200;
    const max = 2600;
    const percent = (score - min) * 100 / (max - min)
    return Math.round(Math.max(Math.min(percent, 100), 0));
  }

  function seriesDifficultyRange(episodes) {
    const difficulties = Array.from(episodes.map(e => e.difficultyScore));
    return [Math.min(...difficulties), Math.max(...difficulties)];
  }

  function fuerteIcon() {
    const wrapper = document.createElement("span");
    wrapper.classList.add("image");
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.classList.add("icon");
    svg.setAttribute("viewBox", "0 0 1024 1024");
    svg.style.display = "inline-block";
    svg.style.stroke = "currentcolor";
    svg.style.fill = "currentcolor";
    const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
    path.setAttribute(
      "d",
      "M783.072 248.48c133.056 0 240.928 107.872 240.928 240.928 0 125.344-95.744 228.352-218.08 239.872-37.92 155.424-217.952 287.2-399.328 287.2-1.248 0-2.496-0.096-3.744-0.224-137.92-17.248-402.848-496.64-402.848-707.52 0-181.216 67.808-301.184 150.592-301.184 31.2 0 81.792 15.584 155.52 46.624 33.504 14.112 55.296 46.912 55.296 83.264v43.712c0 34.208-19.328 65.504-49.952 80.8l-2.336 1.056-126.432 50.304c12.928 67.04 88.128 168.16 218.016 295.136 20.576-67.2 73.856-120.704 142.368-140.672 10.944-122.912 114.208-219.264 239.968-219.264z"
    );
    svg.append(path);
    wrapper.append(svg);
    return wrapper;
  }

  function videoCardDifficultyBadge(difficulty, classList = ["badge", "neutral", "sm"]) {
    const badge = document.createElement("div");
    const labelWrapper = document.createElement("span")
    const label = document.createElement("span")
    badge.classList.add(...classList);
    badge.append(fuerteIcon());
    label.append(difficulty);
    labelWrapper.classList.add("label")
    labelWrapper.append(label);
    badge.append(labelWrapper);
    return badge;
  }

  function addVideoCardDifficultyBadge(card, catalog) {
    if (card.getAttribute("data-enhanced")) {
      return;
    }

    const id = card.getAttribute("data-video-id");
    const video = catalog.videos.get(id);
    const badges = card.querySelector('[class^="_badges_"],[class^=_headerGroup]')
    const badge = videoCardDifficultyBadge(video.difficultyScore);
    const child = badges.firstChild;
    // cards on series details pages do not show the video difficulty in the
    // video card footers.
    child && child.getAttribute("data-testid") !== "video-premium-badge"
      ? badges.firstChild.after(badge)
      : badges.prepend(badge);
    card.setAttribute("data-enhanced", true);
  }

  function seriesID(container) {
    const imgSrc = container.querySelector("img")?.src;
    return imgSrc && imgSrc.split("-").at(1)
  }

  function addSeriesCardDifficultyBadge(card, catalog) {
    const id = seriesID(card);
    if (!id || card.getAttribute("data-enhanced-badge")) {
      return;
    }
    const series = catalog.series.get(id);
    const [min, max] = series.difficultyRange;
    const badgeClassList = [
      "badge", "overlay", "xs",
      "ds-video-thumbnail__badge", "ds-video-thumbnail__badge--vocab-range"
    ];
    const badge = globalThis.lib.videoCardDifficultyBadge(`${min}-${max}`, badgeClassList);
    card.firstChild.after(badge);
    card.setAttribute("data-enhanced-badge", true);
  }

  function calculateSeriesWatchProgress(seriesID, catalog, watchHistory) {
    const series = catalog.series.get(seriesID);
    const episodes = Array
      .from(series.episodes.values())
      .sort((a, b) => a.episodeNumber - b.episodeNumber);
    return episodes.map(e => {
      const episodeHistory = watchHistory.history.get(e._id);
      const watchPosition = episodeHistory
        ? episodeHistory.watchPosition
        : 0;
      const percent = watchPosition / e.duration * 100;
      return Math.round((percent + Number.EPSILON) * 100) / 100;
    });
  }

  function addSeriesWatchProgress(card, catalog, watchHistory) {
    const id = seriesID(card);
    if (!id || card.getAttribute("data-enhanced-progress")) {
      return;
    }
    const watchProgress = calculateSeriesWatchProgress(id, catalog, watchHistory);
    const container = seriesCardContainer();
    card.replaceWith(container);
    container.append(card);
    card.style.position = "relative";
    container.append(seriesWatchProgressBar(watchProgress));
    card.setAttribute("data-enhanced-progress", true);
  }

  function seriesCardContainer() {
    const container = document.createElement('div');
    container.style.display = 'grid';
    container.style.height = '100%';
    container.style.width = '100%';
    container.style.gridTemplateRows = '1fr';
    return container;
  }

  function seriesWatchProgressBar(watchProgress) {
    const bar = document.createElement('div');
    bar.classList.add('episodeProgress');
    bar.style.marginTop = '4.8px';
    bar.style.height = '5px';
    bar.role = 'group';
    watchProgress.forEach(p => {
      bar.append(seriesProgressBarPiece(p));
    });
    return bar;
  }

  function seriesProgressBarPiece(progress) {
    const piece = document.createElement('div');
    piece.classList.add('track', 'success', 'episodeBar');
    piece.role = 'progressbar'
    const fill = document.createElement('div');
    fill.classList.add('fill');
    fill.style.width = `${progress}%`;
    piece.append(fill);
    return piece;
  }

  globalThis.lib = {
    currentPage,
    supportedLanguage,
    catalog,
    watchHistory,
    videoCardDifficultyBadge,
    addVideoCardDifficultyBadge,
    seriesID,
    addSeriesCardDifficultyBadge,
    addSeriesWatchProgress,
  };
})()
