"use client";

import Link from "next/link";
import Image from "next/image";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";

export default function Navbar() {
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#1a1a2e] shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        {/* Top row: logo + primary actions */}
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image src="/img/brav-logo.png" alt="Brāv" width={80} height={40} className="object-contain" />
          </Link>

          {/* Desktop: right-side primary actions */}
          <div className="hidden md:flex items-center gap-6">
            <Link href="/bingo" className="text-white text-sm font-semibold tracking-wide hover:text-[#e8b86d] transition-colors">
              BECOME A BRĀV ONE
            </Link>
            <Link href="/session" className="text-white text-sm font-semibold tracking-wide hover:text-[#e8b86d] transition-colors">
              SCHEDULE A SESSION
            </Link>
            {session ? (
              <button
                onClick={() => signOut({ callbackUrl: "/" })}
                className="text-white text-sm font-semibold tracking-wide hover:text-[#e8b86d] transition-colors"
              >
                LOGOUT
              </button>
            ) : (
              <>
                <Link href="/signup" className="text-white text-sm font-semibold tracking-wide hover:text-[#e8b86d] transition-colors">
                  SIGNUP
                </Link>
                <Link href="/login" className="text-white text-sm font-semibold tracking-wide hover:text-[#e8b86d] transition-colors">
                  LOGIN
                </Link>
              </>
            )}
          </div>

          {/* Mobile: hamburger */}
          <button
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            <span className="block w-6 h-0.5 bg-white mb-1" />
            <span className="block w-6 h-0.5 bg-white mb-1" />
            <span className="block w-6 h-0.5 bg-white" />
          </button>
        </div>

        {/* Bottom row: secondary nav (desktop) */}
        <div className="hidden md:flex items-center gap-6 pb-2">
          {[
            { label: "ABOUT", href: "/about" },
            { label: "DISCUSSIONS", href: "/discussion" },
            { label: "FAQ", href: "/faq" },
            { label: "ARTICLES", href: "/blog" },
            { label: "CONTACT", href: "/contact" },
            { label: "STORE", href: "/store" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-gray-300 text-sm tracking-wide hover:text-white transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#1a1a2e] border-t border-white/10 px-4 py-4 flex flex-col gap-4">
          {[
            { label: "ABOUT", href: "/about" },
            { label: "DISCUSSIONS", href: "/discussion" },
            { label: "FAQ", href: "/faq" },
            { label: "ARTICLES", href: "/blog" },
            { label: "CONTACT", href: "/contact" },
            { label: "STORE", href: "/store" },
            { label: "BECOME A BRĀV ONE", href: "/bingo" },
            { label: "SCHEDULE A SESSION", href: "/session" },
          ].map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-white text-sm tracking-wide hover:text-[#e8b86d] transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          {session ? (
            <button
              onClick={() => { setMobileOpen(false); signOut({ callbackUrl: "/" }); }}
              className="text-white text-sm tracking-wide text-left hover:text-[#e8b86d] transition-colors"
            >
              LOGOUT
            </button>
          ) : (
            <>
              <Link href="/signup" className="text-white text-sm tracking-wide hover:text-[#e8b86d] transition-colors" onClick={() => setMobileOpen(false)}>SIGNUP</Link>
              <Link href="/login" className="text-white text-sm tracking-wide hover:text-[#e8b86d] transition-colors" onClick={() => setMobileOpen(false)}>LOGIN</Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
}
