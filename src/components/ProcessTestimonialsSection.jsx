function ProcessTestimonialsSection({ processFlow, testimonials }) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-14">
      <div className="grid gap-6 lg:grid-cols-[0.54fr_0.46fr]">
        <article className="rounded-3xl border border-white/80 bg-ink-900 p-8 text-slate-100 shadow-panel">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-mint-300">
            Process
          </p>
          <h2 className="mt-3 font-heading text-3xl font-bold">
            Clear workflow. Zero guesswork.
          </h2>
          <div className="mt-6 space-y-3">
            {processFlow.map((step, idx) => (
              <div
                key={step}
                className="flex items-center gap-3 rounded-xl border border-slate-700 bg-ink-800/80 px-4 py-3 text-sm"
              >
                <span className="inline-flex h-7 w-7 flex-none items-center justify-center rounded-full bg-mint-400/25 text-xs font-bold text-mint-300">
                  {idx + 1}
                </span>
                {step}
              </div>
            ))}
          </div>
        </article>

        <div className="space-y-5">
          {testimonials.map((item) => (
            <figure
              key={item.person}
              className="rounded-2xl border border-white/80 bg-white/90 p-6 shadow-soft"
            >
              <blockquote className="text-base leading-relaxed text-slate-700">
                "{item.quote}"
              </blockquote>
              <figcaption className="mt-4 text-sm">
                <p className="font-bold text-ink-900">{item.person}</p>
                <p className="text-slate-500">{item.role}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProcessTestimonialsSection
