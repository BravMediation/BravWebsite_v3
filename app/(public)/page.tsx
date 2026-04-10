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
  { icon: "/img/apple_icon.png", label: "Students", w: 80 },
  { icon: "/img/tie_icon.png", label: "Employees of Workplaces", w: 55 },
  { icon: "/img/handshake_icon.png", label: "Civic Organizations", w: 120 },
  { icon: "/img/runningman_icon.png", label: "Sports Leagues", w: 80 },
  { icon: "/img/people_icon.png", label: "Family", w: 120 },
  { icon: "/img/mediator_icon.png", label: "Mediators", w: 80 },
];

const features = [
  {
    align: "left",
    title: "Brāv One Training",
    subtitle: "Become a certified conflict manager",
    body: [
      {
        label: "Training Game",
        text: "Virtual reality games where users navigate real conflict scenarios. Top scores earn certification and a spot in our matchmaking database.",
      },
      {
        label: "Smart Matching",
        text: "Our database stores certified Brāv Ones and uses intelligent queries to match the right person to each unique conflict.",
      },
    ],
    cta: { label: "Become a Brāv One", href: "/bingo" },
    accent: "bg-[#1a1a2e]",
    textColor: "text-white",
  },
  {
    align: "right",
    title: "Videochat Management",
    subtitle: "Be matched with a Brāv One — guided to resolution",
    body: [
      {
        label: "Chat Platform",
        text: "Discuss conflicts with all involved parties and a neutral third-party Brāv One — face to face, online.",
      },
      {
        label: "Edigital Masks",
        text: "Custom digital masks emulate facial expressions for those who may be shy to show their face.",
      },
    ],
    cta: { label: "Schedule a Session", href: "/session" },
    accent: "bg-[#e8b86d]",
    textColor: "text-[#1a1a2e]",
  },
  {
    align: "left",
    title: "Join the Discussion",
    subtitle: "How do we manage conflicts?",
    body: [
      {
        label: "Community Feed",
        text: "Upload videos explaining or demonstrating a conflict you've witnessed or experienced — then vote and comment.",
      },
    ],
    cta: { label: "Enter Discussion", href: "/discussion" },
    accent: "bg-[#1a1a2e]",
    textColor: "text-white",
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="bg-[#1a1a2e] min-h-[calc(100vh-6rem)] flex items-center px-4 py-20">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <p className="text-[#e8b86d] text-sm font-semibold uppercase tracking-widest">
              Conflict Resolution, Reimagined
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white leading-tight">
              Online Conflict<br />Management<br />Platform
            </h1>
            <p className="text-gray-300 text-lg max-w-md leading-relaxed">
              Brāv trains anyone in conflict management strategy. These trained
              Brāv Ones then help resolve the conflicts of others — directly on
              our platform.
            </p>
            <div className="flex flex-wrap gap-4 mt-2">
              <Link
                href="/bingo"
                className="px-7 py-3 bg-[#e8b86d] text-[#1a1a2e] font-bold text-sm uppercase tracking-wider rounded hover:bg-amber-400 transition-colors"
              >
                Become a Brāv One
              </Link>
              <Link
                href="/session"
                className="px-7 py-3 border border-white text-white font-bold text-sm uppercase tracking-wider rounded hover:bg-white hover:text-[#1a1a2e] transition-colors"
              >
                Schedule a Session
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <Image
              src="/img/brav-head.png"
              alt="Brāv Platform"
              width={520}
              height={420}
              className="object-contain"
              priority
            />
          </div>
        </div>
      </section>

      {/* ── Video ─────────────────────────────────────────────────────── */}
      <section className="bg-black">
        <YouTubePlayer videoId="CtjDCjkiYjQ" />
      </section>

      {/* ── Who ───────────────────────────────────────────────────────── */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-[#e8b86d] text-sm font-semibold uppercase tracking-widest mb-2">
            Who is it for?
          </p>
          <h2 className="text-3xl font-extrabold text-[#1a1a2e] mb-12">
            People across every corner of society
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10">
            {audiences.map((a) => (
              <div key={a.label} className="flex flex-col items-center gap-3">
                <div className="h-24 flex items-center justify-center">
                  <Image
                    src={a.icon}
                    alt={a.label}
                    width={a.w}
                    height={a.w}
                    className="object-contain"
                  />
                </div>
                <p className="text-sm font-semibold text-[#1a1a2e] uppercase tracking-wide text-center">
                  {a.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quote ─────────────────────────────────────────────────────── */}
      <section className="bg-[#1a1a2e] py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <svg
            className="mx-auto mb-6 opacity-30"
            width="48"
            height="36"
            viewBox="0 0 48 36"
            fill="none"
          >
            <path
              d="M0 36V22.8C0 16.4 1.6 11.2 4.8 7.2 8 3.2 12.4.8 18 0l2.4 4.2C15.6 5.4 12.4 7.4 10.2 10c-2.2 2.6-3.4 5.8-3.6 9.6H12V36H0Zm26.4 0V22.8c0-6.4 1.6-11.6 4.8-15.6C34.4 3.2 38.8.8 44.4 0l2.4 4.2c-4.8 1.2-8 3.2-10.2 5.8-2.2 2.6-3.4 5.8-3.6 9.6H38.4V36H26.4Z"
              fill="white"
            />
          </svg>
          <blockquote className="text-white text-xl md:text-2xl font-light leading-relaxed italic mb-6">
            The goal of peace operations is not military victory. The conflict is
            the enemy, rather than specific enemy forces.
          </blockquote>
          <p className="text-[#e8b86d] text-sm font-semibold">
            Richard Rinaldo (1994) —{" "}
            <span className="text-gray-400 font-normal">
              US Army Field Manual 100-23: Peace Operations
            </span>
          </p>
        </div>
      </section>

      {/* ── What ──────────────────────────────────────────────────────── */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-[#e8b86d] text-sm font-semibold uppercase tracking-widest mb-2">
            What we do
          </p>
          <h2 className="text-3xl font-extrabold text-[#1a1a2e] mb-12">
            Technology that facilitates the best experience
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-0">
            <div className="flex flex-col items-center gap-4 px-8">
              <Image
                src="/img/laptop_icon.png"
                alt="Community conflict managers"
                width={160}
                height={160}
                className="object-contain"
              />
              <p className="text-sm font-semibold text-[#1a1a2e] uppercase tracking-wide max-w-[160px]">
                Trained Community Members as Conflict Managers
              </p>
            </div>
            <div className="text-4xl font-thin text-[#e8b86d] px-6 select-none">+</div>
            <div className="flex flex-col items-center gap-4 px-8">
              <Image
                src="/img/handshake_icon.png"
                alt="Integration in society"
                width={160}
                height={160}
                className="object-contain"
              />
              <p className="text-sm font-semibold text-[#1a1a2e] uppercase tracking-wide max-w-[160px]">
                Integration of Brāv Trainers in All Corners of Society
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Feature Cards ─────────────────────────────────────────────── */}
      <section className="bg-white py-20 px-4">
        <div className="max-w-5xl mx-auto flex flex-col gap-8">
          {features.map((f) => (
            <div
              key={f.title}
              className={`rounded-2xl p-8 md:p-12 ${f.accent} ${f.textColor} ${
                f.align === "right" ? "md:ml-auto md:w-4/5" : "md:w-4/5"
              }`}
            >
              <h3 className="text-2xl md:text-3xl font-extrabold uppercase tracking-wide mb-1">
                {f.title}
              </h3>
              <p
                className={`text-sm mb-6 ${
                  f.textColor === "text-white" ? "text-gray-400" : "text-[#1a1a2e]/70"
                }`}
              >
                {f.subtitle}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                {f.body.map((b) => (
                  <p key={b.label} className="text-sm leading-relaxed">
                    <span className="font-bold uppercase tracking-wide">
                      {b.label}
                    </span>{" "}
                    — {b.text}
                  </p>
                ))}
              </div>
              <Link
                href={f.cta.href}
                className={`inline-block px-6 py-3 text-sm font-bold uppercase tracking-wider rounded transition-colors ${
                  f.textColor === "text-white"
                    ? "bg-[#e8b86d] text-[#1a1a2e] hover:bg-amber-400"
                    : "bg-[#1a1a2e] text-white hover:bg-[#0f0f1f]"
                }`}
              >
                {f.cta.label}
              </Link>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
