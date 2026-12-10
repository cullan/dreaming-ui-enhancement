zY = (e) => {
  let {
    series: t,
    seriesDataItem: n,
    kind: r = `vertical`,
    fill: i = !1,
    testId: a = `series-card`,
    label: o = t.title,
    to: s,
    onClick: c,
    children: l
  }
    = e,
    seriesDataItem = n,
    [
      u,
      d
    ] = (0, K.useState) (!1),
    f = n?.locked,
    p = (0, Y.jsx) (
      `span`,
      {
        className: `visually-hidden`,
        children: f ? `${ o } (premium)` : o
      }
    );
  const card = (0, Y.jsxs) (
    `div`,
    {
      className: J(RY.card, i && RY.fill),
      'style': { 'position': 'relative' },
      "data-testid": a,
      children: [
        (0, Y.jsx) (
          LY,
          {
            series: t,
            kind: r,
            alt: ``,
            className: RY.image,
            onLoad: () => d(!1),
            onError: () => d(!0)
          }
        ),
        reactExports.createElement(SeriesDifficultyBadgeOverlay, { episodes: seriesDataItem.episodes }),
        (0, Y.jsx) (
          `div`,
          {
            className: J(RY.overlay, f && RY.overlayLocked),
            children: f &&
              !u &&
              (0, Y.jsx) (Q, {
                className: RY.premiumIcon,
                icon: `thick-lock`
              })
          }
        ),
        u ? (0, Y.jsxs) (
          `div`,
          {
            className: RY.title,
            "aria-hidden": `true`,
            children: [
              f &&
                (0, Y.jsx) (Q, {
                  className: RY.premiumIcon,
                  icon: `thick-lock`
                }),
              t.title
            ]
          }
        ) : l,
        s === void 0 ? (0, Y.jsx) (
          `button`,
          {
            type: `button`,
            className: RY.action,
            onClick: c,
            children: p
          }
        ) : (0, Y.jsx) (Gu, {
          to: s,
          className: RY.action,
          children: p
        })
      ]
    }
  );
  // don't put the progress bar under the continue watching cards
  // because they include their own progress bar
  return o.includes('Play')
    ? card
    : reactExports.createElement(
      SeriesProgressBar,
      {
        episodes: seriesDataItem.episodes,
        card
      }
    );
}
