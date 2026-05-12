"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar({ links = [] }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav id="home" className="fixed inset-x-0 top-0 z-50 border-b border-white/8 bg-forest-950/78 backdrop-blur-2xl">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex h-18 items-center justify-between lg:h-20">
          <Link href="/" className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-2 shadow-lg shadow-black/10">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#8CF15A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M7 20h10" />
              <path d="M10 20c5.5-2.5 8-6.5 8-12a1 1 0 0 0-1-1c-4 0-8 2-9.5 6.5" />
              <path d="M5.5 13c2.5-4 6-7.5 12-9.5a1 1 0 0 0-.5-1C12 2 8 4.5 5.5 13" />
            </svg>
            <span className="text-white text-lg font-semibold tracking-tight">
              FloraVision.
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {links.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-1 text-sm text-white/62 transition-colors duration-200 hover:text-white"
              >
                {item.label}
                {item.hasDropdown && (
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label="Search"
              className="rounded-full p-2.5 text-white/70 transition-colors hover:bg-white/5 hover:text-white"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Cart"
              className="rounded-full p-2.5 text-white/70 transition-colors hover:bg-white/5 hover:text-white"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
            </button>

            <button
              type="button"
              aria-label="User profile"
              className="rounded-full p-2.5 text-white/70 transition-colors hover:bg-white/5 hover:text-white"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M6 20a6 6 0 0 1 12 0" />
              </svg>
            </button>

            <button
              type="button"
              aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
              className="rounded-full p-2.5 text-white/70 transition-colors hover:bg-white/5 hover:text-white md:hidden"
              onClick={() => setIsOpen(!isOpen)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {isOpen ? (
                  <>
                    <path d="M18 6 6 18" />
                    <path d="m6 6 12 12" />
                  </>
                ) : (
                  <>
                    <line x1="4" x2="20" y1="12" y2="12" />
                    <line x1="4" x2="20" y1="6" y2="6" />
                    <line x1="4" x2="20" y1="18" y2="18" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-white/8 bg-forest-950/95 px-5 pb-6 pt-2 backdrop-blur-xl">
          {links.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="block border-b border-white/8 py-3 text-sm text-white/70 transition-colors hover:text-white"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
