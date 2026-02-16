function SiteFooter() {
  return (
    <footer className="border-t border-white/60 bg-white/80">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-6 py-5 text-sm text-slate-600">
        <p>(c) {new Date().getFullYear()} webiteat. Professional web agency demo.</p>
        <p className="font-semibold text-slate-700">React + Tailwind frontend</p>
      </div>
    </footer>
  )
}

export default SiteFooter
