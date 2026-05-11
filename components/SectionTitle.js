export default function SectionTitle({ title, subtitle }) {
  return (
    <div className="mb-8 max-w-xl">
      <p className="text-sm font-medium uppercase tracking-[0.32em] text-brand-700">{subtitle}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{title}</h2>
    </div>
  );
}
