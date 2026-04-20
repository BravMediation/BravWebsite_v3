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
              <span className="text-brav-teal text-[11px] font-bold tracking-[0.2em] uppercase">
                Online Mediation Platform
              </span>
            </div>

            {/* Headline — Raleway 800, very large */}
            <h1 className="font-[800] text-white leading-[1.04] tracking-tight"
              style={{ fontSize: "clamp(3rem, 7vw, 5.5rem)" }}>
              Resolve Conflicts.<br />
              <span
                style={{
                  background: "linear-gradient(135deg, var(--brav-teal) 0%, var(--brav-teal-dark) 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Build Peace.
              </span>
            </h1>

            <p className="font-[300] text-white/50 text-xl leading-[1.8] max-w-[440px]">
              Brāv pairs every conflict with a certified human mediator — guided by smart matching, resolved face to face.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/brav-ones"
                className="px-8 py-4 bg-brav-teal text-white font-[800] text-[11px] tracking-[0.18em] uppercase hover:bg-brav-teal-dark transition-colors"
              >
                Become a Brāv One
              </Link>
              <Link
                href="/session"
                className="px-8 py-4 border border-white/15 text-white/60 font-[800] text-[11px] tracking-[0.18em] uppercase hover:border-white/40 hover:text-white/90 transition-colors"
              >
                Schedule a Session
              </Link>
            </div>
          </div>

          {/* — Image — */}
          <div className="hidden lg:flex items-center justify-center relative">
            {/* Glow rings */}
            <div className="absolute w-[340px] h-[340px] rounded-full border border-white/5" />
            <div className="absolute w-[460px] h-[460px] rounded-full border border-white/[0.03]" />
            {/* Violet glow blob */}
            <div
              className="absolute w-64 h-64 rounded-full pointer-events-none"
              style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--brav-teal) 18%, transparent) 0%, transparent 70%)" }}
            />
            <Image
              src="/img/brav-head.png"
              alt="Brāv"
              width={460}
              height={380}
              className="object-contain relative z-10"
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

      {/* ── How It Works — dark, numbered rows ──────────────────────── */}
      <section className="bg-brav-navy py-28 px-6">
        <div className="max-w-5xl mx-auto">

          <p className="text-[11px] font-[800] tracking-[0.2em] uppercase text-brav-teal mb-3">How it works</p>
          <h2 className="font-[800] text-white mb-16" style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
            Three steps to resolution
          </h2>

          <div className="flex flex-col divide-y divide-white/8">

            {/* Row 1 */}
            <div className="group grid grid-cols-[4rem_1fr_auto] items-center gap-8 py-10 bg-white/[0.04] hover:bg-white/[0.07] transition-colors px-2 -mx-2 border-l-[3px] border-brav-teal pl-4">
              <span className="font-[800] text-5xl leading-none text-brav-teal">01</span>
              <div>
                <h3 className="font-[800] text-white text-xl uppercase tracking-wide mb-1">Get Trained</h3>
                <p className="font-[300] text-white/40 text-[15px] leading-relaxed max-w-lg">
                  Navigate real conflict scenarios in our training simulator. Top scorers earn Brāv One certification.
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
                <h3 className="font-[800] text-white text-xl uppercase tracking-wide mb-1">Get Matched</h3>
                <p className="font-[300] text-white/40 text-[15px] leading-relaxed max-w-lg">
                  Smart algorithms pair you with the right Brāv One — then connect everyone face to face in a secure video session.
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
                <h3 className="font-[800] text-white text-xl uppercase tracking-wide mb-1">Get Resolved</h3>
                <p className="font-[300] text-white/40 text-[15px] leading-relaxed max-w-lg">
                  Share and learn from real scenarios in our community feed. Digital masks ensure privacy for those who need it.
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

      {/* ── Who It's For ──────────────────────────────────────────────── */}
      <section className="bg-white py-28 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-14">
            <p className="text-[11px] font-[800] tracking-[0.2em] uppercase text-brav-teal mb-3">Built for everyone</p>
            <h2 className="font-[800] text-brav-text leading-tight"
              style={{ fontSize: "clamp(2rem, 4vw, 3rem)" }}>
              Conflict is universal.<br />So is Brāv.
            </h2>
            <p className="font-[300] text-brav-muted text-lg mt-4 max-w-sm leading-relaxed">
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
                <span className="font-[800] text-[11px] uppercase tracking-widest text-brav-muted group-hover:text-brav-text transition-colors">
                  {a.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quote ─────────────────────────────────────────────────────── */}
      <section className="bg-brav-navy-deep py-28 px-6">
        <div className="max-w-2xl mx-auto">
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
          <blockquote className="font-[300] text-white/75 text-xl md:text-2xl leading-[1.75] mb-10">
            The goal of peace operations is not military victory. The conflict is
            the enemy, rather than specific enemy forces.
          </blockquote>
          <div className="flex items-center gap-4">
            <div className="h-px w-6 bg-brav-teal" />
            <span className="font-[800] text-[11px] uppercase tracking-widest text-brav-teal">
              Richard Rinaldo — 1994
            </span>
          </div>
          <p className="font-[300] text-white/60 text-xs mt-2 ml-10 tracking-wide">
            US Army Field Manual 100-23: Peace Operations
          </p>
        </div>
      </section>

      {/* ── Final CTA ─────────────────────────────────────────────────── */}
      <section className="bg-brav-sand-light py-28 px-6">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-12">
          <div className="flex-1">
            <p className="text-[11px] font-[800] tracking-[0.2em] uppercase text-brav-teal mb-4">Start today</p>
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
              className="px-8 py-4 bg-brav-teal text-white font-[800] text-[11px] tracking-[0.18em] uppercase hover:bg-brav-teal-dark transition-colors"
            >
              Become a Brāv One
            </Link>
            <Link
              href="/session"
              className="px-8 py-4 border border-brav-sand-mid text-brav-text font-[800] text-[11px] tracking-[0.18em] uppercase hover:border-brav-teal hover:text-brav-teal transition-colors bg-white"
            >
              Book a Session
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
