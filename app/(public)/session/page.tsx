import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import YouTubePlayer from "@/components/ui/YouTubePlayer";

export const metadata: Metadata = {
  title: "Schedule a Session | Brāv",
  description: "Match with a Brāv One and get guided to successful conflict management. Choose a session type that fits your needs.",
};

// ─── Data ────────────────────────────────────────────────────────────────────

const pillars = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
    ),
    text: "Brāv uses technology to facilitate a new way to manage problems",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
      </svg>
    ),
    text: "An online resource of caring, trained individuals available for support",
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
      </svg>
    ),
    text: "Maintaining the utmost values to uphold your privacy throughout every session",
  },
];

const sharedFeatures = [
  "4 conflict management sessions per month",
  "Edigital masks emulates facial expressions for those the shy when facing conflict",
  "Empowerment through direct compromise",
  "Early intervention is possible prior to escalation and potential legal action",
  "Provides accountability that is crucial for preventing future conflict",
  "Greater potential for long lasting personal and professional relationships",
];

const sessionTypes = [
  {
    label: "Personal",
    tag: "Individual",
    price: "$15",
    billingAnnual: "per month per user, billed annually",
    billingMonthly: "or $20 month to month",
    description: "For individuals who need to resolve a present conflict, whether at home, at work, or in daily life",
    features: sharedFeatures,
    personal: true,
  },
  {
    label: "Group",
    tag: "Organizations",
    price: "$30",
    billingAnnual: "per month per user, billed annually",
    billingMonthly: "or $40 month to month",
    description: "For companies, schools, sports leagues etc, that may need management in the future or are currently in need of a solution",
    features: sharedFeatures,
    personal: false,
  },
  {
    label: "Nonprofit",
    tag: "Mission-Driven",
    price: "$15",
    billingAnnual: "per month per user, billed annually",
    billingMonthly: "or $20 month to month",
    description: "For nonprofits, that may need management in the future or are currently in need of a solution",
    features: sharedFeatures,
    personal: false,
  },
];

// ─── Page ────────────────────────────────────────────────────────────────────

export default function SessionPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brav-navy py-20 px-6 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(var(--brav-teal) 1px, transparent 1px), linear-gradient(90deg, var(--brav-teal) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-brav-teal/8 blur-[100px] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex flex-col gap-5 md:w-3/5">
            <span className="inline-block text-brav-teal text-xs font-bold tracking-widest uppercase">
              Book a Session
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-wide leading-tight">
              Match with a <span className="text-brav-teal">Brāv One</span>
            </h1>
            <p className="text-brav-on-dark text-lg leading-relaxed">
              Get guided to{" "}
              <strong className="text-white">successful conflict management</strong> — face to face, online, with a trained and neutral third party.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/login"
                className="px-6 py-3 bg-brav-teal text-brav-on-teal text-sm font-bold uppercase tracking-widest hover:bg-brav-teal-dark transition-colors"
              >
                Schedule a Session
              </Link>
              <Link
                href="/brav-ones"
                className="px-6 py-3 border border-white/25 text-brav-on-dark-strong text-sm font-bold uppercase tracking-widest hover:border-white hover:text-white transition-colors"
              >
                What is a Brāv One?
              </Link>
            </div>
          </div>
          <div className="md:w-2/5 flex justify-center">
            <Image
              src="/img/glasses.png"
              alt="Brāv session"
              width={320}
              height={260}
              className="object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Video */}
      <section className="bg-brav-navy-deep">
        <div className="border-y border-brav-teal/20">
          <YouTubePlayer videoId="7KXM1TbuBqc" />
        </div>
      </section>

      {/* Three Pillars */}
      <section className="bg-brav-sand-light py-16 px-6 border-b border-brav-sand-mid">
        <div className="max-w-5xl mx-auto">
          <span className="text-brav-teal-ink text-xs font-bold tracking-widest uppercase">Why Brāv</span>
          <h2 className="text-2xl font-extrabold uppercase tracking-widest text-brav-text mt-1 mb-10">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((p, i) => (
              <div key={i} className="flex flex-col gap-4 p-6 bg-white border border-brav-sand-mid">
                <div className="w-10 h-10 flex items-center justify-center bg-brav-teal/10 text-brav-teal-ink">
                  {p.icon}
                </div>
                <p className="text-brav-text text-base leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Session Types */}
      <section className="bg-brav-sand py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <span className="text-brav-teal-ink text-xs font-bold tracking-widest uppercase">Session Types</span>
          <h2 className="text-2xl font-extrabold uppercase tracking-widest text-brav-text mt-1 mb-10">
            Choose Your Plan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {sessionTypes.map((s) => (
              <div key={s.label} className="flex flex-col border border-brav-sand-mid bg-white">
                <div className="p-7 flex flex-col gap-4 flex-1">
                  <div className="h-[140px]">
                    <span className="text-brav-teal-ink text-[10px] font-bold uppercase tracking-widest">{s.tag}</span>
                    <h3 className="text-xl font-extrabold text-brav-text uppercase tracking-wide mt-0.5">
                      {s.label}
                    </h3>
                    <p className="text-brav-muted text-base mt-1 leading-snug">{s.description}</p>
                  </div>
                  <div>
                    <p className="text-5xl font-extrabold text-brav-text">{s.price}</p>
                    <p className="text-xs text-brav-muted mt-1">{s.billingAnnual}</p>
                    <p className="text-xs text-brav-muted">{s.billingMonthly}</p>
                  </div>

                  <div className="h-px bg-brav-sand-mid" />

                  <ul className="flex flex-col gap-2.5 flex-1">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span className="text-brav-teal-ink mt-0.5 flex-shrink-0">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                        <span className="text-brav-text text-sm leading-relaxed">{f}</span>
                      </li>
                    ))}
                  </ul>

                  {s.personal ? (
                    <div className="flex gap-3 mt-2">
                      <Link
                        href="/login"
                        className="flex-1 text-center px-2 py-2.5 border border-brav-sand-mid text-brav-text text-sm font-bold uppercase tracking-widest hover:border-brav-teal hover:text-brav-teal-ink transition-colors"
                      >
                        Free Trial
                      </Link>
                      <Link
                        href="/login"
                        className="flex-1 text-center px-2 py-2.5 bg-brav-teal text-brav-on-teal text-sm font-bold uppercase tracking-widest hover:bg-brav-teal-dark transition-colors"
                      >
                        Buy It
                      </Link>
                    </div>
                  ) : (
                    <Link
                      href="/contact"
                      className="block text-center px-5 py-2.5 bg-brav-navy text-white text-sm font-bold uppercase tracking-widest hover:bg-brav-navy-deep transition-colors mt-2"
                    >
                      Learn More
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-brav-navy-deep py-16 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-brav-teal text-xs font-bold tracking-widest uppercase mb-2">Ready to Resolve?</p>
            <h2 className="text-2xl font-extrabold text-white uppercase tracking-wide leading-tight">
              Not sure which session type is right?
            </h2>
            <p className="text-brav-on-dark text-base mt-2 max-w-md">
              Reach out to the Brāv team — we can help you decide which option best fits your situation.
            </p>
          </div>
          <Link
            href="/contact"
            className="flex-shrink-0 px-8 py-3 bg-brav-teal text-brav-on-teal text-sm font-bold uppercase tracking-widest hover:bg-brav-teal-dark transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
