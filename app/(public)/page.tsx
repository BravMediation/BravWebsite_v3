import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CallToAction from "@/components/sections/CallToAction";
import PressLogos from "@/components/sections/PressLogos";
import AccentList from "@/components/ui/AccentList";
import Icon from "@/components/ui/Icon";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";
import StepList from "@/components/ui/StepList";
import YouTubePlayer from "@/components/ui/YouTubePlayer";
import { SCHEDULE_URL } from "@/lib/content/links";
import { steps } from "@/lib/content/steps";

export const metadata: Metadata = {
  title: "Brāv — Online Conflict Management Platform",
  description:
    "Brāv trains anyone in conflict management strategy. Brāv Ones help people manage conflicts directly on our platform.",
};

const audiences = [
  { icon: "/img/apple_icon.png", label: "Students" },
  { icon: "/img/tie_icon.png", label: "Employees" },
  { icon: "/img/handshake_icon.png", label: "Civic Organizations" },
  { icon: "/img/runningman_icon.png", label: "Sports Leagues" },
  { icon: "/img/people_icon.png", label: "Families" },
  { icon: "/img/mediator_icon.png", label: "Mediators" },
];

const bravOneBenefits = [
  "Learn conflict management skills you can use at school, work and home",
  "Train through virtual conflict scenarios, at your own pace",
  "Earn certification and help people manage real conflicts",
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
            <div className="flex items-center gap-3">
              <div className="h-px w-8 bg-brav-teal" />
              <span className="type-eyebrow">Manage Conflicts. Build Peace.</span>
            </div>

            <h1 className="type-display">
              Online Conflict<br />
              <span className="bg-linear-to-br from-brav-teal to-brav-teal-dark bg-clip-text text-transparent">
                Management<br />Platform.
              </span>
            </h1>

            <p className="type-lead max-w-md">
              Conflict management, powered by people. Brāv trains everyday mediators and puts them to work — right on the platform.
            </p>

            <div className="flex flex-wrap gap-3 pt-2">
              <Link href={SCHEDULE_URL} className="btn btn-primary">Schedule a Session</Link>
              <Link href="/brav-ones" className="btn btn-outline">Become a Brāv One</Link>
            </div>
            <a
              href="https://www.youtube.com/watch?v=emIz-fkxm4c"
              target="_blank"
              rel="noopener noreferrer"
              className="type-link self-start"
            >
              <span aria-hidden>▶</span> Watch the walkthrough
            </a>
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

      {/* ── Who it's for ──────────────────────────────────────────────── */}
      <Section tone="white">
        <SectionHeader
          eyebrow="Built for everyone"
          title={<>Conflict is universal.<br />So is Brāv.</>}
          lead="From schools to boardrooms — every community deserves a path to peace."
        />
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mt-14">
          {audiences.map((a) => (
            <div
              key={a.label}
              className="flex flex-col lg:flex-row items-start lg:items-center gap-4 px-4 lg:px-6 py-5 border-2 border-brav-sand-mid"
            >
              <Icon src={a.icon} />
              <span className="type-label">{a.label}</span>
            </div>
          ))}
        </div>
      </Section>

      {/* ── How it works ──────────────────────────────────────────────── */}
      <Section tone="navy" width="wide">
        <SectionHeader eyebrow="How it works" title="From conflict to agreement in three steps" />
        <div className="grid lg:grid-cols-[1fr_2fr] gap-14 items-center mt-14">
          <StepList steps={steps} />
          <YouTubePlayer videoId="CtjDCjkiYjQ" shape="4096 / 2160" />
        </div>
        <Link href="/how-it-works" className="type-link mt-10">See how it works <span aria-hidden>→</span></Link>
      </Section>

      {/* ── Become a Brāv One ─────────────────────────────────────────── */}
      <Section tone="white">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          <SectionHeader
            eyebrow="Become a Brāv One"
            title="Help others find common ground"
            lead="Brāv Ones are ordinary people, trained to guide others through conflict."
          />
          <div>
            <AccentList items={bravOneBenefits} />
            <Link href="/brav-ones" className="btn btn-primary mt-10">Become a Brāv One</Link>
          </div>
        </div>
      </Section>

      {/* ── Featured in ───────────────────────────────────────────────── */}
      <Section tone="navyDeep" width="wide">
        <h2 className="type-eyebrow text-center mb-12">Featured in</h2>
        <PressLogos />
      </Section>

      {/* ── Final call to action ──────────────────────────────────────── */}
      <CallToAction
        eyebrow="Start today"
        title="Ready to talk it out?"
        lead="Find peace through certified, human-centered conflict management."
      >
        <Link href={SCHEDULE_URL} className="btn btn-primary">Schedule a Session</Link>
        <Link href="/brav-ones" className="btn btn-outline">Become a Brāv One</Link>
      </CallToAction>
    </>
  );
}
