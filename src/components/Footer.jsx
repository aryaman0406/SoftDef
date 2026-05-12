"use client";

import { useState } from "react";
import Link from "next/link";

export default function Footer({ links = [] }) {
  const [email, setEmail] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();
    alert("Subscribed!");
    setEmail("");
  };

  return (
    <footer id="footer" className="mt-10 border-t border-white/8 bg-forest-950/70 backdrop-blur-sm">
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="mb-4 flex items-center gap-2">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8CF15A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M7 20h10" />
                <path d="M10 20c5.5-2.5 8-6.5 8-12a1 1 0 0 0-1-1c-4 0-8 2-9.5 6.5" />
                <path d="M5.5 13c2.5-4 6-7.5 12-9.5a1 1 0 0 0-.5-1C12 2 8 4.5 5.5 13" />
              </svg>
              <span className="font-semibold tracking-tight text-white">FloraVision.</span>
            </div>
            <p className="max-w-xs text-xs leading-relaxed text-white/46">
              Simple, fresh plants for modern homes. We focus on healthy stock and careful delivery.
            </p>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/72">Quick Links</h4>
            <ul className="flex flex-col gap-2.5">
              {links.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="text-sm text-white/44 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/72">Newsletter</h4>
            <p className="mb-4 text-xs leading-relaxed text-white/46">Get care tips and updates on new arrivals.</p>
            <form onSubmit={sendEmail} className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                required
                className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white placeholder:text-white/30 focus:border-green-accent/50 focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-white/10 px-5 py-2 text-sm font-medium text-white transition-all hover:bg-green-accent hover:text-forest-950"
              >
                Join
              </button>
            </form>
          </div>

          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/72">Follow Us</h4>
            <div className="flex gap-3">
              {["Instagram", "Twitter", "Facebook"].map((name) => (
                <a
                  key={name}
                  href="#"
                  aria-label={name}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5 text-[10px] text-white/50 transition-all hover:border-green-accent/40 hover:bg-green-accent hover:text-forest-950"
                >
                  <span className="text-[10px]">{name[0]}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/8 pt-6 sm:flex-row">
          <p className="text-xs text-white/32">© 2026 FloraVision. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="#" className="text-xs text-white/32 transition-colors hover:text-white/60">Privacy Policy</Link>
            <Link href="#" className="text-xs text-white/32 transition-colors hover:text-white/60">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
