export default function HeroBanner() {
  return (
    <section id="home" className="relative overflow-hidden rounded-[3rem] bg-brand-50 px-6 pb-12 pt-10 shadow-soft sm:px-8 lg:px-10">
      <div className="absolute -right-24 top-0 h-56 w-56 rounded-full bg-brand-100 opacity-70 blur-3xl" />
      <div className="absolute left-0 top-24 h-40 w-40 rounded-full bg-white/90 shadow-[0_0_0_50px_rgba(255,255,255,0.12)]" />
      <div className="relative mx-auto max-w-7xl px-0">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="space-y-8">
            <span className="inline-flex rounded-full bg-white px-4 py-2 text-sm font-semibold text-brand-800 shadow-sm">
              New arrivals — curated for indoor gardens
            </span>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl">
                Bring home the calm of fresh greens, one plant at a time.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                Discover a beautifully designed plant shopping experience with easy browsing, helpful care details, and plants that fit your space.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a href="#shop" className="inline-flex items-center justify-center rounded-full bg-brand-700 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-700/10 hover:bg-brand-800">
                Shop Plants
              </a>
              <a href="#about" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 hover:border-brand-300 hover:text-brand-700">
                Learn More
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -left-12 top-0 h-20 w-20 rounded-full bg-white shadow-soft" />
            <div className="rounded-[2.5rem] bg-slate-950 p-6 text-white shadow-xl sm:p-8">
              <div className="relative overflow-hidden rounded-[2rem] bg-slate-900">
                <img src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80" alt="Plant banner" className="h-96 w-full object-cover" />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-slate-950/90 to-transparent px-6 py-5">
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-300">Featured</p>
                  <h2 className="mt-3 text-3xl font-semibold">Calathea Orbifolia</h2>
                </div>
              </div>
              <div className="mt-8 rounded-[2rem] bg-slate-950/90 p-6 ring-1 ring-white/10">
                <div className="flex items-center gap-4">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-700 text-xl font-bold">O</span>
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-500">O2 plant</p>
                    <p className="text-lg font-semibold">Purifies air and adds calm</p>
                  </div>
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-400">
                  Lush foliage, gentle leaves, and modern styling make this selection perfect for living rooms and offices.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
