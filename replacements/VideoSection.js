import { VideoDifficultyBadge, reactExports } from './index-B8WyZzJS.js';

Dn = (e) => {
  let {
    language: t,
    video: n,
    isFetchedVideo: r,
    offlineVideo: i,
    videoA: a,
    videoB: s,
    feedbackPrompt: c,
    autoplaySeconds: l,
    autoplayCancelled: u,
    series: d,
    displayType: p,
    source: g,
    showPlayer: y,
    requiresAccountToWatch: b,
    showPlayNext: x,
    showOverlay: S,
    showComments: C,
    showPremiumMessage: w,
    showBackgroundMessage: T,
    showPlaylist: D,
    onNextVideo: O,
    onShowPlayer: k,
    onShowOverlay: A,
    onCancelPlayNext: te,
    onShowComments: j,
    onShowPremiumMessage: M,
    onShowBackgroundMessage: re,
    onShowLoginModal: ie,
    onMarkVideoAsWatched: ae,
    onMarkVideoAsUnwatched: P
  }
  = e,
  {
    registerWatchSlot: ue,
    registerActivePlayer: de,
    handlePlayerEvent: fe,
    play: pe,
    cast: me
  }
  = Ke(),
  ge = (0, q.useCallback) (e => de(e), [
    de
  ]),
  _e = (0, q.useCallback) (e => ue(e), [
    ue
  ]),
  ve = Ct(),
  F = m(),
  {
    browseState: I
  }
  = (0, q.useContext) (E),
  ye = le(),
  be = h(),
  {
    user: L,
    dispatch: xe
  }
  = ne(),
  Se = v(),
  we = oe({
    language: t
  }),
  Te = ee({
    language: t
  }),
  Ee = o({
    language: t
  }),
  Oe = De({
    language: t
  }),
  [
    ke,
    Ae
  ] = (0, q.useState) (),
  [
    je,
    B
  ] = (0, q.useState) (!1),
  Me = (0, q.useMemo) (
    () => {
      if (r && n && d && n.seriesId && p !== `series`) return d.find(e => e._id === n.seriesId)
    },
    [
      r,
      n,
      d,
      p
    ]
  ),
  Ne = z(R(`sm`)) &&
  !!new URLSearchParams(F.search).get(`comments`) &&
  !!n,
  Pe = !n ||
  n.aspectRatio === `2:1` ? `2 / 1` : `16 / 9`,
  Fe = (0, q.useMemo) (() => n?._id && he(n._id), [
    n?._id
  ]);
  (0, q.useEffect) (
    () => {
      if (
        !new URLSearchParams(window.location.search).get(`comments`) ||
        !window.matchMedia(R(`sm`)).matches
      ) return;
      let e = new URLSearchParams(window.location.search),
      t = new URLSearchParams(window.location.search);
      t.delete(`comments`),
      ve({
        pathname: window.location.pathname,
        search: t.toString()
      }, {
        replace: !0
      }),
      ve({
        pathname: window.location.pathname,
        search: e.toString()
      })
    },
    []
  ),
  (0, q.useEffect) (
    () => {
      let e = new URLSearchParams(F.search);
      e.get(`comments`) &&
      (
        window.matchMedia(R(`sm`)).matches ||
        (
          e.delete(`comments`),
          ve({
            pathname: F.pathname,
            search: e.toString(),
            hash: F.hash
          }, {
            replace: !0,
            state: F.state
          })
        )
      )
    },
    [
      F,
      ve
    ]
  ),
  (0, q.useEffect) (
    () => {
      let e = window.matchMedia($e(`lg`));
      function t() {
        j(!1),
        Ae(void 0)
      }
      return e.addEventListener(`change`, t),
      () => e.removeEventListener(`change`, t)
    },
    [
      j,
      Ae
    ]
  );
  let Ie = n ? `${ window.location.origin }${ W({
    path: Ce,
    language: t,
    params: {
      id: n._id
    }
  }) }` : ``,
  Le = async() => {
    if (f && typeof navigator.share == `function`) try {
      await navigator.share({
        title: n?.title,
        url: Ie
      })
    } catch {
    } else B(!0)
  };
  return (0, J.jsxs) (
    J.Fragment,
    {
      children: [
        (0, J.jsxs) (
          `div`,
          {
            className: `ds-video-section
          
            ${ D ? `ds-video-section--collapse` : `` }
        
            `,
            "data-testid": `video-section`,
            children: [
              (0, J.jsx) (
                bt,
                {
                  className: `ds-video-section__card-video`,
                  children: (0, J.jsxs) (
                    se,
                    {
                      className: `ds-video-section__card-video-content`,
                      children: [
                        (0, J.jsx) (
                          `div`,
                          {
                            className: `ds-video-section__embed`,
                            children: (0, J.jsxs) (
                              `div`,
                              {
                                className: `ds-video-section__player`,
                                role: `group`,
                                "aria-label": `Video player`,
                                "data-fullscreen-target": !0,
                                style: {
                                  aspectRatio: Pe
                                },
                                children: [
                                  i &&
                                  be &&
                                  (0, J.jsxs) (
                                    `div`,
                                    {
                                      className: `ds-video-section__offline`,
                                      children: [
                                        (0, J.jsx) (
                                          `p`,
                                          {
                                            className: `ds-video-section__offline-title`,
                                            children: `Offline mode`
                                          }
                                        ),
                                        Ee ? (0, J.jsxs) (
                                          `p`,
                                          {
                                            className: `ds-video-section__offline-label`,
                                            children: [
                                              `It seems you're trying to watch a video that hasn't been downloaded. Download your favorite videos and you can enjoy them offline in the`,
                                              ` `,
                                              (0, J.jsx) (
                                                G,
                                                {
                                                  appearance: `link`,
                                                  to: `/library/downloads`,
                                                  children: `Library > Downloads`
                                                }
                                              ),
                                              ` `,
                                              `section of our website.`
                                            ]
                                          }
                                        ) : (0, J.jsxs) (
                                          `p`,
                                          {
                                            className: `ds-video-section__offline-label`,
                                            children: [
                                              `Offline downloads are available with a Premium plan.`,
                                              (0, J.jsx) (`br`, {
                                              }),
                                              (0, J.jsx) (
                                                G,
                                                {
                                                  appearance: `link`,
                                                  to: W({
                                                    path: `/premium`,
                                                    language: t
                                                  }),
                                                  children: `Upgrade to premium`
                                                }
                                              ),
                                              ` `,
                                              `and enjoy watching videos offline anytime!`
                                            ]
                                          }
                                        )
                                      ]
                                    }
                                  ),
                                  i &&
                                  !be &&
                                  (0, J.jsxs) (
                                    `div`,
                                    {
                                      className: `ds-video-section__offline`,
                                      children: [
                                        (0, J.jsx) (
                                          `p`,
                                          {
                                            className: `ds-video-section__offline-title`,
                                            children: `Offline mode`
                                          }
                                        ),
                                        (0, J.jsx) (
                                          `p`,
                                          {
                                            className: `ds-video-section__offline-label`,
                                            children: `You can watch this video offline by installing the app.`
                                          }
                                        )
                                      ]
                                    }
                                  ),
                                  !i &&
                                  (0, J.jsxs) (
                                    J.Fragment,
                                    {
                                      children: [
                                        (0, J.jsxs) (
                                          `div`,
                                          {
                                            className: `ds-video-section__default`,
                                            children: [
                                              Fe &&
                                              (0, J.jsx) (
                                                `img`,
                                                {
                                                  className: `ds-video-section__default-image`,
                                                  src: Fe,
                                                  alt: `thumbnail`,
                                                  "data-testid": `video-thumbnail`
                                                }
                                              ),
                                              !n &&
                                              (0, J.jsx) (ce, {
                                              })
                                            ]
                                          }
                                        ),
                                        y &&
                                        (0, J.jsxs) (
                                          J.Fragment,
                                          {
                                            children: [
                                              g === N.YOUTUBE &&
                                              (0, J.jsx) ($, {
                                                ref: ge,
                                                video: n,
                                                onState: fe
                                              }),
                                              (g === N.BUNNY || g === N.CLOUDFLARE) &&
                                              (0, J.jsx) (`div`, {
                                                className: `ds-persistent-player__slot`,
                                                ref: _e
                                              })
                                            ]
                                          }
                                        ),
                                        w &&
                                        (0, J.jsx) (
                                          It,
                                          {
                                            testId: `premium-message`,
                                            image: `/assets/images/icons/premium.svg`,
                                            title: `You're trying to watch a premium video.`,
                                            subtitle: L?.verified ? `Subscribe to watch this and more premium videos.` : void 0,
                                            action: {
                                              label: L?.verified ? `Unlock now` : `Log in`,
                                              onClick: () => {
                                                k(!0),
                                                M(!1),
                                                L?.verified ? ve(W({
                                                  path: `/premium`,
                                                  language: t
                                                })) : (
                                                  ie(!0),
                                                  xe({
                                                    type: `SIGN_IN`,
                                                    payload: {
                                                      isClosable: !1,
                                                      message: `Log in to watch this private video.`
                                                    }
                                                  })
                                                )
                                              }
                                            }
                                          }
                                        ),
                                        b &&
                                        n &&
                                        (0, J.jsx) (
                                          It,
                                          {
                                            testId: `account-message`,
                                            image: `/assets/images/logos/light.png`,
                                            title: `Create a free account to watch`,
                                            action: {
                                              label: `Sign up`,
                                              onClick: () => xe({
                                                type: `SIGN_UP`,
                                                payload: {
                                                  message: `Create a free account to watch.`
                                                }
                                              })
                                            },
                                            footer: {
                                              text: `Already have an account?`,
                                              action: {
                                                label: `Log in`,
                                                onClick: () => xe({
                                                  type: `SIGN_IN`
                                                })
                                              }
                                            }
                                          }
                                        ),
                                        T &&
                                        (0, J.jsx) (
                                          It,
                                          {
                                            image: `/assets/images/icons/premium.svg`,
                                            title: `You're trying to watch a video in the background.`,
                                            subtitle: `Subscribe to enable background play on mobile.`,
                                            action: {
                                              label: `Continue watching video`,
                                              onClick: () => {
                                                k(!0),
                                                re(!1)
                                              }
                                            }
                                          }
                                        ),
                                        (0, J.jsx) (
                                          Ht,
                                          {
                                            show: S &&
                                            !w &&
                                            !T &&
                                            !me.isConnected,
                                            showPlayNext: x,
                                            videoA: a,
                                            videoB: s,
                                            prompt: c,
                                            autoplaySeconds: l,
                                            autoplayCancelled: u,
                                            onClose: () => A(!1),
                                            onPlay: () => {
                                              pe(),
                                              A(!1)
                                            },
                                            onNextVideo: () => {
                                              O(),
                                              A(!1)
                                            },
                                            cancelPlayNext: te
                                          }
                                        )
                                      ]
                                    }
                                  )
                                ]
                              }
                            )
                          }
                        ),
                        (!r || !n) &&
                        !i &&
                        !D &&
                        (0, J.jsx) (_, {
                        }),
                        r &&
                        n &&
                        (0, J.jsxs) (
                          `div`,
                          {
                            className: `ds-video-section__information
                    
                            ${ C ||
                            D ? `ds-video-section__information--hidden` : `` }
                  
                            `,
                            children: [
                              On(n, Se.data, Te.data, Oe, ae, P, () => void Le()),
                              kn(n.description),
                              (0, J.jsxs) (
                                `div`,
                                {
                                  className: `ds-video-section__badges`,
                                  "data-testid": `video-badges`,
                                  children: [
                                    An(I, n.level, t),
                                    reactExports.createElement(VideoDifficultyBadge, { difficultyScore: n.difficultyScore }),
                                    jn(n.private),
                                    Mn(I, n.guides, we.data?.guidesDictionary, t),
                                    Nn(I, n.guides, t),
                                    Pn(I, n.tags, t)
                                  ]
                                }
                              ),
                              Fn(n.publishedAt),
                              In(Me, n._id, t),
                              Ln({
                                isOnline: ye,
                                videoId: n._id,
                                language: t
                              })
                            ]
                          }
                        ),
                        i &&
                        (0, J.jsxs) (
                          `div`,
                          {
                            className: `ds-video-section__information
                    
                            ${ D ? `ds-video-section__information--toggle` : `` }
                  
                            `,
                            children: [
                              On(i, Se.data, Te.data, Oe, ae, P, () => void Le()),
                              (0, J.jsxs) (
                                `div`,
                                {
                                  className: `ds-video-section__badges`,
                                  children: [
                                    An(I, i.level, t),
                                    jn(i.private),
                                    Mn(I, i.guides, we.data?.guidesDictionary, t),
                                    Nn(I, i.guides, t),
                                    Pn(I, i.tags, t)
                                  ]
                                }
                              ),
                              Fn(i.publishedAt),
                              n &&
                              Ln({
                                isOnline: ye,
                                videoId: n._id,
                                language: t
                              })
                            ]
                          }
                        )
                      ]
                    }
                  )
                }
              ),
              !D &&
              (0, J.jsx) (
                bt,
                {
                  className: `ds-video-section__card-comments`,
                  "data-testid": `video-comments-card`,
                  children: (0, J.jsxs) (
                    se,
                    {
                      className: `
                ds-video-section__card-comments-content
                
                      ${ C ? `ds-video-section__card-comments-content--show` : `` }
              
                      `,
                      children: [
                        (0, J.jsxs) (
                          `div`,
                          {
                            className: `ds-video-section__card-comments-header`,
                            children: [
                              (0, J.jsxs) (
                                `div`,
                                {
                                  className: `ds-video-section__card-comments-header-left`,
                                  children: [
                                    (0, J.jsx) (
                                      K,
                                      {
                                        className: `ds-video-section__card-comments-header-icon`,
                                        icon: `line-comments`
                                      }
                                    ),
                                    (0, J.jsxs) (
                                      `div`,
                                      {
                                        className: `ds-video-section__card-comments-header-title`,
                                        children: [
                                          (0, J.jsx) (
                                            `h2`,
                                            {
                                              className: `ds-video-section__card-comments-header-heading`,
                                              children: (0, J.jsx) (
                                                `button`,
                                                {
                                                  type: `button`,
                                                  className: `ds-video-section__card-comments-header-toggle`,
                                                  "aria-expanded": C,
                                                  "aria-disabled": !ye &&
                                                  !C,
                                                  onClick: () => {
                                                    (ye || C) &&
                                                    (j(!C), Ae(void 0))
                                                  },
                                                  "data-testid": `video-comments-button`,
                                                  children: C &&
                                                  ke ? ke : `View comments`
                                                }
                                              )
                                            }
                                          ),
                                          !ye &&
                                          (0, J.jsx) (_t, {
                                          })
                                        ]
                                      }
                                    )
                                  ]
                                }
                              ),
                              (0, J.jsxs) (
                                `div`,
                                {
                                  className: `ds-video-section__card-comments-header-right`,
                                  children: [
                                    (C || ye) &&
                                    (0, J.jsx) (
                                      K,
                                      {
                                        className: `ds-video-section__card-comments-header-toggle-icon ds-video-section__card-comments-header-toggle-icon--up`,
                                        icon: `thick-arrow-up`,
                                        "aria-hidden": `true`
                                      }
                                    ),
                                    (0, J.jsx) (
                                      K,
                                      {
                                        className: `
                        ds-video-section__card-comments-header-toggle-icon ds-video-section__card-comments-header-toggle-icon--down
                        
                                        ${ C ? `ds-video-section__card-comments-header-toggle-icon--toggle` : `` }
                      
                                        `,
                                        icon: `thick-arrow-down`,
                                        "aria-hidden": `true`
                                      }
                                    )
                                  ]
                                }
                              )
                            ]
                          }
                        ),
                        n &&
                        C &&
                        (0, J.jsx) (
                          `div`,
                          {
                            className: `ds-video-section__card-comments-collapsable`,
                            "data-testid": `video-comments-content`,
                            children: (0, J.jsx) (
                              Nt,
                              {
                                identifier: n._id,
                                videoLanguage: n.language,
                                onCommentsCountChange: e => {
                                  Ae(e)
                                }
                              }
                            )
                          }
                        )
                      ]
                    }
                  )
                }
              )
            ]
          }
        ),
        (0, J.jsx) (qe, {
          show: je,
          videoUrl: Ie,
          closeCallback: () => B(!1)
        }),
        (0, J.jsx) (Ft, {
          open: Ne,
          videoId: n?._id,
          videoLanguage: n?.language
        })
      ]
    }
  )
}
