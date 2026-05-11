import PlantCard from './PlantCard';

const trendingItems = [
  {
    image: 'https://images.unsplash.com/photo-1517638851339-4aa32003c619?auto=format&fit=crop&w=900&q=80',
    name: 'Pothos Jade',
    category: 'Easy care indoor plant',
    price: '₹770',
    badge: 'Trending',
  },
  {
    image: 'https://images.unsplash.com/photo-1524594154905-166a0dc5edb8?auto=format&fit=crop&w=900&q=80',
    name: 'Monstera Deliciosa',
    category: 'Large leaf statement plant',
    price: '₹1,450',
    badge: 'Popular',
  },
];

export default function TrendingPlants() {
  return (
    <section id="shop" className="pt-16">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-[0.32em] text-brand-700">Trending plants</p>
            <h2 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Discover our best-loved greens of the season.
            </h2>
            <p className="max-w-xl text-base leading-8 text-slate-600">
              Stylish plant picks for any room with curated bundles, air-purifying favorites, and low-maintenance houseplants.
            </p>
          </div>
          <div className="rounded-[2.5rem] border border-slate-200 bg-white p-6 shadow-soft md:p-8">
            <div className="grid gap-6 sm:grid-cols-2">
              {trendingItems.map((item) => (
                <PlantCard key={item.name} {...item} className="bg-slate-50 border-none shadow-none" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
