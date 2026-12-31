import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import CallToAction from "@/components/sections/CallToAction";
import PeaceQuote from "@/components/sections/PeaceQuote";

export const metadata: Metadata = {
  title: "About | Brāv",
};

// ─── Page ────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative bg-brav-navy overflow-hidden px-6 py-28">
        <div
          className="absolute inset-0 opacity-[0.035] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(var(--brav-sand) 1px, transparent 1px), linear-gradient(90deg, var(--brav-sand) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />
        <div
          className="absolute right-0 top-0 w-[500px] h-full pointer-events-none"
          style={{
            background: "radial-gradient(ellipse 60% 80% at 100% 50%, color-mix(in srgb, var(--brav-teal) 10%, transparent), transparent)",
          }}
        />
        <div className="relative z-10 max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-8 bg-brav-teal" />
            <span className="type-eyebrow">Our Mission</span>
          </div>
          <h1 className="font-[800] text-white leading-[1.04] tracking-tight mb-6"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
            We Create a<br />
            <span style={{
              background: "linear-gradient(135deg, var(--brav-teal) 0%, var(--brav-teal-dark) 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}>Technology Paradox.</span>
          </h1>
          <p className="font-[300] text-brav-on-dark text-xl leading-relaxed max-w-2xl">
            Often heralded for its speed, we use tech to help our users{" "}
            <span className="text-white font-[800]">slow down, listen, think</span>
            {" "}— and ultimately reach successful conflict management.
          </p>
        </div>
      </section>

      {/* ── Mission Body ──────────────────────────────────────────────── */}
      <section className="bg-brav-sand py-20 px-6">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-[300] text-brav-text text-lg leading-[1.9]">
              <span className="font-[800] text-brav-teal-ink">Brāv</span> trains anyone in conflict management strategy. These Brāv Ones in turn help manage the conflicts of others through our face-to-face online chat platform, instant messaging and more.
            </p>
            <p className="font-[300] text-brav-muted text-lg leading-[1.9] mt-5">
              Conflict managers — unknown to all parties, called Brāv Ones — are ordinary people trained through our virtual games to manage issues amongst others. Together with a Brāv One, parties discuss disputed issues, consider alternatives, and reach a consensual agreement.
            </p>
          </div>
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 rounded-full"
                style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--brav-teal) 15%, transparent), transparent 70%)" }}
              />
              <Image
                src="/img/laptop_text_icon.png"
                alt="Brāv platform"
                width={300}
                height={300}
                className="object-contain relative z-10 opacity-80"
              />
            </div>
          </div>
        </div>
      </section>

      <PeaceQuote />

      <CallToAction
        eyebrow="Team"
        title="Meet the people behind Brāv"
        lead="Our leadership, consultants, ambassadors, interns and contributors."
      >
        <Link href="/team" className="btn btn-primary">Meet Our Team</Link>
      </CallToAction>
    </>
  );
}
