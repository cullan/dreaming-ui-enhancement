Ane = (e) => {
  let {
    series: t,
    seriesDataItems: n
  }
    = e,
    {
      language: r
    }
      = Hv(),
    [
      i,
      a
    ] = (0, K.useState) (0),
    o = (0, K.useMemo) (() => t.length, [
      t.length
    ]),
    s = (0, K.useRef) (null),
    c = (0, K.useRef) (null);
  return (0, K.useEffect) (
    () => {
      s.current?.querySelectorAll(`.slick-slide`).forEach(e => {
        e.inert = e.dataset.index !== String(i)
      })
    },
    [
      i,
      t
    ]
  ),
      (0, Y.jsxs) (
        `section`,
        {
          className: `ds-series-carousel`,
          ref: s,
          "aria-roledescription": `carousel`,
          "aria-label": `Featured series`,
          children: [
            o > 1 &&
              (0, Y.jsxs) (
                Y.Fragment,
                {
                  children: [
                    (0, Y.jsx) (
                      $,
                      {
                        iconOnly: !0,
                        shape: `circle`,
                        appearance: `text`,
                        size: `lg`,
                        className: `ds-series-carousel__arrow ds-series-carousel__arrow--prev`,
                        "aria-label": `Previous series`,
                        onClick: () => c.current?.slickPrev(),
                        children: (0, Y.jsx) (Q, {
                          icon: `thick-arrow-back`
                        })
                      }
                    ),
                    (0, Y.jsx) (
                      $,
                      {
                        iconOnly: !0,
                        shape: `circle`,
                        appearance: `text`,
                        size: `lg`,
                        className: `ds-series-carousel__arrow ds-series-carousel__arrow--next`,
                        "aria-label": `Next series`,
                        onClick: () => c.current?.slickNext(),
                        children: (0, Y.jsx) (Q, {
                          icon: `thick-arrow-next`
                        })
                      }
                    )
                  ]
                }
              ),
            (0, Y.jsx) (
              `span`,
              {
                role: `status`,
                className: `visually-hidden`,
                children: i < o ? `${ t[i].title }, ${ i + 1 } of ${ o }` : ``
              }
            ),
            (0, Y.jsx) (
              Ene.default,
              {
                ref: c,
                className: `ds-series-carousel__carousel`,
                ...Dne,
                beforeChange: (e, t) => {
                  a(t)
                },
                children: t.map(
                  (e, t) => {
                    let a = n[e._id],
                      s = kne(t, i, o);
                    return (0, Y.jsxs) (
                      `div`,
                      {
                        className: `ds-series-carousel__slide`,
                        role: `group`,
                        "aria-roledescription": `slide`,
                        "aria-label": `${ t + 1 } of ${ o }`,
                        children: [
                          (0, Y.jsx) (
                            LY,
                            {
                              type: s ? `standard` : `lazy`,
                              series: e,
                              kind: `cover`,
                              alt: ``,
                              className: `ds-series-carousel__cover`,
                              loading: s ? `eager` : `lazy`
                            }
                          ),
                          (0, Y.jsx) (`div`, {
                            className: `ds-series-carousel__overlay`
                          }),
                          (0, Y.jsxs) (
                            `div`,
                            {
                              className: `ds-series-carousel__caption`,
                              children: [
                                (0, Y.jsx) (
                                  `h2`,
                                  {
                                    className: `ds-series-carousel__title`,
                                    children: e.title
                                  }
                                ),
                                (0, Y.jsxs) (
                                  `div`,
                                  {
                                    className: `ds-series-carousel__information`,
                                    children: [
                                      (0, Y.jsx) (HW, {
                                        level: e.level
                                      }),
                                      reactExports.createElement(SeriesDifficultyBadge, { episodes: a.episodes }),
                                      (0, Y.jsxs) (
                                        `div`,
                                        {
                                          className: `ds-series-carousel__information-duration`,
                                          children: [
                                            (0, Y.jsx) (
                                              Q,
                                              {
                                                className: `ds-series-carousel__information-duration-icon`,
                                                icon: `thick-time`
                                              }
                                            ),
                                            a &&
                                              (0, Y.jsxs) (
                                                `p`,
                                                {
                                                  className: `ds-series-carousel__information-duration-label`,
                                                  children: [
                                                    a.episodes.length,
                                                    ` Episode(s) • `,
                                                    Lp(a.duration)
                                                  ]
                                                }
                                              )
                                          ]
                                        }
                                      )
                                    ]
                                  }
                                ),
                                (0, Y.jsx) (
                                  `p`,
                                  {
                                    className: `ds-series-carousel__description`,
                                    children: e.description
                                  }
                                ),
                                (0, Y.jsxs) (
                                  `div`,
                                  {
                                    className: `ds-series-carousel__buttons`,
                                    children: [
                                      (0, Y.jsx) (
                                        $,
                                        {
                                          to: Av({
                                            path: Z0,
                                            language: r,
                                            params: {
                                              series: e._id
                                            }
                                          }),
                                          size: `lg`,
                                          startIcon: (0, Y.jsx) (Q, {
                                            icon: `thick-play`
                                          }),
                                          children: `Play`
                                        }
                                      ),
                                      (0, Y.jsx) (
                                        $,
                                        {
                                          to: Av({
                                            path: $0,
                                            language: r,
                                            params: {
                                              id: e._id
                                            }
                                          }),
                                          size: `lg`,
                                          appearance: `tonal`,
                                          children: `More info`
                                        }
                                      )
                                    ]
                                  }
                                )
                              ]
                            }
                          )
                        ]
                      },
                      e._id
                    )
                  }
                )
              }
            )
          ]
        }
      )
}
