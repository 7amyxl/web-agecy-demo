function BackgroundDecor() {
  return (
    <>
      <div className="pointer-events-none absolute -left-28 top-24 h-80 w-80 rounded-full bg-brand-100/80 blur-3xl animate-float" />
      <div className="pointer-events-none absolute -right-24 top-72 h-96 w-96 rounded-full bg-mint-300/40 blur-3xl animate-drift" />
    </>
  )
}

export default BackgroundDecor
