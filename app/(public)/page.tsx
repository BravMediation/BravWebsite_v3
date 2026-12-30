import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import YouTubePlayer from "@/components/ui/YouTubePlayer";

export const metadata: Metadata = {
  title: "Brāv — Online Conflict Management Platform",
  description:
    "Brāv trains anyone in conflict management strategy. Brāv Ones help resolve conflicts directly on our platform.",
};

const audiences = [
  { icon: "/img/apple_icon.png",      label: "Students",            w: 52  },
  { icon: "/img/tie_icon.png",        label: "Employees",           w: 40  },
  { icon: "/img/handshake_icon.png",  label: "Civic Organizations", w: 80  },
  { icon: "/img/runningman_icon.png", label: "Sports Leagues",      w: 52  },
  { icon: "/img/people_icon.png",     label: "Families",            w: 80  },
  { icon: "/img/mediator_icon.png",   label: "Mediators",           w: 52  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center bg-brav-navy overflow-hidden px-6 py-28">
        {/* Subtle grain-like radial pattern */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 80% 60% at 70% 50%, color-mix(in srgb, var(--brav-teal) 12%, transparent) 0%, transparent 70%)",
          }}
        />
        {/* Thin grid lines */}
        <div
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(var(--brav-sand) 1px, transparent 1px), linear-gradient(90deg, var(--brav-sand) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">

          {/* — Copy — */}
          <div className="flex flex-col gap-8">
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-brav-teal" />
              <span className="text-brav-teal text-brav-md font-bold tracking-[0.2em] uppercase">
                Manage Conflicts. Build Peace.
              </span>
            </div>

            {/* Headline — Raleway 800, very large */}
            <h1 className="font-[800] text-white leading-[1.04] tracking-tight"
              style={{ fontSize: "clamp(3rem, 7vw, 4.5rem)" }}>
              Online Conflict<br />
              <span
                style={{
                  background: "linear-gradient(135deg, var(--brav-teal) 0%, var(--brav-teal-dark) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Management<br />Platform.<br />
              </span>
            </h1>

            <p className="font-[400] text-brav-on-dark text-xl leading-[1.8] max-w-[440px]">
              Conflict management, powered by people. Brāv trains everyday mediators and puts them to work — right on the platform.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/brav-ones"
                className="px-8 py-4 bg-brav-teal text-brav-on-teal font-[800] text-sm tracking-[0.18em] uppercase hover:bg-brav-teal-dark transition-colors"
              >
                Become a Brāv One
              </Link>
              <a
                href="https://www.youtube.com/watch?v=emIz-fkxm4c"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-white/40 text-brav-on-dark-strong font-[800] text-sm tracking-[0.18em] uppercase hover:border-white hover:text-white transition-colors"
              >
                ▶ Walkthrough
              </a>
            </div>
          </div>

          {/* — Image — */}
          <div className="hidden lg:flex items-center justify-center relative">
            {/* Glow rings */}
            <div className="absolute w-[400px] h-[400px] rounded-full border border-white/5" />
            <div className="absolute w-[540px] h-[540px] rounded-full border border-white/[0.03]" />
            {/* Violet glow blob */}
            <div
              className="absolute w-64 h-64 rounded-full pointer-events-none"
              style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--brav-teal) 18%, transparent) 0%, transparent 70%)" }}
            />
            <Image
              src="/img/lion_icon_grey.png"
              alt="Brāv"
              width={600}
              height={600}
              className="object-contain relative z-10 brightness-0 invert"
              style={{ height: "auto" }}
              priority
            />
          </div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-32 pointer-events-none"
          style={{ background: "linear-gradient(to bottom, transparent, var(--brav-navy))" }} />
      </section>

      {/* ── Video ─────────────────────────────────────────────────────── */}
      <section className="bg-brav-navy-deep">
        <YouTubePlayer videoId="CtjDCjkiYjQ" />
      </section>

      {/* ── Who It's For ──────────────────────────────────────────────── */}
      <section className="bg-white py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-14">
            <p className="text-brav-md font-[800] tracking-[0.2em] uppercase text-brav-teal-ink mb-3">Built for everyone</p>
            <h2 className="font-[800] text-brav-text leading-tight"
              style={{ fontSize: "clamp(2.25rem, 4.5vw, 3.5rem)" }}>
              Conflict is universal.<br />So is Brāv.
            </h2>
            <p className="font-[300] text-brav-muted text-xl mt-4 max-w-md leading-relaxed">
              From schools to boardrooms — every community deserves a path to peace.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {audiences.map((a) => (
              <div
                key={a.label}
                className="group flex items-center gap-4 px-6 py-5 border-2 border-brav-sand-mid hover:border-brav-teal hover:bg-brav-sand-light transition-all cursor-default"
              >
                <div className="w-10 flex items-center justify-center flex-shrink-0">
                  <Image
                    src={a.icon}
                    alt=""
                    width={a.w}
                    height={a.w}
                    className="object-contain opacity-40 group-hover:opacity-70 transition-opacity"
                    style={{ maxWidth: "2.5rem", maxHeight: "2.5rem" }}
                  />
                </div>
                <span className="font-[800] text-[11px] lg:text-sm uppercase tracking-widest text-brav-muted group-hover:text-brav-text transition-colors">
                  {a.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quote ─────────────────────────────────────────────────────── */}
      <section className="bg-brav-navy-deep py-28 px-6">
        <div className="max-w-3xl mx-auto">
          {/* Big decorative quote mark */}
          <div
            className="font-[800] leading-none mb-6 select-none"
            style={{
              fontSize: "6rem",
              background: "linear-gradient(135deg, var(--brav-teal) 0%, transparent 80%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            &ldquo;
          </div>
          <blockquote className="font-[300] text-brav-on-dark text-2xl md:text-3xl leading-relaxed mb-10">
            The goal of peace operations is not military victory. The conflict is
            the enemy, rather than specific enemy forces.
          </blockquote>
          <div className="flex items-center gap-4">
            <div className="h-px w-6 bg-brav-teal" />
            <span className="font-[800] text-brav-md uppercase tracking-widest text-brav-teal">
              Richard Rinaldo — 1994
            </span>
          </div>
          <p className="font-[300] text-brav-on-dark text-base mt-2 ml-10 tracking-wide">
            US Army Field Manual 100-23: Peace Operations
          </p>
        </div>
      </section>

      {/* ── What We Do ───────────────────────────────────────────────── */}
      <section className="bg-brav-sand py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-16">
            <p className="text-[11px] font-[800] tracking-[0.2em] uppercase text-brav-teal-ink mb-3">What we do</p>
            <h2 className="font-[800] text-brav-text leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Technology to facilitate the best<br />experience and individual&rsquo;s need
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-brav-sand-mid">

            {/* Card 1 */}
            <div className="bg-white p-10 md:p-12 flex flex-col gap-6 group hover:bg-brav-sand-light transition-colors">
              <div className="w-12 h-12 border-2 border-brav-teal flex items-center justify-center flex-shrink-0">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--brav-teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>
                </svg>
              </div>
              <div>
                <h3 className="font-[800] text-brav-text text-xl uppercase tracking-wide leading-snug mb-3">
                  Trained Community Members as Conflict Managers
                </h3>
                <p className="font-[300] text-brav-muted text-base leading-relaxed">
                  Ordinary people, trained through our virtual conflict scenarios, earn certification as Brāv Ones — neutral, skilled, and ready to help.
                </p>
              </div>
              <div className="mt-auto h-px w-10 bg-brav-teal group-hover:w-16 transition-all duration-300" />
            </div>

            {/* Card 2 */}
            <div className="bg-white p-10 md:p-12 flex flex-col gap-6 group hover:bg-brav-sand-light transition-colors">
              <div className="w-12 h-12 border-2 border-brav-teal flex items-center justify-center flex-shrink-0">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="var(--brav-teal)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
                </svg>
              </div>
              <div>
                <h3 className="font-[800] text-brav-text text-xl uppercase tracking-wide leading-snug mb-3">
                  Integration of Brāv Trainers in All Corners of Society
                </h3>
                <p className="font-[300] text-brav-muted text-base leading-relaxed">
                  From schools to corporations, sports leagues to civic organizations — Brāv Ones are embedded where conflict happens most.
                </p>
              </div>
              <div className="mt-auto h-px w-10 bg-brav-teal group-hover:w-16 transition-all duration-300" />
            </div>

          </div>
        </div>
      </section>

      {/* ── How It Works — dark, numbered rows ──────────────────────── */}
      <section className="bg-brav-navy py-28 px-6">
        <div className="max-w-5xl mx-auto">

          <p className="text-[11px] font-[800] tracking-[0.2em] uppercase text-brav-teal mb-3">How it works</p>
          <h2 className="font-[800] text-white mb-16" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Train, match, and manage — in three steps
          </h2>

          <div className="flex flex-col divide-y divide-white/8">

            {/* Row 1 */}
            <div className="group grid grid-cols-[4rem_1fr_auto] items-center gap-8 py-10 bg-white/[0.04] hover:bg-white/[0.07] transition-colors px-2 -mx-2 border-l-[3px] border-brav-teal pl-4">
              <span className="font-[800] text-5xl leading-none text-brav-teal">01</span>
              <div>
                <h3 className="font-[800] text-white text-xl uppercase tracking-wide mb-1">Brāv One Training</h3>
                <p className="font-[300] text-brav-on-dark text-brav-md leading-relaxed max-w-lg">
                  Play through virtual conflict scenarios and decide how to handle them. Top scorers are certified and entered into our database to help manage others&rsquo; conflicts.
                </p>
              </div>
              <Link href="/brav-ones"
                className="hidden sm:inline-flex items-center gap-2 text-[11px] font-[800] uppercase tracking-widest text-brav-teal whitespace-nowrap group-hover:gap-3 transition-all">
                Become a Brāv One <span aria-hidden>→</span>
              </Link>
            </div>

            {/* Row 2 */}
            <div className="group grid grid-cols-[4rem_1fr_auto] items-center gap-8 py-10 bg-white/[0.04] hover:bg-white/[0.07] transition-colors px-2 -mx-2 border-l-[3px] border-brav-teal pl-4">
              <span className="font-[800] text-5xl leading-none text-brav-teal">02</span>
              <div>
                <h3 className="font-[800] text-white text-xl uppercase tracking-wide mb-1">Videochat Management</h3>
                <p className="font-[300] text-brav-on-dark text-brav-md leading-relaxed max-w-lg">
                  Get matched with a Brāv One and discuss your conflict with all involved parties in a guided video session. Edigital masks let you participate without showing your face.
                </p>
              </div>
              <Link href="/session"
                className="hidden sm:inline-flex items-center gap-2 text-[11px] font-[800] uppercase tracking-widest text-brav-teal whitespace-nowrap group-hover:gap-3 transition-all">
                Schedule a Session <span aria-hidden>→</span>
              </Link>
            </div>

            {/* Row 3 */}
            <div className="group grid grid-cols-[4rem_1fr_auto] items-center gap-8 py-10 bg-white/[0.04] hover:bg-white/[0.07] transition-colors px-2 -mx-2 border-l-[3px] border-brav-teal pl-4">
              <span className="font-[800] text-5xl leading-none text-brav-teal">03</span>
              <div>
                <h3 className="font-[800] text-white text-xl uppercase tracking-wide mb-1">Join the Discussion</h3>
                <p className="font-[300] text-brav-on-dark text-brav-md leading-relaxed max-w-lg">
                  Upload videos of conflicts you&rsquo;ve witnessed or been part of, then vote and comment. Learn from real scenarios shared by the community.
                </p>
              </div>
              <Link href="/discussion"
                className="hidden sm:inline-flex items-center gap-2 text-[11px] font-[800] uppercase tracking-widest text-brav-teal whitespace-nowrap group-hover:gap-3 transition-all">
                Join Discussion <span aria-hidden>→</span>
              </Link>
            </div>

          </div>
        </div>
      </section>

      {/* ── Final CTA ─────────────────────────────────────────────────── */}
      <section className="bg-brav-sand-light py-28 px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-12">
          <div className="flex-1">
            <p className="text-[11px] font-[800] tracking-[0.2em] uppercase text-brav-teal-ink mb-4">Start today</p>
            <h2 className="font-[800] text-brav-text leading-[1.05]"
              style={{ fontSize: "clamp(2.2rem, 5vw, 3.8rem)" }}>
              Ready to resolve?
            </h2>
            <p className="font-[300] text-brav-muted text-lg mt-4 max-w-sm leading-relaxed">
              Join thousands finding peace through certified, human-centered mediation.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 md:pb-1">
            <Link
              href="/brav-ones"
              className="px-8 py-4 bg-brav-teal text-brav-on-teal font-[800] text-sm tracking-[0.18em] uppercase hover:bg-brav-teal-dark transition-colors"
            >
              Become a Brāv One
            </Link>
            <Link
              href="/session"
              className="px-8 py-4 border border-brav-sand-mid text-brav-text font-[800] text-sm tracking-[0.18em] uppercase hover:border-brav-teal hover:text-brav-teal-ink transition-colors bg-white"
            >
              Book a Session
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
