import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Contact | Brāv",
  description: "Get in touch with the Brāv team for questions, partnerships, or media inquiries.",
};

const contactReasons = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
    label: "General Inquiry",
    value: "general",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
    label: "Partnerships",
    value: "partnerships",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2z" />
        <path d="M2 6h4" /><path d="M2 10h4" /><path d="M2 14h4" /><path d="M2 18h4" />
      </svg>
    ),
    label: "Media & Press",
    value: "media",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4" /><path d="M12 16h.01" />
      </svg>
    ),
    label: "Support",
    value: "support",
  },
];

export default function ContactPage() {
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
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-brav-teal/8 blur-[80px] pointer-events-none" />
        <div className="relative max-w-5xl mx-auto">
          <span className="inline-block text-brav-teal text-xs font-bold tracking-widest uppercase mb-4">
            Get in Touch
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white uppercase tracking-wide mb-4 leading-tight">
            Contact Brāv
          </h1>
          <p className="text-brav-on-dark text-lg max-w-xl leading-relaxed">
            Questions, partnerships, media inquiries — we read every message. You can also reach us directly at{" "}
            <a href="mailto:info@brav.org" className="text-brav-teal hover:underline">
              info@brav.org
            </a>
            .
          </p>
        </div>
      </section>

      {/* Main */}
      <section className="bg-brav-sand py-16 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Left — info */}
          <div className="flex flex-col gap-8">
            <div>
              <p className="text-brav-teal-ink text-xs font-bold tracking-widest uppercase mb-3">Direct Contact</p>
              <a
                href="mailto:info@brav.org"
                className="flex items-center gap-3 text-brav-text font-semibold text-base hover:text-brav-teal-ink transition-colors"
              >
                <span className="w-9 h-9 bg-brav-teal/10 flex items-center justify-center text-brav-teal-ink flex-shrink-0">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                info@brav.org
              </a>
            </div>

            <div>
              <p className="text-brav-teal-ink text-xs font-bold tracking-widest uppercase mb-3">Reason for Contact</p>
              <div className="flex flex-col gap-2">
                {contactReasons.map(({ icon, label }) => (
                  <div key={label} className="flex items-center gap-3 text-brav-muted text-sm">
                    <span className="text-brav-teal-ink">{icon}</span>
                    {label}
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t border-brav-sand-mid pt-6">
              <p className="text-brav-teal-ink text-xs font-bold tracking-widest uppercase mb-3">Quick Links</p>
              <div className="flex flex-col gap-2">
                <Link href="/session" className="text-brav-muted text-sm hover:text-brav-teal-ink transition-colors">
                  → Book a Session
                </Link>
                <Link href="/brav-ones" className="text-brav-muted text-sm hover:text-brav-teal-ink transition-colors">
                  → Become a Brāv One
                </Link>
                <Link href="/faq" className="text-brav-muted text-sm hover:text-brav-teal-ink transition-colors">
                  → FAQ
                </Link>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div className="lg:col-span-2">
            <div className="bg-white border border-brav-sand-mid p-8 md:p-10">
              <p className="text-brav-text font-extrabold text-lg uppercase tracking-wide mb-6">Send a Message</p>
              <form className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="flex flex-col gap-1.5">
                    <label className="text-brav-text text-xs font-bold uppercase tracking-widest">Name</label>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your full name"
                      required
                      className="border border-brav-sand-mid bg-brav-sand px-4 py-3 text-sm text-brav-text placeholder-brav-muted focus:outline-none focus:border-brav-teal transition-colors"
                    />
                  </div>
                  <div className="flex flex-col gap-1.5">
                    <label className="text-brav-text text-xs font-bold uppercase tracking-widest">Email</label>
                    <input
                      type="email"
                      name="email"
                      placeholder="your@email.com"
                      required
                      className="border border-brav-sand-mid bg-brav-sand px-4 py-3 text-sm text-brav-text placeholder-brav-muted focus:outline-none focus:border-brav-teal transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-brav-text text-xs font-bold uppercase tracking-widest">Subject</label>
                  <select
                    name="subject"
                    required
                    defaultValue=""
                    className="border border-brav-sand-mid bg-brav-sand px-4 py-3 text-sm text-brav-text focus:outline-none focus:border-brav-teal transition-colors appearance-none"
                  >
                    <option value="" disabled>Select a topic</option>
                    {contactReasons.map(({ label, value }) => (
                      <option key={value} value={value}>{label}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-brav-text text-xs font-bold uppercase tracking-widest">Message</label>
                  <textarea
                    name="message"
                    rows={6}
                    placeholder="Tell us how we can help..."
                    required
                    className="border border-brav-sand-mid bg-brav-sand px-4 py-3 text-sm text-brav-text placeholder-brav-muted focus:outline-none focus:border-brav-teal transition-colors resize-none"
                  />
                </div>

                <div className="flex items-center justify-between pt-2">
                  <p className="text-brav-muted text-xs">We typically respond within 1–2 business days.</p>
                  <button
                    type="submit"
                    className="px-8 py-3 bg-brav-teal text-brav-on-teal text-sm font-bold uppercase tracking-widest hover:bg-brav-teal-dark transition-colors flex-shrink-0"
                  >
                    Send Message
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </section>

      {/* CTA */}
      <section className="bg-brav-navy-deep py-16 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-brav-teal text-xs font-bold tracking-widest uppercase mb-2">Already Know What You Need?</p>
            <h2 className="text-2xl font-extrabold text-white uppercase tracking-wide leading-tight">
              Skip the Form
            </h2>
            <p className="text-brav-on-dark text-base mt-2 max-w-md">
              Book a session directly or explore becoming a Brāv One — no waiting required.
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <Link
              href="/session"
              className="px-6 py-3 bg-brav-teal text-brav-on-teal text-sm font-bold uppercase tracking-widest hover:bg-brav-teal-dark transition-colors"
            >
              Book a Session
            </Link>
            <Link
              href="/brav-ones"
              className="px-6 py-3 border border-white/25 text-brav-on-dark-strong text-sm font-bold uppercase tracking-widest hover:border-white hover:text-white transition-colors"
            >
              Become a Brāv One
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
