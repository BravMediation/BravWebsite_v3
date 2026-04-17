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
  { name: "Dr. Christopher Smithmyer, LLM", title: "Vice President of International Affairs", img: "/img/team/Chris.jpg" },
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

// ─── Components ──────────────────────────────────────────────────────────────

// Consultant card
function PersonCard({ name, title, img }: { name: string; title: string; img: string }) {
  return (
    <div className="flex flex-col items-center text-center gap-3">
      <div className="w-24 h-24 rounded-full overflow-hidden ring-2 ring-[#2AADA0]/30 flex-shrink-0">
        <Image src={img} alt={name} width={96} height={96} className="w-full h-full object-cover grayscale" />
      </div>
      <div>
        <p className="font-semibold text-base text-white leading-tight">{name}</p>
        <p className="text-sm text-white/45 mt-0.5">{title}</p>
      </div>
    </div>
  );
}

// Compact pill for large team grid
function TeamPill({ name, title, img }: { name: string; title: string; img: string }) {
  return (
    <div className="flex items-center gap-3 px-3 py-2 bg-white/5 border border-white/8 hover:bg-white/10 transition-colors">
      <div className="w-9 h-9 rounded-full overflow-hidden flex-shrink-0 ring-1 ring-[#2AADA0]/40">
        <Image src={img} alt={name} width={36} height={36} className="w-full h-full object-cover grayscale" />
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-white leading-tight truncate">{name}</p>
        <p className="text-xs text-white/40 truncate">{title}</p>
      </div>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-[#1B2E4B] py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <span className="inline-block text-[#2AADA0] text-xs font-bold tracking-widest uppercase mb-4">Our Mission</span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white uppercase tracking-wide mb-4 leading-tight">
            We Create a Technology Paradox:
          </h1>
          <p className="text-white/55 text-lg md:text-xl max-w-2xl leading-relaxed">
            Often heralded for its speed, we use tech to help our users{" "}
            <strong className="text-white">slow down, listen, think</strong>, and ultimately have
            successful conflict management.
          </p>
        </div>
      </section>

      {/* Intro */}
      <section className="bg-white py-16 px-6 border-b border-[#EDE8E1]">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <p className="text-[#0F1F35] text-base leading-relaxed md:w-2/3">
            <strong className="text-[#2AADA0]">Brāv </strong> trains anyone in conflict management strategy. These Brāv Ones in
            turn help manage the conflicts of others through our face-to-face online chat platform,
            instant messaging and more! Conflict managers, who are unknown to any and all parties,
            called Brāv Ones, are ordinary people like you, trained through our virtual games to
            manage issues amongst others. During a session, parties, together with the aid of a Brāv
            One, discuss specific disputed issues in order to develop options, consider alternatives,
            and reach a consensual agreement which assists all parties&rsquo; needs.
          </p>
          <div className="md:w-1/3 flex justify-center">
            <Image src="/img/laptop_text_icon.png" alt="Brāv platform" width={240} height={240} className="object-contain" />
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="bg-[#F7FAFC] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <span className="text-[#2AADA0] text-xs font-bold tracking-widest uppercase">Leadership</span>
          <h2 className="text-2xl font-extrabold uppercase tracking-widest text-[#0F1F35] mt-1 mb-10">
            Meet Our Team
          </h2>

          <div className="flex flex-col gap-8 mb-10">
            {leadership.map((person) => (
              <div key={person.name} className="flex flex-col md:flex-row gap-4 p-6 bg-white border border-[#EDE8E1]">
                <div className="md:w-1/4">
                  <h3 className="font-bold text-[#0F1F35] leading-tight">{person.name}</h3>
                  <p className="text-xs text-[#2AADA0] font-semibold uppercase tracking-wide mt-0.5">{person.title}</p>
                  {person.linkedin && (
                    <a href={person.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 mt-2 text-xs text-[#64748B] hover:text-[#2AADA0] transition-colors">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                      LinkedIn
                    </a>
                  )}
                </div>
                <p className="md:w-3/4 text-[#64748B] text-base leading-relaxed">{person.bio}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {seniorTeam.map((person) => (
              <div key={person.name} className="text-center p-4 bg-white border border-[#EDE8E1]">
                <h3 className="font-semibold text-[#0F1F35] text-base leading-tight">{person.name}</h3>
                <p className="text-sm text-[#64748B] mt-0.5">{person.title}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Consultants & Ambassadors */}
      <section className="bg-[#1B2E4B] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <span className="text-[#2AADA0] text-xs font-bold tracking-widest uppercase">Extended Team</span>
          <h2 className="text-2xl font-extrabold uppercase tracking-widest text-white mt-1 mb-10">
            Consultants &amp; Ambassadors
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8">
            {consultants.map((person) => (
              <PersonCard key={person.name} {...person} />
            ))}
          </div>
        </div>
      </section>

      {/* Team / Interns */}
      <section className="bg-[#0F1F35] py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <span className="text-[#2AADA0] text-xs font-bold tracking-widest uppercase">Our People</span>
          <h2 className="text-2xl font-extrabold uppercase tracking-widest text-white mt-1 mb-10">
            Our Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {interns.map((person) => (
              <TeamPill key={person.name + person.title} {...person} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
