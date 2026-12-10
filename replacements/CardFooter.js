UW = (e) => {
  let {
    video: t,
    className: n,
    showLevel: r = !0,
    hideLevelLabel: i = !1,
    premiumVariant: a = `secondary`,
    hidePremiumLabel: o = !1,
    adultSize: s = `sm`
  }
    = e;
  return (0, Y.jsxs) (
    `div`,
    {
      className: n,
      children: [
        r &&
          (0, Y.jsx) (HW, {
            level: t.level,
            hideLabel: i
          }),
        reactExports.createElement(VideoDifficultyBadge, { difficultyScore: t.difficultyScore }),
        t.private &&
          (0, Y.jsx) (
            HI,
            {
              variant: a,
              size: `sm`,
              startIcon: `thick-star`,
              "data-testid": `video-premium-badge`,
              children: (0, Y.jsx) (
                `span`,
                {
                  className: o ? `visually-hidden` : void 0,
                  children: `Premium`
                }
              )
            }
          ),
        T2(t) &&
          (0, Y.jsx) (HI, {
            variant: `error-alternative`,
            size: s,
            children: `18+`
          })
      ]
    }
  )
}
