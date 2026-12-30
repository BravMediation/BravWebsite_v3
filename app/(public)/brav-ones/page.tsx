import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Become a Brāv One | Brāv",
};

const problems = [
  { icon: "/img/tie_icon.png", label: "Workplace Bullying", w: 55 },
  { icon: "/img/house_icon.png", label: "Violence at Home", w: 100 },
  { icon: "/img/apple_icon.png", label: "Bullying in Schools", w: 80 },
  { icon: "/img/sign_icon.png", label: "Violence on the Streets", w: 100 },
];

const benefits = [
  {
    number: "01",
    title: "Neutral Third Party",
    body: "Serve as an unbiased compromisor — unknown to any and all parties — to provide fair guidance during sessions.",
  },
  {
    number: "02",
    title: "Save Money",
    body: "Problem solving through Brāv Ones can save parties significant money on potential legal costs.",
  },
  {
    number: "03",
    title: "Build Skills",
    body: "Acquire and hone conflict management skills that apply to every corner of daily life — school, work, and beyond.",
  },
  {
    number: "04",
    title: "Earn Certification",
    body: "Complete training and be sworn in. Your certification opens doors to a growing database of real conflict management opportunities.",
  },
];

const steps = [
  {
    step: "Step 1",
    title: "Play the Training Game",
    body: "Navigate real conflict scenarios in our virtual reality training game. Match emotions to definitions, develop conflict intuition, and build your skill set.",
  },
  {
    step: "Step 2",
    title: "Earn Your Score",
    body: "Top scores earn certification. The game adapts to your level and tracks your progress as you move through increasingly complex scenarios.",
  },
  {
    step: "Step 3",
    title: "Get Matched",
    body: "Once certified, you enter our smart matching database. Our system pairs you with conflicts that match your expertise, age range, and availability.",
  },
];

export default function BravOnePage() {
  return (
    <>
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section className="relative bg-brav-navy py-24 px-6 overflow-hidden">
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-brav-teal/8 blur-[120px] pointer-events-none" />
        <div className="relative z-10 max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="flex flex-col gap-6">
            <span className="inline-block text-brav-teal text-xs font-bold tracking-widest uppercase">
              Training &amp; Certification
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold text-white uppercase tracking-wide leading-tight">
              Become a<br />
              <span className="text-brav-teal">Brāv One</span>
            </h1>
            <p className="text-brav-on-dark text-lg leading-relaxed max-w-md">
              Manage sessions by providing helpful, unbiased guidance to all parties during online conflict management sessions.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <Link
                href="/signup"
                className="px-7 py-3 bg-brav-teal text-brav-on-teal font-bold text-brav-md uppercase tracking-wider hover:bg-brav-teal-dark transition-colors"
              >
                Sign Up
              </Link>
              <Link
                href="/about"
                className="px-7 py-3 border border-white/25 text-brav-on-dark-strong font-bold text-brav-md uppercase tracking-wider hover:border-white hover:text-white transition-colors"
              >
                Learn More
              </Link>
            </div>
          </div>
          <div className="flex justify-center">
            <Image
              src="/img/lion_icon_grey.png"
              alt="Brāv One"
              width={380}
              height={374}
              className="object-contain brightness-0 invert drop-shadow-2xl"
              style={{ height: "auto" }}
              priority
            />
          </div>
        </div>
      </section>

      {/* ── Why ──────────────────────────────────────────────────── */}
      <section className="bg-brav-sand-light py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12 text-center">
            <span className="text-brav-teal-ink text-xs font-bold tracking-widest uppercase">Why it matters</span>
            <h2 className="text-3xl font-extrabold text-brav-text mt-2">
              Our world is plagued with unnecessary conflict
            </h2>
            <p className="text-brav-muted mt-3 max-w-xl mx-auto">
              Everywhere you look — schools, workplaces, homes, streets — conflict causes real harm. Brāv Ones are the answer.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {problems.map((p) => (
              <div key={p.label} className="flex flex-col items-center gap-4 p-6 bg-white border border-brav-sand-mid">
                <div className="h-20 flex items-center justify-center">
                  <Image src={p.icon} alt={p.label} width={64} height={64} className="object-contain brightness-0 opacity-40" style={{ width: "auto", height: "auto", maxWidth: "3.5rem", maxHeight: "3.5rem" }} />
                </div>
                <p className="text-xs font-bold text-brav-text uppercase tracking-widest text-center">{p.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── How ──────────────────────────────────────────────────── */}
      <section className="bg-brav-navy-deep py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12 text-center">
            <span className="text-brav-teal text-xs font-bold tracking-widest uppercase">How you help</span>
            <h2 className="text-3xl font-extrabold text-white mt-2">
              The benefits of becoming a Brāv One
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((b) => (
              <div key={b.number} className="flex gap-5 p-6 border border-white/8 bg-white/4">
                <span className="text-brav-teal text-2xl font-extrabold leading-none flex-shrink-0">{b.number}</span>
                <div>
                  <h3 className="text-white font-bold text-base uppercase tracking-wide mb-2">{b.title}</h3>
                  <p className="text-brav-on-dark text-base leading-relaxed">{b.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Steps ────────────────────────────────────────────────── */}
      <section className="bg-brav-sand py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12 text-center">
            <span className="text-brav-teal-ink text-xs font-bold tracking-widest uppercase">How it works</span>
            <h2 className="text-3xl font-extrabold text-brav-text mt-2">
              Three steps to certification
            </h2>
          </div>
          <div className="flex flex-col gap-0">
            {steps.map((s, i) => (
              <div key={s.step} className={`flex flex-col md:flex-row gap-0 border border-brav-sand-mid ${i > 0 ? "border-t-0" : ""}`}>
                <div className="bg-brav-teal md:w-2 w-full h-2 md:h-auto flex-shrink-0" />
                <div className="flex-1 p-8 bg-white">
                  <span className="text-brav-teal-ink text-xs font-bold tracking-widest uppercase">{s.step}</span>
                  <h3 className="text-lg font-extrabold text-brav-text uppercase tracking-wide mt-1 mb-2">{s.title}</h3>
                  <p className="text-brav-muted text-base leading-relaxed">{s.body}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────── */}
      <section className="bg-brav-navy py-20 px-6">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-6">
          <span className="text-brav-teal text-xs font-bold tracking-widest uppercase">Ready?</span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white uppercase tracking-wide">
            Start your training now
          </h2>
          <p className="text-brav-on-dark text-base max-w-md leading-relaxed">
            Play the emotion-matching training game. Complete it to begin your path toward Brāv One certification.
          </p>
          <Link
            href="/brav-ones/game"
            className="px-10 py-4 bg-brav-teal text-brav-on-teal font-bold text-brav-md uppercase tracking-widest hover:bg-brav-teal-dark transition-colors"
          >
            Begin Training Game
          </Link>
        </div>
      </section>
    </>
  );
}
