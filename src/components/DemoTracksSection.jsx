function DemoTracksSection({ demoTracks }) {
  return (
    <section id="showcase" className="mx-auto max-w-6xl px-6 py-14">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
        Demo Tracks
      </p>
      <h2 className="mt-2 max-w-3xl font-heading text-3xl font-bold text-ink-900 md:text-4xl">
        Ready-made niche concepts clients can pick immediately.
      </h2>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {demoTracks.map((track) => (
          <article
            key={track.title}
            className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft"
          >
            <div className={`h-2 w-full bg-gradient-to-r ${track.accent}`} />
            <div className="p-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-slate-500">
                {track.niche}
              </p>
              <h3 className="mt-2 font-heading text-2xl font-bold text-ink-900">
                {track.title}
              </h3>
              <div className="mt-4 space-y-2">
                {track.points.map((point) => (
                  <p
                    key={point}
                    className="rounded-xl bg-slate-50 px-3 py-2 text-sm font-semibold text-slate-700"
                  >
                    {point}
                  </p>
                ))}
              </div>
              <button className="mt-5 rounded-full border border-slate-300 px-5 py-2 text-sm font-bold text-slate-700 transition hover:border-brand-500 hover:text-brand-700">
                Select {track.niche} Type
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default DemoTracksSection
