import { PrismaClient } from "@prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { loadEnvConfig } from "@next/env";
import { readFile } from "node:fs/promises";
import path from "node:path";

loadEnvConfig(process.cwd());

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  // ── Seed roles ──────────────────────────────────────────────────────────
  const roles = [
    { name: "ADMIN",       label: "Administrator",  description: "Full platform access and management",                    isSystem: true },
    { name: "BRAV_ONE",    label: "Brāv One",        description: "Certified conflict manager — leads or joins sessions",   isSystem: true },
    { name: "CLIENT_ORG",  label: "Organization",    description: "Company or institution that books mediation sessions",   isSystem: true },
    { name: "INDIVIDUAL",  label: "Individual",      description: "Personal user who books sessions for personal disputes", isSystem: true },
  ];

  for (const role of roles) {
    await prisma.role.upsert({
      where:  { name: role.name },
      update: { label: role.label, description: role.description },
      create: role,
    });
  }

  console.log("✅ Roles seeded");

  // ── Create editorial user ───────────────────────────────────────────────
  const adminRole = await prisma.role.findUniqueOrThrow({ where: { name: "ADMIN" } });

  const editorial = await prisma.user.upsert({
    where:  { email: "editorial@brav.org" },
    update: {},
    create: {
      username:  "brav-editorial",
      email:     "editorial@brav.org",
      firstName: "Brāv",
      lastName:  "Editorial",
      roleId:    adminRole.id,
    },
  });

  console.log(`✅ User: ${editorial.username} (${editorial.id})`);

  // ── Create first article ────────────────────────────────────────────────
  const article = await prisma.article.upsert({
    where: { slug: "online-mediation-the-future-of-conflict-resolution" },
    update: {},
    create: {
      title:   "Online Mediation: The Future of Conflict Management Is Here",
      slug:    "online-mediation-the-future-of-conflict-resolution",
      excerpt: "Conflict is universal — but managing it doesn't have to be costly, slow, or intimidating. Online conflict management through Brāv is changing how people manage disputes, one conversation at a time.",
      content: `Conflict is a part of life. It exists in our homes, our workplaces, our schools, and our communities. For too long, the only paths were either to endure the tension indefinitely or to escalate — through authorities, legal systems, or confrontation. Both options are costly, emotionally draining, and often make things worse.

That's why Brāv was built.

**What Is Online Conflict Management?**

Online conflict management is the process of handling disputes through a neutral third party — a Brāv One — using digital communication tools rather than in-person meetings. It removes barriers like geography, scheduling, and the intimidation of face-to-face confrontation, making it accessible to anyone with an internet connection.

Unlike traditional mediation, which often requires legal involvement or formal proceedings, Brāv is community-driven, voluntary, and designed for everyday people facing everyday conflicts.

**How Brāv Makes It Work**

At the core of the Brāv platform are Brāv Ones — ordinary people trained through our virtual reality conflict management game to serve as neutral, unbiased managers. They are unknown to all parties involved, ensuring complete impartiality.

When you schedule a session on Brāv, our intelligent matching system pairs you with a Brāv One whose experience, background, and availability align with your situation. You and the other party then meet in a secure video chat — with optional digital masks for those who prefer privacy — guided by your Brāv One toward a consensual agreement.

The entire process is:
- **Voluntary** — no authority forces anyone to participate
- **Private** — all sessions are confidential
- **Accessible** — from your home, your office, wherever you are comfortable
- **Community-powered** — real people helping real people

**Why It Matters**

The traditional legal system was not designed for most of the conflicts people face daily. A workplace disagreement, a neighborhood dispute, a family tension — these don't need a courtroom. They need a conversation. A structured, guided, neutral conversation.

Research consistently shows that when people are given the tools and support to communicate directly — with a skilled neutral party present — they reach agreements that last. Not because they were told to, but because they arrived there together.

That is the philosophy behind Brāv. Empowerment through dialogue. Management through understanding.

**The Technology Paradox**

We often think of technology as something that accelerates — that speeds things up, cuts corners, removes the human element. Brāv does the opposite. We use technology to slow people down. To make them listen. To create the conditions for genuine communication.

Our platform is not a chatbot. It is not an algorithm deciding who is right. It is a human-centered system that connects people who are willing to work through their differences with people trained to help them do exactly that.

**Getting Started**

Whether you are facing a conflict right now or want to be prepared for one in the future, Brāv is here.

- **Schedule a session** — bring your conflict to a Brāv One and work toward management
- **Become a Brāv One** — train through our game, earn certification, and help others
- **Join the discussion** — share, vote, and learn from conflicts in the community

Conflict doesn't have to mean damage. With the right support, it can mean growth.

That is what Brāv is for.`,
      category:    "CONFLICT_MANAGEMENT",
      status:      "PUBLISHED",
      isFeatured:  true,
      authorId:    editorial.id,
      publishedAt: new Date("2024-01-15"),
    },
  });

  console.log(`✅ Article: "${article.title}"`);

  // ── Upload its picture (an existing one is left alone) ──────────────────
  await prisma.articleImage.upsert({
    where:  { articleId: article.id },
    update: {},
    create: {
      articleId: article.id,
      data:      await readFile(path.join(process.cwd(), "prisma/seed-images/online-mediation.png")),
      mimeType:  "image/png",
      alt:       "Illustration of two people talking on a video call, guided by a Brāv One",
    },
  });

  console.log("✅ Article image uploaded");

  // ── More articles: text in seed-articles/, picture in seed-images/ ───────
  const articles = [
    {
      slug:        "mediation-counseling-or-brav",
      title:       "Mediation, Counseling or Brāv: Which Do You Need?",
      excerpt:     "All three can help when you're stuck. The right one depends on what you need.",
      category:    "CONFLICT_MANAGEMENT",
      publishedAt: "2026-11-22",
      imageAlt:    "Illustration of a person choosing between mediation, counseling and Brāv",
    },
    {
      slug:        "what-makes-a-good-brav-one",
      title:       "What Makes a Good Brāv One?",
      excerpt:     "You don't need a law degree or all the answers. You need to be fair, listen well and keep a confidence.",
      category:    "TRAINING",
      publishedAt: "2026-12-10",
      imageAlt:    "Illustration of a Brāv One between two people, with icons for fairness, listening and privacy",
    },
  ] as const;

  for (const { imageAlt, publishedAt, ...fields } of articles) {
    const file = (folder: string, extension: string) =>
      path.join(process.cwd(), "prisma", folder, `${fields.slug}.${extension}`);

    await prisma.article.upsert({
      where:  { slug: fields.slug },
      update: {},
      create: {
        ...fields,
        content:     await readFile(file("seed-articles", "md"), "utf8"),
        status:      "PUBLISHED",
        authorId:    editorial.id,
        publishedAt: new Date(publishedAt),
        image: {
          create: { data: await readFile(file("seed-images", "png")), mimeType: "image/png", alt: imageAlt },
        },
      },
    });

    console.log(`✅ Article: "${fields.title}"`);
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
