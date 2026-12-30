"use client";

import Link from "next/link";
import Image from "next/image";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";

const secondaryNav = [
  { label: "ABOUT", href: "/about" },
  { label: "DISCUSSIONS", href: "/discussion" },
  { label: "FAQ", href: "/faq" },
  { label: "ARTICLES", href: "/blog" },
  { label: "CONTACT", href: "/contact" },
  { label: "STORE", href: "/store" },
];

export default function Navbar() {
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brav-navy">
      {/* ── Primary row ─────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex-shrink-0">
            <Image
              src="/img/brav-logo.png"
              alt="Brāv"
              width={110}
              height={44}
              className="object-contain py-1"
            />
          </Link>

          {/* Desktop primary actions */}
          <div className="hidden md:flex items-center gap-2">
            <Link
              href="/brav-ones"
              className="px-4 py-2 bg-brav-teal text-brav-on-teal text-brav-sm lg:text-sm leading-4 lg:leading-4 whitespace-nowrap font-bold tracking-widest uppercase hover:bg-brav-teal-dark transition-colors"
            >
              Become a Brāv One
            </Link>
            <Link
              href="/session"
              className="px-4 py-2 border border-white/40 text-white text-brav-sm lg:text-sm leading-4 lg:leading-4 whitespace-nowrap font-bold tracking-widest uppercase hover:bg-white/10 transition-colors"
            >
              Schedule a Session
            </Link>
            {session ? (
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="px-4 py-2 text-brav-on-dark-strong text-brav-sm lg:text-sm leading-4 lg:leading-4 whitespace-nowrap font-bold tracking-widest uppercase hover:text-white transition-colors"
              >
                Logout
              </button>
            ) : (
              <>
                <Link href="/signup" className="px-4 py-2 text-brav-on-dark-strong text-brav-sm lg:text-sm leading-4 lg:leading-4 whitespace-nowrap font-bold tracking-widest uppercase hover:text-white transition-colors">
                  Signup
                </Link>
                <Link href="/login" className="px-4 py-2 text-brav-on-dark-strong text-brav-sm lg:text-sm leading-4 lg:leading-4 whitespace-nowrap font-bold tracking-widest uppercase hover:text-white transition-colors">
                  Login
                </Link>
              </>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden flex flex-col gap-1.5 p-2 text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-6 h-0.5 bg-white transition-all ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all ${mobileOpen ? "opacity-0" : ""}`} />
            <span className={`block w-6 h-0.5 bg-white transition-all ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
          </button>
        </div>

        {/* ── Secondary nav row (desktop) ─────────────────────── */}
        <div className="hidden md:flex items-center gap-7 border-t border-white/10 py-2">
          {secondaryNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-brav-on-dark text-brav-sm lg:text-sm leading-4 lg:leading-4 whitespace-nowrap font-semibold tracking-widest uppercase hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      {/* ── Mobile menu ─────────────────────────────────────────── */}
      {mobileOpen && (
        <div className="md:hidden bg-brav-navy-deep border-t border-white/10 px-6 py-5 flex flex-col gap-4">
          {[...secondaryNav,
            { label: "Become a Brāv One", href: "/brav-ones" },
            { label: "Schedule a Session", href: "/session" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-brav-on-dark text-base font-semibold tracking-wide hover:text-brav-teal transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <div className="border-t border-white/10 pt-4 flex gap-4">
            {session ? (
              <button
                onClick={() => { setMobileOpen(false); signOut({ callbackUrl: "/" }); }}
                className="text-brav-on-dark text-base font-semibold hover:text-white transition-colors"
              >
                Logout
              </button>
            ) : (
              <>
                <Link href="/signup" className="text-brav-on-dark text-base font-semibold hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>Signup</Link>
                <Link href="/login" className="text-brav-on-dark text-base font-semibold hover:text-white transition-colors" onClick={() => setMobileOpen(false)}>Login</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
