function ServicesSection({ servicePillars }) {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-14">
      <p className="text-xs font-bold uppercase tracking-[0.16em] text-brand-700">
        Agency Services
      </p>
      <h2 className="mt-2 max-w-3xl font-heading text-3xl font-bold text-ink-900 md:text-4xl">
        Professional delivery from strategy to frontend launch.
      </h2>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {servicePillars.map((service, idx) => (
          <article
            key={service.title}
            className="rounded-2xl border border-white/80 bg-white/90 p-6 shadow-soft transition hover:-translate-y-1 hover:shadow-panel animate-riseIn"
            style={{ animationDelay: `${idx * 0.1}s` }}
          >
            <h3 className="font-heading text-2xl font-bold text-ink-900">
              {service.title}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              {service.detail}
            </p>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ServicesSection
