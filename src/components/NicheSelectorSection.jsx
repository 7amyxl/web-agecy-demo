function NicheSelectorSection({
  nicheDemos,
  activeNiche,
  onNicheChange,
  selectedNiche,
}) {
  return (
    <section id="niches" className="mx-auto max-w-6xl px-6 py-14">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
        Target Niches
      </p>
      <h2 className="mt-2 max-w-3xl font-heading text-3xl font-bold text-ink-900 md:text-4xl">
        Let clients choose their website type directly on your main site.
      </h2>

      <div className="mt-8 grid gap-6 lg:grid-cols-[0.42fr_0.58fr]">
        <div className="space-y-4">
          {nicheDemos.map((demo, idx) => {
            const active = demo.id === activeNiche

            return (
              <button
                key={demo.id}
                type="button"
                onClick={() => onNicheChange(demo.id)}
                className={`w-full rounded-2xl border p-5 text-left transition animate-riseIn ${
                  active
                    ? 'border-ink-900 bg-ink-900 text-white shadow-panel'
                    : 'border-slate-200 bg-white/90 text-slate-700 hover:border-brand-300 hover:bg-white'
                }`}
                style={{ animationDelay: `${idx * 0.1}s` }}
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-heading text-xl font-bold">{demo.name}</p>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${
                      active ? 'bg-white/15 text-white' : 'bg-brand-50 text-brand-700'
                    }`}
                  >
                    {demo.id === 'restaurant' ? 'Food Niche' : 'Fitness Niche'}
                  </span>
                </div>
                <p className={`mt-2 text-sm ${active ? 'text-slate-200' : 'text-slate-600'}`}>
                  {demo.short}
                </p>
                <p
                  className={`mt-3 text-xs font-semibold uppercase tracking-wide ${
                    active ? 'text-slate-300' : 'text-slate-500'
                  }`}
                >
                  {demo.target}
                </p>
              </button>
            )
          })}
        </div>

        <article
          key={selectedNiche.id}
          className="rounded-3xl border border-white/80 bg-white/95 p-4 shadow-panel animate-riseIn"
        >
          <div
            className={`relative overflow-hidden rounded-2xl bg-gradient-to-br ${selectedNiche.gradient} bg-[length:140%_140%] p-6 text-white animate-shimmer`}
          >
            <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-white/20 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-10 -left-8 h-28 w-28 rounded-full bg-black/15 blur-2xl" />

            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.17em] text-white/80">
                Live Demo Preview
              </p>
              <h3 className="mt-2 font-heading text-3xl font-bold leading-tight">
                {selectedNiche.heroTitle}
              </h3>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/90">
                {selectedNiche.heroDescription}
              </p>

              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {selectedNiche.modules.map((module) => (
                  <div
                    key={module}
                    className="rounded-xl border border-white/25 bg-white/10 px-3 py-2 text-sm font-semibold text-white backdrop-blur"
                  >
                    {module}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
                Expected Lift
              </p>
              <p className="mt-1 font-heading text-2xl font-bold text-ink-900">
                {selectedNiche.kpi}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
                Delivery
              </p>
              <p className="mt-1 font-heading text-2xl font-bold text-ink-900">
                {selectedNiche.timeline}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-slate-500">
                Core Focus
              </p>
              <p className="mt-1 font-heading text-lg font-bold text-ink-900">
                {selectedNiche.focus[0]}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}

export default NicheSelectorSection
