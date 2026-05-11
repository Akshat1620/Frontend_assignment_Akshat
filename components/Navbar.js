'use client';

import { useState } from 'react';

const navLinks = ['Shop', 'Collections', 'About', 'Contact'];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-8">
        <a href="#home" className="inline-flex items-center gap-3 text-brand-700">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-brand-100 text-xl font-bold">
            S
          </span>
          <div>
            <p className="text-sm font-semibold">SoftDef</p>
            <p className="text-xs text-slate-500">Plant Shop</p>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-sm text-slate-700 hover:text-brand-700">
              {link}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <button type="button" aria-label="Search" className="rounded-full p-2 text-slate-600 hover:bg-slate-100 hover:text-brand-700">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
          </button>
          <button type="button" aria-label="Cart" className="rounded-full p-2 text-slate-600 hover:bg-slate-100 hover:text-brand-700">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M6 6h15l-1.5 9h-13z" />
              <path d="M6 6 4 2H2" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
          </button>
          <button type="button" aria-label="Profile" className="rounded-full border border-slate-200 bg-white p-2 text-slate-600 hover:border-brand-300 hover:text-brand-700">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </button>
        </div>

        <button type="button" className="inline-flex items-center justify-center rounded-full border border-slate-200 p-2 text-slate-700 hover:border-brand-300 hover:text-brand-700 md:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Mobile menu">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <path d={open ? 'M6 18 18 6M6 6l12 12' : 'M4 7h16M4 12h16M4 17h16'} />
          </svg>
        </button>
      </div>

      {open ? (
        <div className="border-t border-slate-200 bg-white/95 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-5">
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="rounded-2xl px-4 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100">
                {link}
              </a>
            ))}
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <span className="text-sm text-slate-600">Search</span>
              <span className="text-brand-700 font-semibold">Go</span>
            </div>
          </div>
        </div>
      ) : null}
    </header>
  );
}
