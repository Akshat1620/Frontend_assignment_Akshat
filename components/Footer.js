export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-950 text-slate-200">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4 md:px-8">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-100 text-brand-700">S</span>
            <div>
              <p className="text-sm font-semibold">SoftDef</p>
              <p className="text-xs text-slate-400">Greens for every room</p>
            </div>
          </div>
          <p className="max-w-sm text-sm leading-6 text-slate-400">
            A modern plant shop experience with curated collections, seamless browsing, and gentle care reminders.
          </p>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">Company</h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li><a href="#shop" className="hover:text-white">Shop</a></li>
            <li><a href="#collections" className="hover:text-white">Collections</a></li>
            <li><a href="#about" className="hover:text-white">About</a></li>
            <li><a href="#contact" className="hover:text-white">Contact</a></li>
          </ul>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">Support</h3>
          <ul className="space-y-3 text-sm text-slate-400">
            <li><a href="#" className="hover:text-white">Help Center</a></li>
            <li><a href="#" className="hover:text-white">Shipping</a></li>
            <li><a href="#" className="hover:text-white">Returns</a></li>
            <li><a href="#" className="hover:text-white">Privacy</a></li>
          </ul>
        </div>
        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-slate-300">Newsletter</p>
          <form className="flex flex-col gap-3">
            <label className="sr-only" htmlFor="newsletter-email">Email address</label>
            <input id="newsletter-email" type="email" placeholder="Your email" className="rounded-3xl border border-slate-700 bg-slate-900 px-4 py-3 text-sm text-slate-200 placeholder:text-slate-500 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/20" />
            <button type="submit" className="rounded-full bg-brand-700 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-800">
              Subscribe
            </button>
          </form>
          <div className="flex items-center gap-3 text-slate-400">
            <span className="text-sm uppercase tracking-[0.24em] text-slate-500">Follow</span>
            <div className="flex gap-3">
              {['M', 'T', 'I'].map((icon) => (
                <button key={icon} type="button" className="h-10 w-10 rounded-full border border-slate-700 bg-slate-900 text-sm font-semibold text-slate-300 hover:border-brand-500 hover:text-white">
                  {icon}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800 bg-slate-950 px-6 py-6 text-center text-sm text-slate-500 md:px-8">
        © 2026 SoftDef. Designed for responsive plant shopping.
      </div>
    </footer>
  );
}
