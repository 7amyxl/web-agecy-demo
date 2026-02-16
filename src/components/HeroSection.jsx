const launchItems = [
  'Niche demo selection section',
  'Professional homepage animation system',
  'Fast mobile-first frontend delivery',
  'Clear conversion paths and CTAs',
]

function HeroSection({ trustStats }) {
  return (
    <section className="mx-auto grid max-w-6xl gap-8 px-6 pb-16 pt-16 md:grid-cols-[1.08fr_0.92fr] md:pt-24">
      <div className="animate-riseIn">
        <p className="inline-flex rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
          Main Website Concept
        </p>
        <h1 className="mt-5 font-heading text-4xl font-extrabold leading-[1.06] text-ink-900 md:text-6xl">
          Webiteat builds targeted websites that make agencies look premium.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
          A high-conversion homepage structure with modern visual design, thoughtful
          animation, and niche-specific demo choices for Restaurant and Gym clients.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <button className="rounded-full bg-brand-600 px-6 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-brand-700">
            Start Your Project
          </button>
          <a
            href="#niches"
            className="rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition hover:border-brand-400 hover:text-brand-700"
          >
            Explore Niche Demos
          </a>
        </div>

        <div className="mt-10 grid max-w-xl grid-cols-1 gap-3 sm:grid-cols-3">
          {trustStats.map((stat, idx) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-white/80 bg-white/90 p-4 shadow-soft animate-riseIn"
              style={{ animationDelay: `${idx * 0.15}s` }}
            >
              <p className="font-heading text-2xl font-bold text-ink-900">{stat.value}</p>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <aside
        className="animate-riseIn rounded-3xl border border-white/70 bg-white/90 p-6 shadow-panel"
        style={{ animationDelay: '0.15s' }}
      >
        <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
          Launch Board
        </p>
        <h2 className="mt-3 font-heading text-2xl font-bold text-ink-900">
          Restaurant + Gym Website Campaign
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Your main agency site can show clients exactly what type of website they can get
          before the first call.
        </p>

        <div className="mt-5 space-y-3">
          {launchItems.map((item) => (
            <div
              key={item}
              className="flex items-center gap-3 rounded-xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700"
            >
              <span className="inline-flex h-6 w-6 flex-none items-center justify-center rounded-full bg-brand-100 text-brand-700">
                OK
              </span>
              {item}
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-brand-100 bg-brand-50/80 p-4 animate-pulseGlow">
          <p className="text-xs font-bold uppercase tracking-[0.14em] text-brand-700">
            Current Promise
          </p>
          <p className="mt-1 text-sm font-semibold text-ink-900">
            First homepage version shipped within 10-14 business days.
          </p>
        </div>
      </aside>
    </section>
  )
}

export default HeroSection
