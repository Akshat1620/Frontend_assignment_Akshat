import SectionTitle from './SectionTitle';

export default function O2Section() {
  return (
    <section id="contact" className="pt-16">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid gap-10 rounded-[3rem] bg-brand-900 px-8 py-12 text-white shadow-soft sm:px-12 lg:grid-cols-[1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <SectionTitle title="O₂ plants for every room" subtitle="Breathe easier" />
            <p className="max-w-xl text-base leading-8 text-slate-200">
              Choose from our oxygen-rich favorites with elegant foliage and effortless care guidance. Perfect for bedrooms, kitchens, and shared spaces.
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#shop" className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-brand-900 shadow-lg shadow-black/10 hover:bg-slate-100">
                Explore O₂ plants
              </a>
              <a href="#contact" className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white hover:bg-white/20">
                Contact us
              </a>
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-white/10 p-6 shadow-xl backdrop-blur-sm sm:p-8">
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-white/20 to-transparent" />
            <div className="grid gap-4">
              <div className="rounded-[2rem] bg-slate-950/80 p-6 text-slate-100">
                <p className="text-sm uppercase tracking-[0.3em] text-brand-200">Featured</p>
                <h3 className="mt-3 text-3xl font-semibold">Oxygen Boost Bundle</h3>
                <p className="mt-4 text-sm leading-6 text-slate-300">
                  Includes Snake Plant, Peace Lily, and Rubber Plant for cleaner air and calming green texture.
                </p>
                <div className="mt-6 flex items-center justify-between gap-3">
                  <p className="text-2xl font-semibold text-white">₹3,390</p>
                  <button className="rounded-full bg-brand-700 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-800">
                    Add bundle
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-4">
                {['Easy care', 'Air purifier', 'Pet safe'].map((tag) => (
                  <span key={tag} className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-slate-100">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
