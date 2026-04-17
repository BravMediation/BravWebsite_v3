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
  { icon: "/img/apple_icon.png", label: "Students", w: 72 },
  { icon: "/img/tie_icon.png", label: "Employees", w: 52 },
  { icon: "/img/handshake_icon.png", label: "Civic Organizations", w: 110 },
  { icon: "/img/runningman_icon.png", label: "Sports Leagues", w: 72 },
  { icon: "/img/people_icon.png", label: "Family", w: 110 },
  { icon: "/img/mediator_icon.png", label: "Mediators", w: 72 },
];

const features = [
  {
    align: "left",
    tag: "Step 01",
    title: "Brāv One Training",
    subtitle: "Become a certified conflict manager",
    body: [
      { label: "Training Game", text: "Virtual reality games where users navigate real conflict scenarios. Top scores earn certification and a spot in our matchmaking database." },
      { label: "Smart Matching", text: "Our database stores certified Brāv Ones and uses intelligent queries to match the right person to each unique conflict." },
    ],
    cta: { label: "Become a Brāv One", href: "/brav-ones" },
  },
  {
    align: "right",
    tag: "Step 02",
    title: "Videochat Management",
    subtitle: "Be matched with a Brāv One — guided to resolution",
    body: [
      { label: "Chat Platform", text: "Discuss conflicts with all involved parties and a neutral third-party Brāv One — face to face, online." },
      { label: "Edigital Masks", text: "Custom digital masks emulate facial expressions for those who may be shy to show their face." },
    ],
    cta: { label: "Schedule a Session", href: "/session" },
  },
  {
    align: "left",
    tag: "Step 03",
    title: "Join the Discussion",
    subtitle: "Share, vote, and learn from the community",
    body: [
      { label: "Community Feed", text: "Upload videos explaining or demonstrating a conflict you've witnessed or experienced — then vote and comment." },
    ],
    cta: { label: "Enter Discussion", href: "/discussion" },
  },
];

export default function HomePage() {
  return (
    <>
      {/* ── Hero ────────────────────────────────────────────────────── */}
      <section className="relative min-h-[calc(100vh-6rem)] flex items-center px-6 py-24 overflow-hidden bg-[#1B2E4B]">
        {/* subtle grid texture */}
        <div
          className="absolute inset-0 opacity-[0.04] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#2AADA0 1px, transparent 1px), linear-gradient(90deg, #2AADA0 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        {/* glow blob */}
        <div className="absolute -top-32 -left-32 w-[600px] h-[600px] rounded-full bg-[#2AADA0]/10 blur-[120px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="flex flex-col gap-7">
            {/* pill label */}
            <span className="inline-flex w-fit items-center gap-2 px-3 py-1 rounded-full bg-[#2AADA0]/15 border border-[#2AADA0]/30 text-[#2AADA0] text-xs font-bold tracking-widest uppercase">
              <span className="w-1.5 h-1.5 rounded-full bg-[#2AADA0]" />
              Conflict Resolution Platform
            </span>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white leading-[1.05] tracking-tight">
              Online<br />
              <span className="text-[#2AADA0]">Conflict</span><br />
              Management
            </h1>

            <p className="text-white/55 text-lg leading-relaxed max-w-sm">
              Brāv trains anyone in conflict management strategy. Trained Brāv Ones then resolve the conflicts of others — directly on our platform.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <Link
                href="/brav-ones"
                className="px-6 py-3 bg-[#2AADA0] text-white font-bold text-sm uppercase tracking-wider hover:bg-[#1D9E75] transition-colors"
              >
                Become a Brāv One
              </Link>
              <Link
                href="/session"
                className="px-6 py-3 border border-white/25 text-white/75 font-bold text-sm uppercase tracking-wider hover:border-white hover:text-white transition-colors"
              >
                Schedule a Session
              </Link>
            </div>
          </div>

          <div className="hidden md:flex justify-center items-center relative">
            <div className="absolute w-80 h-80 rounded-full bg-[#2AADA0]/8 blur-3xl" />
            <Image
              src="/img/brav-head.png"
              alt="Brāv Platform"
              width={500}
              height={400}
              className="object-contain relative z-10 drop-shadow-2xl"
              priority
            />
          </div>
        </div>
      </section>

      {/* ── Video ───────────────────────────────────────────────────── */}
      <section className="bg-[#0F1F35]">
        <div className="border-y border-[#2AADA0]/20">
          <YouTubePlayer videoId="CtjDCjkiYjQ" />
        </div>
      </section>

      {/* ── Who ─────────────────────────────────────────────────────── */}
      <section className="bg-[#F7FAFC] py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-[#2AADA0] text-xs font-bold tracking-widest uppercase mb-3">Who is it for?</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F1F35] mb-4">
            People across every corner of society
          </h2>
          <p className="text-[#64748B] mb-14 max-w-md mx-auto">
            From schools to boardrooms, sports leagues to families — conflict is universal. So is Brāv.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8">
            {audiences.map((a) => (
              <div
                key={a.label}
                className="flex flex-col items-center gap-4 p-6 bg-white border border-[#EDE8E1] hover:border-[#2AADA0] hover:shadow-sm transition-all group"
              >
                <div className="h-20 flex items-center justify-center">
                  <Image src={a.icon} alt={a.label} width={a.w} height={a.w} className="object-contain" />
                </div>
                <p className="text-xs font-bold text-[#0F1F35] uppercase tracking-widest text-center group-hover:text-[#2AADA0] transition-colors">
                  {a.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Quote ───────────────────────────────────────────────────── */}
      <section className="bg-[#0F1F35] py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-[#2AADA0] text-6xl font-serif leading-none mb-4 opacity-40">&ldquo;</div>
          <blockquote className="text-white text-xl md:text-2xl font-light leading-relaxed mb-6">
            The goal of peace operations is not military victory. The conflict is
            the enemy, rather than specific enemy forces.
          </blockquote>
          <div className="flex items-center justify-center gap-3">
            <div className="w-8 h-px bg-[#2AADA0]" />
            <p className="text-[#2AADA0] text-sm font-semibold tracking-wide">
              Richard Rinaldo, 1994
            </p>
            <div className="w-8 h-px bg-[#2AADA0]" />
          </div>
          <p className="text-white/35 text-xs mt-2 tracking-wide">US Army Field Manual 100-23: Peace Operations</p>
        </div>
      </section>

      {/* ── What ────────────────────────────────────────────────────── */}
      <section className="bg-[#F6F2ED] py-24 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-[#2AADA0] text-xs font-bold tracking-widest uppercase mb-3">What we do</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0F1F35] mb-14">
            Technology that facilitates the best experience
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <div className="flex-1 max-w-[220px] flex flex-col items-center gap-4 p-8 bg-white border border-[#EDE8E1]">
              <Image src="/img/laptop_icon.png" alt="Community conflict managers" width={140} height={140} className="object-contain" style={{ filter: "brightness(0) saturate(100%) invert(17%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(20%) contrast(50%)" }} />
              <p className="text-xs font-bold text-[#0F1F35] uppercase tracking-widest text-center leading-relaxed">
                Trained Community Members as Conflict Managers
              </p>
            </div>
            <div className="flex flex-col items-center gap-1 px-4">
              <div className="text-3xl font-bold text-[#2AADA0]">+</div>
              <div className="w-px h-8 bg-[#EDE8E1]" />
            </div>
            <div className="flex-1 max-w-[220px] flex flex-col items-center gap-4 p-8 bg-white border border-[#EDE8E1]">
              <Image src="/img/handshake_icon.png" alt="Integration in society" width={140} height={140} className="object-contain" style={{ filter: "brightness(0) saturate(100%) invert(17%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(20%) contrast(55%)" }} />
              <p className="text-xs font-bold text-[#0F1F35] uppercase tracking-widest text-center leading-relaxed">
                Integration of Brāv Trainers in All Corners of Society
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Feature Cards ───────────────────────────────────────────── */}
      <section className="bg-white py-24 px-6">
        <div className="max-w-5xl mx-auto flex flex-col gap-0">
          {features.map((f, i) => (
            <div
              key={f.title}
              className={`flex flex-col md:flex-row ${f.align === "right" ? "md:flex-row-reverse" : ""} border border-[#EDE8E1] ${i > 0 ? "border-t-0" : ""}`}
            >
              {/* Accent sidebar */}
              <div className="bg-[#2AADA0] md:w-2 w-full h-2 md:h-auto flex-shrink-0" />

              <div className="flex-1 p-8 md:p-12 bg-white">
                <span className="text-[#2AADA0] text-xs font-bold tracking-widest uppercase">{f.tag}</span>
                <h3 className="text-2xl md:text-3xl font-extrabold text-[#0F1F35] uppercase tracking-wide mt-1 mb-1">
                  {f.title}
                </h3>
                <p className="text-[#64748B] text-sm mb-7">{f.subtitle}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
                  {f.body.map((b) => (
                    <div key={b.label} className="flex flex-col gap-1">
                      <p className="text-[#2AADA0] text-xs font-bold uppercase tracking-widest">{b.label}</p>
                      <p className="text-[#0F1F35] text-base leading-relaxed">{b.text}</p>
                    </div>
                  ))}
                </div>
                <Link
                  href={f.cta.href}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#1B2E4B] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#0F1F35] transition-colors"
                >
                  {f.cta.label}
                  <span className="text-[#2AADA0]">→</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
