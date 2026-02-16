function ContactSection() {
  return (
    <section id="contact" className="mx-auto max-w-6xl px-6 pb-20 pt-10">
      <div className="rounded-3xl bg-gradient-to-r from-ink-900 via-brand-700 to-brand-500 p-8 text-white shadow-panel md:p-12">
        <p className="text-xs font-bold uppercase tracking-[0.17em] text-brand-100">
          Build Your Main Website
        </p>
        <h2 className="mt-3 max-w-2xl font-heading text-3xl font-extrabold leading-tight md:text-4xl">
          Launch Webiteat as a premium agency brand with niche demos clients can choose.
        </h2>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-brand-100">
          Choose Restaurant or Gym type, and we structure the page to convert that niche
          with the right messaging, layout, and call-to-action flow.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button className="rounded-full bg-white px-6 py-3 text-sm font-bold text-brand-700 transition hover:bg-brand-50">
            Request a Proposal
          </button>
          <button className="rounded-full border border-white/60 px-6 py-3 text-sm font-bold text-white transition hover:bg-white/10">
            hello@webiteat.com
          </button>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
