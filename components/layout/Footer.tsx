import Link from "next/link";
import Image from "next/image";

const socialLinks = [
  { href: "https://www.facebook.com/bravmove", src: "/img/facebook.png", alt: "Facebook" },
  { href: "https://twitter.com/bravmovement", src: "/img/twitter.png", alt: "Twitter" },
  { href: "https://www.linkedin.com/company/br%C4%81v/", src: "/img/linkedin.png", alt: "LinkedIn" },
  { href: "https://www.youtube.com/user/bravmove", src: "/img/youtube.png", alt: "YouTube" },
  { href: "https://www.instagram.com/bravmovement/", src: "/img/instagram.png", alt: "Instagram" },
];

const pressLogos = [
  { href: "http://time.com/money/4572115/wear-hijab-work-afraid-civil-rights/", src: "/img/logos/money.png", alt: "Money" },
  { href: "http://huffingtonpost.com/entry/brāv-at-its-best_us_57888eb4e4b0e7c8734fc9a4", src: "/img/logos/huffingtonpost.png", alt: "HuffPost" },
  { href: "http://time.com", src: "/img/logos/time.png", alt: "Time" },
  { href: "https://goodmenproject.com/featured-content/a-brave-new-world-of-resolving-conflict-fiff/", src: "/img/logos/goodmen.png", alt: "Good Men Project" },
  { href: "http://finance.yahoo.com/news/afraid-wear-hijab-130016074.html", src: "/img/logos/yahoo.png", alt: "Yahoo" },
  { href: "https://www.forbes.com/sites/lisaroepe/2018/01/26/why-this-ericsson-executive-always-travels-with-her-amazon-echo-dot/", src: "/img/logos/forbes.png", alt: "Forbes" },
  { href: "https://journal.thriveglobal.com/15-examples-of-how-charitable-giving-helped-a-business-succeed-8cc723e2c3c3", src: "/img/logos/Thrive-Global-logo.png", alt: "Thrive Global" },
  { href: "https://www.fox.com", src: "/img/logos/Fox_logo.png", alt: "Fox" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#1a1a2e] text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Column 1: Logo + social + phone */}
          <div className="flex flex-col gap-4">
            <Image src="/img/brav-logo.png" alt="Brāv" width={80} height={40} className="object-contain" />
            <div className="flex gap-3">
              {socialLinks.map((s) => (
                <a key={s.alt} href={s.href} target="_blank" rel="noopener noreferrer">
                  <Image src={s.src} alt={s.alt} width={20} height={20} className="opacity-80 hover:opacity-100 transition-opacity" />
                </a>
              ))}
            </div>
            <div className="text-sm">
              <a href="tel:2345642728" className="hover:text-white">(234) 564-BRĀV</a>
            </div>
          </div>

          {/* Column 2: Description + copyright */}
          <div className="text-sm leading-relaxed">
            <p className="mb-4">
              We create a technology paradox: often heralded for its speed, we use tech to help our users slow down, listen, think, and ultimately have successful conflict management.
            </p>
            <p className="text-gray-500 text-xs">Copyright &copy; {year} Brāv. All Rights Reserved.</p>
          </div>

          {/* Column 3: Nav links */}
          <div className="grid grid-cols-2 gap-4 text-sm">
            <ul className="flex flex-col gap-2">
              <li><Link href="/about" className="hover:text-white transition-colors">ABOUT</Link></li>
              <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><a href="http://www.gpmaa.com/brav-ones" className="hover:text-white transition-colors">BRĀV ONES</a></li>
              <li><a href="https://streamlabs.com/bravbrav" target="_blank" rel="noopener noreferrer" className="font-bold hover:text-white transition-colors">DONATE</a></li>
            </ul>
            <ul className="flex flex-col gap-2">
              <li><Link href="/session" className="hover:text-white transition-colors">SESSIONS</Link></li>
              <li><Link href="/discussion" className="hover:text-white transition-colors">DISCUSSIONS</Link></li>
              <li><Link href="/contact" className="hover:text-white transition-colors">CONTACT</Link></li>
            </ul>
          </div>
        </div>

        {/* Press logos */}
        <div className="mt-10 border-t border-white/10 pt-6">
          <p className="text-xs text-gray-500 mb-3">Featured in</p>
          <div className="flex flex-wrap items-center gap-4">
            {pressLogos.map((p) => (
              <a key={p.alt} href={p.href} target="_blank" rel="noopener noreferrer">
                <Image src={p.src} alt={p.alt} width={80} height={40} className="object-contain opacity-60 hover:opacity-100 transition-opacity" />
              </a>
            ))}
          </div>
          <p className="mt-4 text-xs text-gray-600">
            Brāv is all inclusive regardless of social identity. Views of one does not necessarily suggest an endorsement by Brāv.
          </p>
        </div>
      </div>
    </footer>
  );
}