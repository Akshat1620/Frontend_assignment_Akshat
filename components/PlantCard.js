export default function PlantCard({ image, name, category, price, badge, children, className = '' }) {
  return (
    <article className={`group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-soft transition hover:-translate-y-1 hover:shadow-xl ${className}`}>
      <div className="relative overflow-hidden bg-slate-100">
        <img src={image} alt={name} className="h-72 w-full object-cover transition duration-500 group-hover:scale-105" />
        {badge ? (
          <span className="absolute left-4 top-4 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 shadow-sm">
            {badge}
          </span>
        ) : null}
      </div>
      <div className="space-y-4 p-6">
        <div>
          <h3 className="text-xl font-semibold text-slate-900">{name}</h3>
          <p className="mt-2 text-sm text-slate-500">{category}</p>
        </div>
        <div className="flex items-center justify-between gap-3">
          <p className="text-lg font-semibold text-slate-900">{price}</p>
          <button className="rounded-full bg-brand-700 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-brand-800">
            Add
          </button>
        </div>
        {children}
      </div>
    </article>
  );
}
