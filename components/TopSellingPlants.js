import PlantCard from './PlantCard';

const products = [
  {
    image: 'https://images.unsplash.com/photo-1519710164239-da123dc03ef4?auto=format&fit=crop&w=900&q=80',
    name: 'Fiddle Leaf Fig',
    category: 'Statement tree for bright spaces',
    price: '₹2,200',
  },
  {
    image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80',
    name: 'Snake Plant',
    category: 'Hardy air purifier',
    price: '₹820',
  },
  {
    image: 'https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?auto=format&fit=crop&w=900&q=80',
    name: 'ZZ Plant',
    category: 'Low light ready',
    price: '₹950',
  },
  {
    image: 'https://images.unsplash.com/photo-1511216211411-dc4c6bd8f46c?auto=format&fit=crop&w=900&q=80',
    name: 'Peace Lily',
    category: 'Elegant white blooms',
    price: '₹1,120',
  },
];

export default function TopSellingPlants() {
  return (
    <section id="collections" className="pt-16">
      <div className="mx-auto max-w-7xl px-6 md:px-8">
        <div className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-4">
            <p className="text-sm font-medium uppercase tracking-[0.32em] text-brand-700">Top selling plants</p>
            <h2 className="max-w-2xl text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
              Handpicked plant bundles for every corner of your home.
            </h2>
            <p className="max-w-xl text-base leading-8 text-slate-600">
              These top sellers are perfect for first-time plant parents and seasoned enthusiasts alike.
            </p>
          </div>
          <a href="#shop" className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-semibold text-slate-700 shadow-sm hover:border-brand-300 hover:text-brand-700">
            View all products
          </a>
        </div>

        <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          {products.map((product) => (
            <PlantCard key={product.name} {...product} />
          ))}
        </div>
      </div>
    </section>
  );
}
