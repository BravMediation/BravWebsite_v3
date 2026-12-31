import Link from "next/link";
import Image from "next/image";
import SocialIcon, { type SocialIconName } from "@/components/ui/SocialIcon";

const socialLinks: { href: string; icon: SocialIconName; label: string }[] = [
  { href: "https://www.facebook.com/bravmove", icon: "facebook", label: "Facebook" },
  { href: "https://x.com/bravmovement", icon: "x", label: "X" },
  { href: "https://www.linkedin.com/company/br%C4%81v/", icon: "linkedin", label: "LinkedIn" },
  { href: "https://www.youtube.com/user/bravmove", icon: "youtube", label: "YouTube" },
  { href: "https://www.instagram.com/bravmovement/", icon: "instagram", label: "Instagram" },
];

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-brav-navy text-white">
      {/* Top stripe */}
      <div className="h-1 bg-brav-teal" />

      <div className="max-w-7xl mx-auto px-6 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">

          {/* Brand column */}
          <div className="md:col-span-4 flex flex-col gap-5">
            <Image src="/img/brav-logo.png" alt="Brāv" width={120} height={48} className="object-contain" />
            <p className="text-sm text-brav-on-dark leading-relaxed max-w-xs">
              We create a technology paradox: often heralded for its speed, we use tech to help our users slow down, listen, think, and ultimately have successful conflict management.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a key={s.label} href={s.href} aria-label={s.label} target="_blank" rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-white/8 text-brav-on-dark flex items-center justify-center hover:bg-brav-teal hover:text-brav-on-teal transition-colors">
                  <SocialIcon name={s.icon} />
                </a>
              ))}
            </div>
            <div className="flex flex-col gap-1 text-sm text-brav-on-dark-subtle">
              {/* <a href="tel:2345642728" className="hover:text-white transition-colors">(234) 564-BRĀV</a> */}
              <a href="mailto:info@brav.org" className="hover:text-white transition-colors">info@brav.org</a>
            </div>
          </div>

          {/* Spacer */}
          <div className="hidden md:block md:col-span-2" />

          {/* Nav columns */}
          <div className="md:col-span-3">
            <p className="type-label mb-4">Platform</p>
            <ul className="flex flex-col gap-3">
              {[
                { label: "About", href: "/about" },
                { label: "Team", href: "/team" },
                { label: "FAQ", href: "/faq" },
                { label: "Articles", href: "/blog" },
                { label: "Brāv Ones", href: "/brav-ones" },
                { label: "Donate", href: "https://streamlabs.com/bravbrav" },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-sm text-brav-on-dark hover:text-white transition-colors">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="type-label mb-4">Services</p>
            <ul className="flex flex-col gap-3">
              {[
                { label: "Sessions", href: "/session" },
                { label: "Discussions", href: "/discussion" },
                { label: "Store", href: "/store" },
                { label: "Contact", href: "/contact" },
              ].map((l) => (
                <li key={l.label}>
                  <Link href={l.href} className="text-sm text-brav-on-dark hover:text-white transition-colors">{l.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-white/8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <p className="text-xs text-brav-on-dark-subtle">&copy; {year} Brāv. All Rights Reserved.</p>
          <p className="text-xs text-brav-on-dark-subtle">
            Brāv is all inclusive regardless of social identity. Views of one do not necessarily suggest an endorsement by Brāv.
          </p>
        </div>
      </div>
    </footer>
  );
}
