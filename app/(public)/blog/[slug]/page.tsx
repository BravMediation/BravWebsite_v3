import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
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
  return date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
}

function authorName(author: { firstName: string | null; lastName: string | null; username: string }) {
  return author.firstName && author.lastName
    ? `${author.firstName} ${author.lastName}`
    : author.username;
}

// ─── Metadata ────────────────────────────────────────────────────────────────

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = await prisma.article.findUnique({
    where: { slug },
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
  const article = await prisma.article.findUnique({
    where: { slug },
    include: { author: { select: { firstName: true, lastName: true, username: true } } },
  });

  if (!article || article.status !== "PUBLISHED") notFound();

  const date = article.publishedAt ? formatDate(article.publishedAt) : formatDate(article.createdAt);
  const author = authorName(article.author);


  return (
    <>
      {/* Hero */}
      <section className="bg-[#1B2E4B] py-20 px-6 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#2AADA0 1px, transparent 1px), linear-gradient(90deg, #2AADA0 1px, transparent 1px)",
            backgroundSize: "48px 48px",
          }}
        />
        <div className="relative max-w-3xl mx-auto">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-[#2AADA0] text-xs font-bold uppercase tracking-widest mb-6 hover:text-white transition-colors"
          >
            ← Back to Articles
          </Link>
          <div className="flex items-center gap-3 mb-4 flex-wrap">
            <span className="inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#2AADA0] border border-[#2AADA0]/40 bg-[#2AADA0]/8">
              {categoryLabels[article.category] ?? article.category}
            </span>
            <span className="text-white/40 text-xs">{date}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4">
            {article.title}
          </h1>
          {article.excerpt && (
            <p className="text-white/55 text-lg leading-relaxed">{article.excerpt}</p>
          )}
          <div className="flex items-center gap-3 mt-6 pt-6 border-t border-white/10">
            <div className="w-9 h-9 rounded-full bg-[#2AADA0]/20 flex items-center justify-center text-[#2AADA0] font-bold text-sm">
              {author.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-white text-sm font-semibold">{author}</p>
              <p className="text-white/40 text-xs">Author</p>
            </div>
          </div>
        </div>
      </section>

      {/* Article Body */}
      <section className="bg-[#F6F2ED] py-16 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white border border-[#EDE8E1] p-8 md:p-12">
            <ReactMarkdown
                components={{
                  h1: ({ children }) => <h1 className="text-[#0F1F35] font-extrabold text-2xl uppercase tracking-wide mt-8 mb-3 first:mt-0">{children}</h1>,
                  h2: ({ children }) => <h2 className="text-[#0F1F35] font-extrabold text-xl uppercase tracking-wide mt-8 mb-3 first:mt-0">{children}</h2>,
                  h3: ({ children }) => <h3 className="text-[#0F1F35] font-bold text-lg mt-6 mb-2">{children}</h3>,
                  p: ({ children }) => <p className="text-[#0F1F35] text-base leading-relaxed mb-5">{children}</p>,
                  strong: ({ children }) => <strong className="font-bold text-[#1B2E4B]">{children}</strong>,
                  ul: ({ children }) => <ul className="mb-5 flex flex-col gap-2 pl-2">{children}</ul>,
                  ol: ({ children }) => <ol className="mb-5 flex flex-col gap-2 pl-2 list-decimal list-inside">{children}</ol>,
                  li: ({ children }) => (
                    <li className="flex items-start gap-3 text-[#0F1F35] text-base leading-relaxed">
                      <span className="text-[#2AADA0] mt-1 flex-shrink-0">
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                      </span>
                      <span>{children}</span>
                    </li>
                  ),
                  blockquote: ({ children }) => <blockquote className="border-l-4 border-[#2AADA0] pl-5 my-5 text-[#64748B] italic">{children}</blockquote>,
                  a: ({ href, children }) => <a href={href} className="text-[#2AADA0] hover:underline">{children}</a>,
                  hr: () => <hr className="my-8 border-[#EDE8E1]" />,
                }}
              >
                {article.content}
              </ReactMarkdown>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-[#0F1F35] py-16 px-6">
        <div className="max-w-3xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-[#2AADA0] text-xs font-bold tracking-widest uppercase mb-2">Take Action</p>
            <h2 className="text-2xl font-extrabold text-white uppercase tracking-wide leading-tight">
              Ready to Resolve a Conflict?
            </h2>
            <p className="text-white/45 text-base mt-2 max-w-md">
              Schedule a session with a Brāv One or become one yourself.
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <Link
              href="/session"
              className="px-6 py-3 bg-[#2AADA0] text-white text-xs font-bold uppercase tracking-widest hover:bg-[#1D9E75] transition-colors"
            >
              Book a Session
            </Link>
            <Link
              href="/brav-ones"
              className="px-6 py-3 border border-white/25 text-white/70 text-xs font-bold uppercase tracking-widest hover:border-white hover:text-white transition-colors"
            >
              Become a Brāv One
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
