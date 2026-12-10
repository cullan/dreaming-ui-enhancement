jY = (e, t, n) => {
  return e.filter(
    e => t[e._id]?.episodes.some(e => {
      let t = n[e._id];
      return t &&
        t.watchPosition > O2(e) / 2
    }) && !t[e._id]?.episodes.every(
      e => {
        const b = n[e._id];
        return b && b.watched;
      }
    )
  ).map(
    e => {
      let r = t[e._id];
      return r &&
        (
          r.lastWatched = void 0,
            r.episodes.forEach(
              e => {
                let t = n[e._id];
                if (t) {
                  let e = t.lastWatched;
                  (!r.lastWatched || e > r.lastWatched) &&
                    (r.lastWatched = e)
                }
              }
            )
        ),
          e
    }
  ).sort(
    (e, n) => {
      let r = t[e._id]?.lastWatched?.getTime() ?? - (2**53 - 1),
        i = t[n._id]?.lastWatched?.getTime() ?? - (2**53 - 1);
      return r > i ? - 1 : + (r < i)
    }
  ).slice(0, Math.min(e.length, OY))
}
