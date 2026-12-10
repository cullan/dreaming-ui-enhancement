HY = (e) => {
  let {
    show: t,
    series: n,
    seriesDataItem: r,
    closeCallback: i
  }
    = e,
    {
      getColor: a
    }
      = aw(),
    o = a({
      light: 1,
      dark: 100
    }),
    {
      language: s,
      languageName: c
    }
      = Hv(),
    {
      walled: l
    }
      = fj(),
    {
      withAccount: u
    }
      = pj(),
    d = w2(),
    f = a2({
      language: s
    }),
    p = J2({
      language: s
    }),
    m = $y(),
    h = t2({
      language: s
    }),
    g = (0, K.useCallback) (
      e => {
        m.mutate({
          seriesId: e._id,
          addedDate: new Date,
          language: s
        }),
          Y_.next({
            type: `success`,
            content: `Added to my list.`
          })
      },
      [
        m,
        s
      ]
    ),
    _ = (0, K.useCallback) (
      e => {
        h.mutate(e),
          Y_.next({
            type: `error`,
            content: `Removed from my list.`
          })
      },
      [
        h
      ]
    ),
    v = f.data?.find(e => e.seriesId === n._id),
    y = !v,
    b = !!v,
    x = 0,
    S = 0,
    C = r.episodes.slice(),
    w = 0;
  C.forEach(
    e => {
      if (x += O2(e), !p.data) return;
      let t = p.data[e._id];
      t &&
        (S += t.watched ? O2(e) : t.watchPosition)
    }
  );
  let T = C.length;
  n.numberOfEpisodes > T &&
    (w = n.numberOfEpisodes - T);
  let E = mg(100, S / x * 100, !0),
    D = (0, Y.jsxs) (
      Y.Fragment,
      {
        children: [
          (0, Y.jsx) (
            LY,
            {
              type: `lazy`,
              series: n,
              kind: `cover`,
              alt: n.title,
              className: `ds-series-modal__cover`
            }
          ),
          (0, Y.jsx) (`div`, {
            className: `ds-series-modal__overlay`
          }),
          (0, Y.jsxs) (
            `div`,
            {
              className: `ds-series-modal__caption`,
              children: [
                (0, Y.jsx) (
                  IO,
                  {
                    as: `h1`,
                    className: `ds-series-modal__title`,
                    children: n.title
                  }
                ),
                (0, Y.jsxs) (
                  `div`,
                  {
                    className: `ds-series-modal__information`,
                    children: [
                      (0, Y.jsx) (HW, {
                        level: n.level
                      }),
                      reactExports.createElement(SeriesDifficultyBadge, { episodes: r.episodes }),
                      (0, Y.jsx) (
                        Q,
                        {
                          className: `ds-series-modal__information-icon`,
                          icon: `thick-time`
                        }
                      ),
                      (0, Y.jsxs) (
                        `p`,
                        {
                          className: `ds-series-modal__information-label`,
                          children: [
                            C.length,
                            ` Episode(s) • `,
                            Lp(r.duration)
                          ]
                        }
                      )
                    ]
                  }
                ),
                (0, Y.jsxs) (
                  `div`,
                  {
                    className: `ds-series-modal__doughnut`,
                    children: [
                      (0, Y.jsxs) (
                        `p`,
                        {
                          className: `ds-series-modal__doughnut-progress`,
                          children: [
                            E,
                            `%`,
                            (0, Y.jsx) (
                              `small`,
                              {
                                className: `ds-series-modal__doughnut-label`,
                                children: `watched`
                              }
                            )
                          ]
                        }
                      ),
                      (0, Y.jsx) (hL, {
                        progress: E,
                        backgroundColor: tw(o, 0.2),
                        progressColor: o
                      })
                    ]
                  }
                ),
                (0, Y.jsxs) (
                  `div`,
                  {
                    className: `ds-series-modal__buttons`,
                    children: [
                      (0, Y.jsx) (
                        $,
                        {
                          to: Av({
                            path: Z0,
                            language: s,
                            params: {
                              series: n._id
                            }
                          }),
                          size: `lg`,
                          startIcon: (0, Y.jsx) (Q, {
                            icon: `thick-play`
                          }),
                          children: `Play`
                        }
                      ),
                      y &&
                        (0, Y.jsx) (
                          $,
                          {
                            size: `lg`,
                            variant: `neutral`,
                            appearance: `outline`,
                            startIcon: (0, Y.jsx) (
                              Q,
                              {
                                icon: `thick-add-playlist`,
                                style: {
                                  color: `var(--color-success)`
                                }
                              }
                            ),
                            onClick: u(() => g(n), `Create a free account to add series to your list.`),
                            children: `Add to my list`
                          }
                        ),
                      b &&
                        (0, Y.jsx) (
                          $,
                          {
                            size: `lg`,
                            variant: `neutral`,
                            appearance: `outline`,
                            startIcon: (0, Y.jsx) (
                              Q,
                              {
                                icon: `thick-remove-playlist`,
                                style: {
                                  color: `var(--color-error)`
                                }
                              }
                            ),
                            onClick: () => _(v),
                            children: `Remove from my list`
                          }
                        )
                    ]
                  }
                )
              ]
            }
          )
        ]
      }
    ),
    O = (0, Y.jsxs) (
      Y.Fragment,
      {
        children: [
          (0, Y.jsxs) (
            `div`,
            {
              className: `ds-series-modal__progress`,
              children: [
                (0, Y.jsxs) (
                  `p`,
                  {
                    className: `ds-series-modal__progress-label`,
                    children: [
                      E,
                      `% watched`
                    ]
                  }
                ),
                (0, Y.jsx) (
                  rj,
                  {
                    className: `ds-series-modal__progress-bar`,
                    value: E,
                    "aria-hidden": !0
                  }
                )
              ]
            }
          ),
          (0, Y.jsx) (
            `p`,
            {
              className: `ds-series-modal__description`,
              children: n.description
            }
          ),
          (0, Y.jsxs) (
            `div`,
            {
              className: `ds-series-modal__grid`,
              children: [
                C.map(
                  e => !d.data ||
                    !p.data ||
                    !f.data ? (0, Y.jsx) (`div`, {
                  }, e._id) : (0, Y.jsx) (
                    `div`,
                    {
                      className: `ds-series-modal__video`,
                      children: (0, Y.jsx) (
                        vG,
                        {
                          video: e,
                          userState: d.data,
                          watchedVideos: p.data,
                          playlistItems: f.data,
                          variant: `episode`,
                          showDifficulty: !1,
                          title: (0, Y.jsxs) (Y.Fragment, {
                            children: [
                              `E`,
                              e.episodeNumber,
                              `: `,
                              e.title
                            ]
                          }),
                          description: e.description ?? ``,
                          showLevelBadge: !1,
                          to: D2(e, {
                            walled: l,
                            language: e.language ?? `es`,
                            params: {
                              series: n._id
                            }
                          })
                        }
                      )
                    },
                    e._id
                  )
                ),
                eg(w).map(
                  e => (0, Y.jsx) (
                    `div`,
                    {
                      className: `ds-series-modal__video`,
                      children: (0, Y.jsx) (VY, {
                        episodeNumber: e + 1 + C.length,
                        series: n
                      })
                    },
                    e
                  )
                )
              ]
            }
          )
        ]
      }
    );
  return (0, Y.jsxs) (
    Y.Fragment,
    {
      children: [
        t &&
          (0, Y.jsx) (
            gj,
            {
              title: n.title,
              description: n.description,
              ogImage: FY(n._id, `horizontal`),
              canonical: `https://app.dreaming.com/${ c.toLowerCase() }/series?id=${ n._id }`
            }
          ),
        (0, Y.jsxs) (
          BO,
          {
            open: t,
            onClose: i,
            size: `xl`,
            closeOnColor: !0,
            className: `ds-series-modal`,
            "data-testid": `series-modal`,
            children: [
              (0, Y.jsx) (`div`, {
                className: `ds-series-modal__hero`,
                children: D
              }),
              (0, Y.jsx) (LO, {
                className: `ds-series-modal__modal-body`,
                children: O
              })
            ]
          }
        )
      ]
    }
  )
}
