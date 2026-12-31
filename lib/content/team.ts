export type Person = { name: string; title: string; img: string };
export type Leader = { name: string; title: string; bio: string; linkedin?: string };

export const leadership: Leader[] = [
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
    linkedin: "https://www.linkedin.com/", // placeholder until the profile link is added
  },
];

export const seniorTeam: Omit<Person, "img">[] = [
  { name: "S. Johnson, MSW", title: "CFO" },
  { name: "Laurel Dowswell", title: "PR Specialist" },
  { name: "Pattie Porter, LCSW", title: "Dispute Management Expert" },
  { name: "Brian Castro, JD", title: "Legal" },
];

export const consultants: Person[] = [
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

/** Interns and contributors, past and present. */
export const contributors: Person[] = [
  { name: "Absar", title: "Finance Marketer", img: "/img/interns/absar.jpg" },
  { name: "Alex", title: "Chat Developer", img: "/img/interns/alex.jpg" },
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
  { name: "Madhu", title: "Chat Developer", img: "/img/interns/madhu.jpg" },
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
