"use client";

import Link from "next/link";
import Image from "next/image";
import { useSession, signOut } from "next-auth/react";
import { useState } from "react";

const navItems = [
  { label: "How It Works", href: "/how-it-works" },
  { label: "Pricing", href: "/pricing" },
  { label: "About", href: "/about" },
  { label: "FAQ", href: "/faq" },
  { label: "Articles", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);

  const links = (
    <>
      {navItems.map((item) => (
        <Link key={item.href} href={item.href} className="type-nav" onClick={() => setMobileOpen(false)}>
          {item.label}
        </Link>
      ))}
      {/* Only signed-in people see this; it is their only way to sign out. */}
      {session && (
        <button className="type-nav text-left" onClick={() => signOut({ callbackUrl: "/" })}>
          Logout
        </button>
      )}
    </>
  );

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-brav-navy">
      <div className="max-w-7xl mx-auto px-6 h-(--nav-height) flex items-center justify-between">
        <Link href="/" className="flex-shrink-0" onClick={() => setMobileOpen(false)}>
          <Image src="/img/brav-logo.png" alt="Brāv" width={110} height={44} className="object-contain py-1" />
        </Link>

        <div className="hidden lg:flex items-center gap-8">{links}</div>

        <button
          className="lg:hidden flex flex-col gap-1.5 p-2"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          <span className={`block w-6 h-0.5 bg-white transition-all ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-brav-navy-deep border-t border-white/10 px-6 py-5 flex flex-col gap-4">{links}</div>
      )}
    </nav>
  );
}
