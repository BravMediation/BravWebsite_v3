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
// size: evens out visual weight. sm for heavy wordmarks, lg/xl for compact or stacked logos
const pressLogoSizes = {
  sm: { link: "max-w-22 min-w-0", image: "h-10" },
  md: { link: "max-w-28 min-w-0", image: "h-10" },
  lg: { link: "max-w-28 shrink-0", image: "h-16" },
  xl: { link: "max-w-28 shrink-0", image: "h-20" },
};
// solidBg: the file has no transparency, so the white filter would turn it into a blank box
const pressLogos: { src: string; alt: string; href: string; solidBg?: boolean; size?: keyof typeof pressLogoSizes }[] = [
  { src: "/img/logos/money.png", alt: "Money", href: "http://time.com/money/4572115/wear-hijab-work-afraid-civil-rights/", size: "sm" },
  { src: "/img/logos/huffingtonpost.png", alt: "HuffPost", href: "http://huffingtonpost.com/entry/brāv-at-its-best_us_57888eb4e4b0e7c8734fc9a4" },
  { src: "/img/logos/time.png", alt: "Time", href: "http://time.com", size: "sm" },
  { src: "/img/logos/goodmen.png", alt: "Good Men Project", href: "https://goodmenproject.com/featured-content/a-brave-new-world-of-resolving-conflict-fiff/" },
  { src: "/img/logos/yahoo1.png", alt: "Yahoo", href: "http://finance.yahoo.com/news/afraid-wear-hijab-130016074.html" },
  { src: "/img/logos/forbes.png", alt: "Forbes", href: "https://www.forbes.com/sites/lisaroepe/2018/01/26/why-this-ericsson-executive-always-travels-with-her-amazon-echo-dot/#5096d8b0565e", size: "sm" },
  { src: "/img/logos/thrive-global.png", alt: "Thrive Global", href: "https://journal.thriveglobal.com/15-examples-of-how-charitable-giving-helped-a-business-succeed-8cc723e2c3c3?gi=4a5a4bf140ab" },
  { src: "/img/logos/hbr.png", alt: "Harvard Business Review", href: "https://hbr.org/2018/06/how-to-prove-yourself-after-a-promotion", size: "lg" },
  { src: "/img/logos/fox_logo.png", alt: "Fox", href: "https://www.fox.com" },
  { src: "/img/logos/us_news.png", alt: "US News", href: "https://www.usnews.com/education/best-graduate-schools/top-law-schools/articles/2018-04-30/how-to-identify-strong-dispute-resolution-law-programs", solidBg: true },
  { src: "/img/logos/texus.gif", alt: "Texas Mediator Conference", href: "https://www.txmediator.org/conference/"},
  // { src: "/img/logos/best-company.png", alt: "Best Company Expert Contributor", href: "https://bestcompany.com/online-legal-services" },
  { src: "/img/logos/acctm.png", alt: "American College of Civil Trial Mediators", href: "http://www.acctm.org/pg27.cfm", size: "xl" },
  // { src: "/img/logos/google.png", alt: "Google", href: "http://www.google.com"},
  { src: "/img/logos/techForJustice.png", alt: "Tech for Justice", href: "https://www.techforjustice.org/", size: "lg" }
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
            <p className="text-brav-teal text-xs font-bold tracking-widest uppercase mb-4">Platform</p>
            <ul className="flex flex-col gap-3">
              {[
                { label: "About", href: "/about" },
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
            <p className="text-brav-teal text-xs font-bold tracking-widest uppercase mb-4">Services</p>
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

        {/* Press logos */}
        <div className="mt-12 pt-8 border-t border-white/8">
          <p className="text-brav-teal text-xs font-bold tracking-widest uppercase mb-5">Featured In</p>
          <div className="flex flex-wrap items-center gap-x-8 gap-y-6 xl:flex-nowrap xl:justify-between xl:gap-x-4">
            {pressLogos.map((p) => (
              <a key={p.alt} href={p.href} target="_blank" rel="noopener noreferrer" className={pressLogoSizes[p.size ?? "md"].link}>
                <Image
                  src={p.src}
                  alt={p.alt}
                  width={160}
                  height={40}
                  className={`${pressLogoSizes[p.size ?? "md"].image} w-auto max-w-full object-contain opacity-60 hover:opacity-100 transition-opacity ${p.solidBg ? "grayscale" : "brightness-0 invert"}`}
                />
              </a>
            ))}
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
