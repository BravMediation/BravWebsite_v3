import Link from "next/link";
import Image from "next/image";
import { LINKEDIN_URL } from "@/lib/content/links";
import SocialIcon, { type SocialIconName } from "@/components/ui/SocialIcon";

const socialLinks: { href: string; icon: SocialIconName; label: string }[] = [
  { href: "https://www.facebook.com/bravmove", icon: "facebook", label: "Facebook" },
  { href: "https://x.com/bravmovement", icon: "x", label: "X" },
  { href: LINKEDIN_URL, icon: "linkedin", label: "LinkedIn" },
  { href: "https://www.youtube.com/user/bravmove", icon: "youtube", label: "YouTube" },
  { href: "https://www.instagram.com/bravmovement/", icon: "instagram", label: "Instagram" },
];

const linkGroups = [
  {
    title: "Get Started",
    links: [
      { label: "How It Works", href: "/how-it-works" },
      { label: "Pricing", href: "/pricing" },
      { label: "Schedule a Session", href: "/session" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Get Involved",
    links: [
      { label: "Become a Brāv One", href: "/brav-ones" },
      { label: "Discussions", href: "/discussion" },
      { label: "Donate", href: "https://streamlabs.com/bravbrav" },
      { label: "Sign Up", href: "/signup" },
    ],
  },
  {
    title: "Brāv",
    links: [
      { label: "About", href: "/about" },
      { label: "Team", href: "/team" },
      { label: "Articles", href: "/blog" },
      { label: "Store", href: "/store" },
      { label: "Contact", href: "/contact" },
    ],
  },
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
            <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-2 max-w-xs">
              <Image src="/img/brav-logo.png" alt="Brāv" width={120} height={48} className="object-contain" />
              {/* <a href="tel:2345642728" className="hover:text-white transition-colors">(234) 564-BRĀV</a> */}
              <a href="mailto:info@brav.org" className="text-sm text-brav-on-dark hover:text-white transition-colors">info@brav.org</a>
            </div>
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
          </div>

          {/* Link groups */}
          <nav aria-label="Footer" className="md:col-span-8 lg:col-span-7 lg:col-start-6 grid grid-cols-1 sm:grid-cols-3 gap-10">
            {linkGroups.map(({ title, links }) => (
              <div key={title}>
                <p className="type-label mb-4">{title}</p>
                <ul className="flex flex-col gap-3">
                  {links.map(({ label, href }) => (
                    <li key={label}>
                      <Link href={href} className="text-sm text-brav-on-dark hover:text-white transition-colors">{label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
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
