function SiteHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-white/50 bg-white/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="#top" className="flex items-center gap-2">
          <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-ink-900 text-sm font-bold text-white">
            W
          </span>
          <div>
            <p className="font-heading text-lg font-bold leading-none text-ink-900">
              webiteat
            </p>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-brand-600">
              Target Web Agency
            </p>
          </div>
        </a>

        <div className="hidden items-center gap-7 text-sm font-semibold text-slate-600 md:flex">
          <a href="#niches" className="transition hover:text-brand-600">
            Niches
          </a>
          <a href="#services" className="transition hover:text-brand-600">
            Services
          </a>
          <a href="#showcase" className="transition hover:text-brand-600">
            Demo Tracks
          </a>
          <a href="#contact" className="transition hover:text-brand-600">
            Contact
          </a>
        </div>

        <button className="rounded-full bg-ink-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-600">
          Book Strategy Call
        </button>
      </nav>
    </header>
  )
}

export default SiteHeader
