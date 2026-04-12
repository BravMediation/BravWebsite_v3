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

const sessionTypes = [
  {
    label: "Personal",
    tag: "Individual",
    description: "For individuals who need to manage a present conflict",
    features: [
      "Face-to-face video chat with all involved parties and a neutral Brāv One",
      "Edigital masks emulate facial expressions for those who prefer privacy",
      "Empowerment through direct compromise and guided dialogue",
      "Early intervention before escalation or legal action",
      "Accountability framework to maintain peace and prevent future conflict",
      "Greater potential for lasting personal and professional relationships",
      "Latest technology improves engagement and nonviolent outcomes",
    ],
    cta: { label: "Schedule a Session", href: "/login" },
    primary: true,
  },
  {
    label: "Group",
    tag: "Organizations",
    description: "For companies, schools, and sports leagues that need proactive or reactive conflict management",
    features: [
      "Chat platform for group discussions with all parties and a Brāv One",
      "Edigital masks for those who prefer not to show their faces",
      "Option to include Brāv One training and certification for your team",
      "Early intervention before escalation or legal action",
      "Accountability framework to maintain peace and prevent future conflict",
      "Greater potential for lasting team and organizational relationships",
      "Latest technology improves engagement and nonviolent outcomes",
    ],
    cta: { label: "Learn More", href: "/contact" },
    primary: false,
  },
  {
    label: "Non-Profits",
    tag: "Mission-Driven",
    description: "For nonprofits that need conflict management support now or want to prepare for the future",
    features: [
      "Chat platform for discussions with all parties and a Brāv One",
      "Edigital masks for those who prefer not to show their faces",
      "Option to include Brāv One training and certification",
      "Early intervention before escalation or legal action",
      "Accountability framework to maintain peace and prevent future conflict",
      "Greater potential for lasting community relationships",
      "Latest technology improves engagement and nonviolent outcomes",
    ],
    cta: { label: "Learn More", href: "/contact" },
    primary: false,
  },
];

// ─── Page ────────────────────────────────────────────────────────────────────

export default function SessionPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1B2E4B] py-20 px-6 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#2AADA0 1px, transparent 1px), linear-gradient(90deg, #2AADA0 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#2AADA0]/8 blur-[100px] pointer-events-none" />

        <div className="relative max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <div className="flex flex-col gap-5 md:w-3/5">
            <span className="inline-block text-[#2AADA0] text-xs font-bold tracking-widest uppercase">
              Book a Session
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white uppercase tracking-wide leading-tight">
              Match with a <span className="text-[#2AADA0]">Brāv One</span>
            </h1>
            <p className="text-white/55 text-lg leading-relaxed">
              Get guided to{" "}
              <strong className="text-white">successful conflict management</strong> — face to face, online, with a trained and neutral third party.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/login"
                className="px-6 py-3 bg-[#2AADA0] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#1D9E75] transition-colors"
              >
                Schedule a Session
              </Link>
              <Link
                href="/brav-ones"
                className="px-6 py-3 border border-white/25 text-white/70 text-xs font-bold uppercase tracking-widest hover:border-white hover:text-white transition-colors"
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
      <section className="bg-[#0F1F35]">
        <div className="border-y border-[#2AADA0]/20">
          <YouTubePlayer videoId="7KXM1TbuBqc" />
        </div>
      </section>

      {/* Three Pillars */}
      <section className="bg-[#F7FAFC] py-16 px-6 border-b border-[#EDE8E1]">
        <div className="max-w-5xl mx-auto">
          <span className="text-[#2AADA0] text-xs font-bold tracking-widest uppercase">Why Brāv</span>
          <h2 className="text-2xl font-extrabold uppercase tracking-widest text-[#0F1F35] mt-1 mb-10">
            How It Works
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pillars.map((p, i) => (
              <div key={i} className="flex flex-col gap-4 p-6 bg-white border border-[#EDE8E1]">
                <div className="w-10 h-10 flex items-center justify-center bg-[#2AADA0]/10 text-[#2AADA0]">
                  {p.icon}
                </div>
                <p className="text-[#0F1F35] text-sm leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Session Types */}
      <section className="bg-[#F6F2ED] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <span className="text-[#2AADA0] text-xs font-bold tracking-widest uppercase">Session Types</span>
          <h2 className="text-2xl font-extrabold uppercase tracking-widest text-[#0F1F35] mt-1 mb-10">
            Choose Your Plan
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {sessionTypes.map((s) => (
              <div
                key={s.label}
                className={`flex flex-col border ${s.primary ? "border-[#2AADA0]" : "border-[#EDE8E1]"} bg-white relative`}
              >
                {s.primary && (
                  <div className="bg-[#2AADA0] text-white text-[10px] font-bold uppercase tracking-widest text-center py-1.5">
                    Most Popular
                  </div>
                )}
                <div className="p-7 flex flex-col gap-4 flex-1">
                  <div>
                    <span className="text-[#2AADA0] text-[10px] font-bold uppercase tracking-widest">{s.tag}</span>
                    <h3 className="text-xl font-extrabold text-[#0F1F35] uppercase tracking-wide mt-0.5">
                      {s.label}
                    </h3>
                    <p className="text-[#64748B] text-sm mt-1 leading-snug">{s.description}</p>
                  </div>

                  <div className="h-px bg-[#EDE8E1]" />

                  <ul className="flex flex-col gap-2.5 flex-1">
                    {s.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span className="text-[#2AADA0] mt-0.5 flex-shrink-0">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </span>
                        <span className="text-[#0F1F35] text-xs leading-relaxed">{f}</span>
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={s.cta.href}
                    className={`mt-4 block text-center px-5 py-3 text-xs font-bold uppercase tracking-widest transition-colors ${
                      s.primary
                        ? "bg-[#2AADA0] text-white hover:bg-[#1D9E75]"
                        : "bg-[#1B2E4B] text-white hover:bg-[#0F1F35]"
                    }`}
                  >
                    {s.cta.label}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-[#0F1F35] py-16 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-[#2AADA0] text-xs font-bold tracking-widest uppercase mb-2">Ready to Resolve?</p>
            <h2 className="text-2xl font-extrabold text-white uppercase tracking-wide leading-tight">
              Not sure which session type is right?
            </h2>
            <p className="text-white/45 text-sm mt-2 max-w-md">
              Reach out to the Brāv team — we can help you decide which option best fits your situation.
            </p>
          </div>
          <Link
            href="/contact"
            className="flex-shrink-0 px-8 py-3 bg-[#2AADA0] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#1D9E75] transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
