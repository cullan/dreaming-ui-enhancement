mL = (e) => {
  let {
    video: t,
    watchedVideos: n,
    // showDifficulty: r,
    isPointerInside: i = !1,
    isHovered: a = !1
  }
    = e,
    r = false,
    o = bf(),
    s = (0, K.useRef) (null),
    {
      walled: c
    }
      = fj(),
    [
      l,
      u
    ] = (0, K.useState) (!1),
    [
      d,
      f
    ] = (0, K.useState) (!1),
    [
      p,
      m
    ] = (0, K.useState) (!1),
    {
      data: h
    }
      = pL({
        videoId: t._id,
        enabled: i
    });
  (0, K.useEffect) (() => {
    a ||
      m(!1)
  }, [
    a
  ]),
      (0, K.useEffect) (() => {
        f(!1),
        m(!1),
        s.current = null
      }, [
        t._id
      ]),
      (0, K.useEffect) (() => {
        f(!1),
        m(!1)
      }, [
        h
      ]);
  let g = A2(t._id),
    _ = n[t._id],
    v = mg(O2(t), _?.watchPosition);
  return (0, Y.jsxs) (
    `div`,
    {
      className: `ds-video-thumbnail ds-animation ds-fade-in`,
      children: [
        (0, Y.jsx) (
          lL,
          {
            type: `standard`,
            src: g,
            alt: ``,
            className: `ds-video-thumbnail__image`
          }
        ),
        a &&
          h &&
          !d &&
          (0, Y.jsx) (
            `img`,
            {
              src: h,
              alt: ``,
              "data-testid": `video-preview`,
              "data-loaded": p,
              className: `ds-video-thumbnail__preview`,
              onLoad: () => m(!0),
              onError: () => {
                f(!0),
                  h &&
                    t._id !== s.current &&
                    (s.current = t._id, o.invalidateQueries(S0({
                      videoId: t._id
                    })))
              }
            }
          ),
        !t.hasAccess &&
          !c &&
          !p &&
          (0, Y.jsx) (
            `div`,
            {
              className: `ds-video-thumbnail__premium-overlay`,
              "data-testid": `video-premium-lock`,
              children: (0, Y.jsx) (
                Q,
                {
                  className: `ds-video-thumbnail__premium-icon`,
                  icon: `thick-lock`
                }
              )
            }
          ),
        r &&
          (0, Y.jsx) (
            HI,
            {
              variant: `overlay`,
              size: `xs`,
              className: `ds-video-thumbnail__badge ds-video-thumbnail__badge--vocab-range`,
              onMouseEnter: () => u(!0),
              onMouseLeave: () => u(!1),
              children: gg(t.difficultyScore)
            }
          ),
        (0, Y.jsx) (
          `div`,
          {
            className: `ds-video-thumbnail__vocab-tooltip
            
                ${ l ? ` ds-video-thumbnail__vocab-tooltip--visible` : `` }
          
                `,
            children: `Relative difficulty score from 0 to 100.`
          }
        ),
        v > 0 &&
          (0, Y.jsx) (
            rj,
            {
              className: `ds-video-thumbnail__progress-bar`,
              value: v,
              "aria-label": `Watch progress`
            }
          ),
        t.duration > 0 &&
          (0, Y.jsx) (
            HI,
            {
              variant: `overlay`,
              size: `xs`,
              className: `ds-video-thumbnail__badge ds-video-thumbnail__badge--watched-duration`,
              startIcon: _?.watched ? `thick-checked` : void 0,
              children: `${ _?.watched ? `Watched | ` : `` }${ zp(O2(t)) }`
            }
          )
      ]
    }
  )
}
