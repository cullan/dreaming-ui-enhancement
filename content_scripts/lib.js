(() => {
  const LANGUAGE_CODES = {
    "spanish": "es",
    "french": "fr",
  };
  const CATALOG_EXPIRATION_INTERVAL = 1000 * 60 * 60; // 1 hour
  const CATALOG = {};
  const WATCH_HISTORY = {};

  function currentPage() {
    const path = window.location.pathname.split("/");

    if (path.length == 2) {
      return { page: path.at(1) };
    }

    const [_, language, page, subpage] = path;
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

  const icons = {
    fuerte: [
      "M783.072 248.48c133.056 0 240.928 107.872 240.928 240.928 0 125.344-95.744 228.352-218.08 239.872-37.92 155.424-217.952 287.2-399.328 287.2-1.248 0-2.496-0.096-3.744-0.224-137.92-17.248-402.848-496.64-402.848-707.52 0-181.216 67.808-301.184 150.592-301.184 31.2 0 81.792 15.584 155.52 46.624 33.504 14.112 55.296 46.912 55.296 83.264v43.712c0 34.208-19.328 65.504-49.952 80.8l-2.336 1.056-126.432 50.304c12.928 67.04 88.128 168.16 218.016 295.136 20.576-67.2 73.856-120.704 142.368-140.672 10.944-122.912 114.208-219.264 239.968-219.264z"
    ],
    menuSeries: [
      "M0 126.4c0-16.576 13.44-30.016 30.016-30.016h706.944c16.576 0 30.016 13.44 30.016 30.016v514.144c0 16.576-13.44 30.016-30.016 30.016h-706.944c-16.576 0-30.016-13.44-30.016-30.016v-514.144zM60 156.416v454.144h646.944v-454.144h-646.944zM304.416 260.96c9.408-5.312 20.96-5.184 30.208 0.384l160.672 96.384c9.024 5.408 14.56 15.2 14.56 25.728s-5.536 20.288-14.56 25.728l-160.672 96.416c-9.28 5.568-20.8 5.696-30.208 0.384s-15.232-15.296-15.232-26.112v-192.8c0-10.816 5.824-20.768 15.232-26.112zM349.216 340.064v86.816l72.352-43.424-72.352-43.424zM706.944 254.944c0-16.576 13.44-30.016 30.016-30.016h128.544c16.576 0 30.016 13.44 30.016 30.016v514.144c0 16.576-13.44 30.016-30.016 30.016h-706.944c-16.576 0-30.016-13.44-30.016-30.016v-128.544c0-16.576 13.44-30.016 30.016-30.016h548.384v-355.616zM766.944 284.928v355.616c0 16.576-13.44 30.016-30.016 30.016h-548.384v68.544h646.944v-454.144h-68.544zM835.456 383.456c0-16.576 13.44-30.016 30.016-30.016h128.544c16.576 0 30.016 13.44 30.016 30.016v514.144c0 16.576-13.44 30.016-30.016 30.016h-706.944c-16.576 0-30.016-13.44-30.016-30.016v-128.544c0-16.576 13.44-30.016 30.016-30.016h548.384v-355.616zM895.456 413.472v355.616c0 16.576-13.44 30.016-30.016 30.016h-548.384v68.544h646.944v-454.144h-68.544z"
    ],
    arrowBack2: [
      "M973.7671111111111 374.1866666666666l1.6213333333333333 0.3413333333333333h-690.5742222222221l217.08799999999997-217.57155555555553c10.638222222222222-10.609777777777778 16.46933333333333-25.002666666666666 16.46933333333333-40.10666666666666s-5.8311111111111105-29.383111111111106-16.46933333333333-40.04977777777777l-33.791999999999994-33.791999999999994c-10.609777777777778-10.609777777777778-24.77511111111111-16.497777777777777-39.87911111111111-16.497777777777777s-29.26933333333333 5.8311111111111105-39.87911111111111 16.440888888888885l-372.13866666666667 372.1102222222222c-10.666666666666666 10.666666666666666-16.497777777777777 24.860444444444443-16.440888888888885 39.992888888888885-0.028444444444444442 15.189333333333334 5.802666666666666 29.411555555555555 16.440888888888885 40.04977777777777l372.13866666666667 372.13866666666667c10.609777777777778 10.609777777777778 24.77511111111111 16.440888888888885 39.87911111111111 16.440888888888885s29.24088888888889-5.859555555555555 39.87911111111111-16.440888888888885l33.791999999999994-33.791999999999994c10.638222222222222-10.609777777777778 16.46933333333333-24.77511111111111 16.46933333333333-39.87911111111111s-5.8311111111111105-28.50133333333333-16.46933333333333-39.13955555555555l-219.5342222222222-218.79466666666667h692.1955555555555c31.089777777777776 0 57.23022222222222-26.794666666666664 57.23022222222222-57.88444444444445v-47.78666666666666c0-31.089777777777776-26.90844444444444-55.80799999999999-57.998222222222225-55.80799999999999z"
    ],
  };

  function icon(name, classList = ["icon"]) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.classList.add(...classList);
    svg.setAttribute("viewBox", "0 0 1024 1024");
    svg.style.display = "inline-block";
    svg.style.stroke = "currentcolor";
    svg.style.fill = "currentcolor";
    icons[name].forEach(p => {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", p);
      svg.append(path);
    })
    return svg;
  }

  function videoCardDifficultyBadge(difficulty, classList = ["badge", "neutral", "sm"]) {
    const badge = document.createElement("div");
    const labelWrapper = document.createElement("span")
    const label = document.createElement("span")
    badge.classList.add(...classList);
    const iconWrapper = document.createElement("span")
    iconWrapper.classList.add("image");
    iconWrapper.append(icon("fuerte"));
    badge.append(iconWrapper);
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

  function setCollapseSidebar(collapsed = true) {
    const sidebar = document.querySelector("[data-testid=sidebar]");
    if (sidebar.getAttribute("data-collapsed") == collapsed) {
      return;
    }
    const width = collapsed
      ? "100px"
      : "256px";
    sidebar.querySelector("[class^=_title_]").hidden = collapsed;
    sidebar.querySelector("img[class^=_logo_]").style.marginRight = collapsed
      ? "unset"
      : "1rem";
    sidebar.querySelectorAll("a[class^=_link_]").forEach(a => {
      a.style.flexDirection = collapsed ? "column" : "row";
      a.style.height = collapsed ? "unset" : "56px";
    });
    document.querySelector(':root').style.setProperty("--sidebar-width", width);
    sidebar.setAttribute("data-collapsed", collapsed);
  }

  function setSetting(key, value) {
    window.localStorage.setItem(key, value);
    return value;
  }

  // settings will only be booleans.
  // localStorage only holds strings, wtf
  function getSetting(key, defaultValue = false) {
    const value = window.localStorage.getItem(key);
    return value === null
      ? defaultValue
      : value === "true";
  }

  globalThis.lib = {
    currentPage,
    supportedLanguage,
    catalog,
    watchHistory,
    icon,
    videoCardDifficultyBadge,
    addVideoCardDifficultyBadge,
    seriesID,
    addSeriesCardDifficultyBadge,
    addSeriesWatchProgress,
    setCollapseSidebar,
    settings:  { set: setSetting, get: getSetting },
  };
})()
