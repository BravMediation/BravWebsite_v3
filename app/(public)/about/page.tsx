import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "About | Brāv",
};

// ─── Data ────────────────────────────────────────────────────────────────────

const leadership = [
  {
    name: "Remi Alli, JD",
    title: "Premier",
    bio: "Remi is certified in Dispute Resolution through the Supreme Court of Ohio. Along with her J.D., she holds a Master's in Health Law. She is a double award winning techie, and three time award winning writer, with her most recent — a national legal writing award.",
    linkedin: "https://www.linkedin.com/in/bocm/",
  },
  {
    name: "Alex Cougar, PhD",
    title: "CTO",
    bio: "Alex received a commendation from the President of the United States for his work in alternative medicine. Similarly, Alex is proud of his work at Brāv, since it provides an alternative management to mental health issues. Alex holds a PhD from Columbia University.",
    linkedin: "https://www.linkedin.com/in/",
  },
];

const seniorTeam = [
  { name: "S. Johnson, MSW", title: "CFO" },
  { name: "Laurel Dowswell", title: "PR Specialist" },
  { name: "Pattie Porter, LCSW", title: "Dispute Management Expert" },
  { name: "Brian Castro, JD", title: "Legal" },
];

const consultants = [
  { name: "Dr. Christopher Smithmyer, LLM", title: "VP, International Affairs", img: "/img/team/Chris.jpg" },
  { name: "Richard Prince", title: "Brāv Ambassador", img: "/img/team/richardprince.jpg" },
  { name: "Dr. Justin Wood", title: "Arbitration Head", img: "/img/team/wood.jpg" },
  { name: "Lorraine Segal", title: "Brāv Instructor", img: "/img/team/lorraine.jpg" },
  { name: "Dr. Debora Civello", title: "Ambassador, Europe", img: "/img/team/debora.jpg" },
  { name: "Melissa Bird", title: "Brāv Lift Lead", img: "/img/team/melissa.jpg" },
  { name: "Stanley Zamor", title: "Ambassador, Southern Region", img: "/img/team/stanley.jpg" },
  { name: "Adv. Jharna Jagtiani", title: "Ambassador, Eastern Region", img: "/img/team/jharna.jpg" },
  { name: "Arlene Kiefer", title: "Ambassador, South America", img: "/img/team/arlene1.jpg" },
  { name: "Gregory Rance", title: "Ambassador", img: "/img/team/Rance.jpg" },
  { name: "Anthony Matthews", title: "Ambassador", img: "/img/team/Mathews.jpg" },
  { name: "Gabrielle", title: "Ambassador", img: "/img/team/gabrielle.jpg" },
];

const interns = [
  { name: "Absar", title: "Finance Marketer", img: "/img/interns/absar.jpg" },
  { name: "Alex", title: "Chat Developer", img: "/img/interns/Alex.jpg" },
  { name: "Tim", title: "Product Manager", img: "/img/interns/tim.jpg" },
  { name: "Amy", title: "Finance Marketer", img: "/img/interns/Amy.png" },
  { name: "Dheeraj", title: "Product Manager", img: "/img/interns/Dheeraj.jpg" },
  { name: "Evie", title: "Corp Designer", img: "/img/interns/Evie.jpg" },
  { name: "Loryn", title: "Product Manager", img: "/img/interns/Loryn.jpg" },
  { name: "Mikael", title: "Game Developer", img: "/img/interns/Mikael.jpg" },
  { name: "Nishant", title: "Game Developer", img: "/img/interns/Nishant.jpg" },
  { name: "Samuel", title: "Finance", img: "/img/interns/Samuel.jpg" },
  { name: "Shiheng", title: "Web Developer", img: "/img/interns/Shiheng.jpg" },
  { name: "Stephanie", title: "Designer", img: "/img/interns/stephanie.jpg" },
  { name: "Sumit", title: "Platform Developer", img: "/img/interns/Sumit.jpg" },
  { name: "Rachel", title: "Data Developer", img: "/img/interns/Rachel.jpg" },
  { name: "Sattar", title: "Chat Developer", img: "/img/interns/sattar.jpg" },
  { name: "Madhu", title: "Mask and Chat Developer", img: "/img/interns/madhu.jpg" },
  { name: "Aanchal", title: "Marketer", img: "/img/interns/aanchal.jpg" },
  { name: "Omkar", title: "Full Stack Developer", img: "/img/interns/omkardusane.jpg" },
  { name: "Tejal", title: "Full Stack Developer", img: "/img/interns/tejal.png" },
  { name: "Jimmy", title: "Database Developer", img: "/img/interns/jimmy.jpg" },
  { name: "Hardika", title: "Software Developer", img: "/img/interns/Hardika.jpg" },
  { name: "Manjith", title: "Frontend Developer", img: "/img/interns/manjith.jpg" },
  { name: "Conor", title: "Game Developer", img: "/img/interns/pattie.jpg" },
  { name: "Khahn", title: "Data Scientist", img: "/img/interns/khahn.jpg" },
  { name: "Kamal", title: "Public Relations", img: "/img/interns/kamal.jpg" },
  { name: "Yifei", title: "Backend Developer", img: "/img/interns/Yifei.jpg" },
  { name: "Mukesh", title: "Designer", img: "/img/interns/mukesh.jpg" },
  { name: "Bruce", title: "Software Developer", img: "/img/interns/Bruce.jpeg" },
  { name: "Janet", title: "Full-Stack Developer", img: "/img/interns/Janet.jpg" },
  { name: "Yingdi", title: "Engineer", img: "/img/interns/Yingdi.jpg" },
  { name: "Ruoxuan", title: "Software Developer", img: "/img/interns/Ruoxuan.jpg" },
  { name: "Jai", title: "Software Developer", img: "/img/interns/jai.jpg" },
  { name: "Chun", title: "Software Developer", img: "/img/interns/Chun.jpg" },
  { name: "Ayush", title: "Software Developer", img: "/img/interns/ayush.jpg" },
  { name: "Zheng", title: "Software Developer", img: "/img/interns/zheng.jpeg" },
  { name: "Shuo", title: "UX Designer", img: "/img/interns/shuo.png" },
  { name: "Lauren", title: "Graphics Designer", img: "/img/interns/lauren.jpg" },
  { name: "Jourdann", title: "Designer", img: "/img/interns/Jourdann.jpg" },
  { name: "Linus", title: "Game Developer", img: "/img/interns/linus.jpg" },
  { name: "Do Heyong", title: "Software Developer", img: "/img/interns/heyong.jpg" },
];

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
            <span className="text-brav-teal text-[11px] font-[800] tracking-[0.2em] uppercase">Our Mission</span>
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
            {" "}— and ultimately reach successful conflict resolution.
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

      {/* ── Leadership ────────────────────────────────────────────────── */}
      <section className="bg-white py-20 px-6 border-y border-brav-sand-mid">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px w-8 bg-brav-teal" />
            <span className="text-brav-teal-ink text-[11px] font-[800] tracking-[0.2em] uppercase">Leadership</span>
          </div>
          <h2 className="font-[800] text-brav-text mb-12" style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)" }}>
            Meet Our Team
          </h2>

          {/* Founders */}
          <div className="flex flex-col gap-px bg-brav-sand-mid mb-10">
            {leadership.map((person) => (
              <div key={person.name} className="bg-white p-8 md:p-10 grid grid-cols-1 md:grid-cols-[220px_1fr] gap-8">
                <div>
                  <h3 className="font-[800] text-brav-text text-lg leading-tight">{person.name}</h3>
                  <p className="text-brav-teal-ink text-[11px] font-[800] uppercase tracking-[0.15em] mt-1">{person.title}</p>
                  {person.linkedin && (
                    <a
                      href={person.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 mt-4 text-[11px] font-[800] uppercase tracking-widest text-brav-muted hover:text-brav-teal-ink transition-colors"
                    >
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                      </svg>
                      LinkedIn
                    </a>
                  )}
                </div>
                <p className="font-[300] text-brav-muted text-base leading-relaxed">{person.bio}</p>
              </div>
            ))}
          </div>

          {/* Senior team */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-brav-sand-mid">
            {seniorTeam.map((person) => (
              <div key={person.name} className="bg-white px-6 py-5">
                <p className="font-[800] text-brav-text text-sm leading-tight">{person.name}</p>
                <p className="text-brav-teal-ink text-[11px] font-[800] uppercase tracking-widest mt-1">{person.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Consultants & Ambassadors ─────────────────────────────────── */}
      <section className="bg-brav-navy py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px w-8 bg-brav-teal" />
            <span className="text-brav-teal text-[11px] font-[800] tracking-[0.2em] uppercase">Extended Team</span>
          </div>
          <h2 className="font-[800] text-white mb-12" style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)" }}>
            Consultants &amp; Ambassadors
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
            {consultants.map((person) => (
              <div key={person.name} className="flex flex-col items-center text-center gap-3 group">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-white/10 group-hover:border-brav-teal transition-colors flex-shrink-0">
                  <Image
                    src={person.img}
                    alt={person.name}
                    width={80}
                    height={80}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                  />
                </div>
                <div>
                  <p className="font-[800] text-sm text-white leading-tight">{person.name}</p>
                  <p className="text-[11px] text-brav-teal font-[800] uppercase tracking-widest mt-1">{person.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Interns / Our People ──────────────────────────────────────── */}
      <section className="bg-brav-navy-deep py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-px w-8 bg-brav-teal" />
            <span className="text-brav-teal text-[11px] font-[800] tracking-[0.2em] uppercase">Our People</span>
          </div>
          <h2 className="font-[800] text-white mb-12" style={{ fontSize: "clamp(1.8rem, 3vw, 2.5rem)" }}>
            Our Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-px bg-white/5">
            {interns.map((person) => (
              <div
                key={person.name + person.title}
                className="flex items-center gap-3 px-4 py-3 bg-brav-navy-deep hover:bg-white/5 transition-colors group"
              >
                <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0 border border-white/10 group-hover:border-brav-teal transition-colors">
                  <Image
                    src={person.img}
                    alt={person.name}
                    width={36}
                    height={36}
                    className="w-full h-full object-cover grayscale"
                  />
                </div>
                <div className="min-w-0">
                  <p className="font-[800] text-sm text-white leading-tight truncate">{person.name}</p>
                  <p className="text-[11px] text-brav-on-dark truncate">{person.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
