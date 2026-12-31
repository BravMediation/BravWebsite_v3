import type { Metadata } from "next";
import { SCHEDULE_URL } from "@/lib/content/links";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { liveArticles } from "@/lib/articles";
import { prisma } from "@/lib/prisma";
import ReactMarkdown from "react-markdown";

// ─── Helpers ─────────────────────────────────────────────────────────────────

const categoryLabels: Record<string, string> = {
  CONFLICT_MANAGEMENT: "Conflict Management",
  COMMUNITY: "Community",
  TRAINING: "Training",
  RESEARCH: "Research",
  STORIES: "Stories",
};

function formatDate(date: Date) {
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

function authorName(author: { firstName: string | null; lastName: string | null }) {
  return [author.firstName, author.lastName].filter(Boolean).join(" ") || "Brāv Editorial";
}

// ─── Metadata ────────────────────────────────────────────────────────────────

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await prisma.article.findFirst({
    where: { slug, ...liveArticles() },
    select: { title: true, excerpt: true },
  });
  if (!article) return { title: "Article Not Found | Brāv" };
  return {
    title: `${article.title} | Brāv`,
    description: article.excerpt ?? undefined,
  };
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await prisma.article.findFirst({
    where: { slug, ...liveArticles() },
    include: {
      author: { select: { firstName: true, lastName: true } },
      image: { select: { id: true, alt: true } },
    },
  });

  if (!article) notFound();

  const date = article.publishedAt ? formatDate(article.publishedAt) : formatDate(article.createdAt);
  const author = authorName(article.author);
  const { image } = article;

  return (
    <>
      {/* Hero */}
      <section className="bg-brav-navy py-20 px-6 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(var(--brav-teal) 1px, transparent 1px), linear-gradient(90deg, var(--brav-teal) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative max-w-3xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-brav-teal text-xs font-bold uppercase tracking-widest mb-6 hover:text-white transition-colors"
          >
            ← Back to Articles
          </Link>
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <span className="inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-brav-teal border border-brav-teal/40 bg-brav-teal/8">
              {categoryLabels[article.category] ?? article.category}
            </span>
            <span className="text-brav-on-dark-subtle text-xs">{date}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4">
            {article.title}
          </h1>
          {article.excerpt && (
            <p className="text-brav-on-dark text-lg leading-relaxed">{article.excerpt}</p>
          )}
          <div className="flex items-center gap-3 mt-6 pt-6 border-t border-white/10">
            <div className="w-9 h-9 rounded-full bg-brav-teal/20 flex items-center justify-center text-brav-teal font-bold text-sm">
              {author.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-white text-sm font-semibold">{author}</p>
              <p className="text-brav-on-dark-subtle text-xs">Author</p>
            </div>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="bg-brav-sand py-16 px-6">
        <div className="max-w-3xl mx-auto">
          {image && (
            <Image src={`/api/article-images/${image.id}`} alt={image.alt} width={1600} height={900} sizes="(min-width: 768px) 48rem, 100vw" className="w-full h-auto" priority />
          )}
          <div className="bg-white border border-brav-sand-mid p-8 md:p-12">
            <ReactMarkdown
              components={{
                h1: ({ children }) => <h1 className="text-brav-text font-extrabold text-2xl uppercase tracking-wide mt-8 mb-3 first:mt-0">{children}</h1>,
                h2: ({ children }) => <h2 className="text-brav-text font-extrabold text-xl uppercase tracking-wide mt-8 mb-3 first:mt-0">{children}</h2>,
                h3: ({ children }) => <h3 className="text-brav-text font-bold text-lg mt-6 mb-2">{children}</h3>,
                p: ({ children }) => <p className="text-brav-text text-base leading-relaxed mb-5">{children}</p>,
                strong: ({ children }) => <strong className="font-bold text-brav-navy">{children}</strong>,
                ul: ({ children }) => <ul className="mb-5 flex flex-col gap-2 pl-2">{children}</ul>,
                ol: ({ children }) => <ol className="mb-5 flex flex-col gap-2 pl-2 list-decimal list-inside">{children}</ol>,
                li: ({ children }) => (
                  <li className="flex items-start gap-3 text-brav-text text-base leading-relaxed">
                    <span className="text-brav-teal-ink mt-1 flex-shrink-0">
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </span>
                    <span>{children}</span>
                  </li>
                ),
                blockquote: ({ children }) => <blockquote className="border-l-4 border-brav-teal pl-5 my-5 text-brav-muted italic">{children}</blockquote>,
                a: ({ href, children }) => <a href={href} className="text-brav-teal-ink hover:underline">{children}</a>,
                hr: () => <hr className="my-8 border-brav-sand-mid" />,
              }}
            >
              {article.content}
            </ReactMarkdown>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-brav-navy-deep py-16 px-6">
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="type-eyebrow mb-2">Take Action</p>
            <h2 className="text-2xl font-extrabold text-white uppercase tracking-wide leading-tight">
              Ready to Manage a Conflict?
            </h2>
            <p className="text-brav-on-dark text-base mt-2 max-w-md">
              Schedule a session with a Brāv One or become one yourself.
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <Link
              href={SCHEDULE_URL}
              className="btn btn-primary"
            >
              Book a Session
            </Link>
            <Link
              href="/brav-ones"
              className="btn btn-outline"
            >
              Become a Brāv One
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
