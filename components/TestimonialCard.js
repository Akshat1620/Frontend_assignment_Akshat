export default function TestimonialCard({ review, name, title, avatar, rating }) {
  return (
    <article className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-soft transition hover:-translate-y-1 hover:shadow-xl">
      <div className="mb-6 flex items-center gap-4">
        <img src={avatar} alt={name} className="h-14 w-14 rounded-full object-cover" />
        <div>
          <h3 className="text-base font-semibold text-slate-900">{name}</h3>
          <p className="text-sm text-slate-500">{title}</p>
        </div>
      </div>
      <p className="mb-6 text-slate-600">“{review}”</p>
      <div className="flex items-center gap-1 text-brand-700">
        {Array.from({ length: rating }, (_, index) => (
          <svg key={index} viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden="true">
            <path d="M12 17.27L18.18 21 16.54 13.97 22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
          </svg>
        ))}
      </div>
    </article>
  );
}
