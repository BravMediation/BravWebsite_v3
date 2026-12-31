import Image from "next/image";

// Evens out visual weight, as a share of --logo-size in globals.css:
// sm for heavy wordmarks, lg/xl for compact or stacked logos
const scales = { sm: 0.8, md: 1, lg: 1.35, xl: 1.7 };

type Logo = { src: string; alt: string; href: string; solidBg?: boolean; size?: keyof typeof scales };

// solidBg: the file has no transparency, so the white filter would turn it into a blank box
const logos: Logo[] = [
  { src: "/img/logos/money.png", alt: "Money", href: "http://time.com/money/4572115/wear-hijab-work-afraid-civil-rights/", size: "sm" },
  { src: "/img/logos/huffingtonpost.png", alt: "HuffPost", href: "http://huffingtonpost.com/entry/brāv-at-its-best_us_57888eb4e4b0e7c8734fc9a4" },
  { src: "/img/logos/time.png", alt: "Time", href: "http://time.com", size: "sm" },
  { src: "/img/logos/goodmen.png", alt: "Good Men Project", href: "https://goodmenproject.com/featured-content/a-brave-new-world-of-resolving-conflict-fiff/" },
  { src: "/img/logos/yahoo1.png", alt: "Yahoo", href: "http://finance.yahoo.com/news/afraid-wear-hijab-130016074.html", size: "lg" },
  { src: "/img/logos/forbes.png", alt: "Forbes", href: "https://www.forbes.com/sites/lisaroepe/2018/01/26/why-this-ericsson-executive-always-travels-with-her-amazon-echo-dot/#5096d8b0565e", size: "sm" },
  { src: "/img/logos/thrive-global.png", alt: "Thrive Global", href: "https://journal.thriveglobal.com/15-examples-of-how-charitable-giving-helped-a-business-succeed-8cc723e2c3c3?gi=4a5a4bf140ab" },
  { src: "/img/logos/hbr.png", alt: "Harvard Business Review", href: "https://hbr.org/2018/06/how-to-prove-yourself-after-a-promotion", size: "lg" },
  { src: "/img/logos/fox_logo.png", alt: "Fox", href: "https://www.fox.com" },
  { src: "/img/logos/us_news.png", alt: "US News", href: "https://www.usnews.com/education/best-graduate-schools/top-law-schools/articles/2018-04-30/how-to-identify-strong-dispute-resolution-law-programs", solidBg: true },
  { src: "/img/logos/texus.gif", alt: "Texas Association of Mediators", href: "https://www.txmediator.org/conference/"},
  // { src: "/img/logos/best-company.png", alt: "Best Company Expert Contributor", href: "https://bestcompany.com/online-legal-services" },
  { src: "/img/logos/acctm.png", alt: "American College of Civil Trial Mediators", href: "http://www.acctm.org/pg27.cfm", size: "xl" },
  // { src: "/img/logos/google.png", alt: "Google", href: "http://www.google.com"},
  { src: "/img/logos/techForJustice.png", alt: "Tech for Justice", href: "https://www.techforjustice.org/", size: "lg" }
];

function LogoLink({ logo }: { logo: Logo }) {
  const scale = scales[logo.size ?? "md"];
  return (
    <a href={logo.href} target="_blank" rel="noopener noreferrer" className="flex justify-center">
      <Image
        src={logo.src}
        alt={logo.alt}
        width={320}
        height={80}
        style={{ height: `calc(var(--logo-size) * ${scale})`, maxWidth: `min(100%, calc(var(--logo-size) * ${scale} * 3.4))` }}
        className={`w-auto object-contain opacity-70 hover:opacity-100 transition-opacity ${logo.solidBg ? "grayscale" : "brightness-0 invert"}`}
      />
    </a>
  );
}

/** Needs a dark background: the logos are turned white. Large screens fit all 13 in two rows. */
export default function PressLogos() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-y-12">
      {logos.map((logo) => (
        <div key={logo.alt} className="basis-1/2 md:basis-1/5 lg:basis-1/7 px-4">
          <LogoLink logo={logo} />
        </div>
      ))}
    </div>
  );
}
