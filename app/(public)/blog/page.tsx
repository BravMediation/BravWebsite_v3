import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { liveArticles } from "@/lib/articles";
import { prisma } from "@/lib/prisma";
import BlogFilter from "./BlogFilter";
export const metadata: Metadata = {
  title: "Articles | Brāv",
  description: "Insights, perspectives, and stories on conflict management and community building from the Brāv team.",
};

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

// ─── Components ──────────────────────────────────────────────────────────────

function CategoryBadge({ label }: { label: string }) {
  return (
    <span className="self-start inline-block px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-brav-teal-ink border border-brav-teal/40 bg-brav-teal/8">
      {label}
    </span>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────


export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const FEATURED_AUTHOR_USERNAME = "brav-editorial";

  const { category } = await searchParams;

  const [featured, articles] = await Promise.all([
    // The article marked as featured, or else the newest from the designated author
    // (only when no category filter)
    !category
      ? prisma.article.findFirst({
          where: {
            AND: [
              liveArticles(),
              { OR: [{ isFeatured: true }, { author: { username: FEATURED_AUTHOR_USERNAME } }] },
            ],
          },
          orderBy: [{ isFeatured: "desc" }, { publishedAt: { sort: "desc", nulls: "last" } }],
          include: {
            author: { select: { firstName: true, lastName: true } },
            image: { select: { id: true, alt: true } },
          },
        })
      : Promise.resolve(null),
    prisma.article.findMany({
      where: {
        ...liveArticles(),
        ...(category ? { category: category as any } : {}),
      },
      orderBy: { publishedAt: { sort: "desc", nulls: "last" } },
      include: {
        author: { select: { firstName: true, lastName: true } },
        image: { select: { id: true, alt: true } },
      },
    }),
  ]);

  const featuredImage = featured?.image;
  const rest = featured ? articles.filter((a: (typeof articles)[number]) => a.id !== featured.id) : articles;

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
        <div className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-brav-teal/8 blur-[80px] pointer-events-none" />
        <div className="relative max-w-5xl mx-auto">
          <span className="type-eyebrow inline-block mb-4">
            Brāv Articles
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white uppercase tracking-wide mb-4 leading-tight">
            Insights on Conflict Management
          </h1>
          <p className="text-brav-on-dark text-lg max-w-xl leading-relaxed">
            Perspectives, stories, and research from the Brāv community — on managing conflict, building peace, and empowering people.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <Suspense fallback={null}>
        <BlogFilter />
      </Suspense>

      {/* Featured Article */}
      {featured && (
        <section className="bg-brav-sand-light py-16 px-6 border-b border-brav-sand-mid">
          <div className="max-w-5xl mx-auto">
            <span className="type-eyebrow">Featured</span>
            <article className="mt-4 flex flex-col md:flex-row gap-0 border border-brav-sand-mid bg-white hover:border-brav-teal/40 transition-colors group">
              <div className="bg-brav-teal md:w-2 w-full h-2 md:h-auto flex-shrink-0" />
              <div className="relative md:w-96 flex-shrink-0 bg-brav-navy flex items-center justify-center min-h-56">
                {featuredImage ? (
                  <Image src={`/api/article-images/${featuredImage.id}`} alt={featuredImage.alt} fill sizes="(min-width: 768px) 24rem, 100vw" className="object-cover" priority />
                ) : (
                  <div className="flex flex-col items-center gap-3 opacity-30">
                    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                      <rect x="3" y="3" width="18" height="18" rx="2" />
                      <circle cx="8.5" cy="8.5" r="1.5" />
                      <path d="M21 15l-5-5L5 21" />
                    </svg>
                    <span className="text-white text-xs tracking-widest uppercase">Article Image</span>
                  </div>
                )}
              </div>
              <div className="flex-1 p-8 md:p-10 flex flex-col gap-4 justify-center">
                <div className="flex items-center gap-3 flex-wrap">
                  <CategoryBadge label={categoryLabels[featured.category]} />
                  <span className="text-brav-muted text-xs">
                    {featured.publishedAt ? formatDate(featured.publishedAt) : formatDate(featured.createdAt)}
                  </span>
                  <span className="text-brav-muted text-xs">
                    {[featured.author.firstName, featured.author.lastName].filter(Boolean).join(" ") || "Brāv Editorial"}
                  </span>
                </div>
                <h2 className="text-xl md:text-2xl font-extrabold text-brav-text leading-snug group-hover:text-brav-teal-ink transition-colors">
                  {featured.title}
                </h2>
                {featured.excerpt && (
                  <p className="text-brav-muted text-base leading-relaxed">{featured.excerpt}</p>
                )}
                <Link
                  href={`/blog/${featured.slug}`}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-brav-teal-ink hover:text-brav-text transition-colors"
                >
                  Read Full Article <span>→</span>
                </Link>
              </div>
            </article>
          </div>
        </section>
      )}

      {/* Articles Grid */}
      <section className="bg-brav-sand py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-baseline justify-between mb-8">
            <h2 className="text-xs font-bold uppercase tracking-widest text-brav-muted">
              All Articles <span className="text-brav-teal-ink ml-1">{articles.length}</span>
            </h2>
          </div>

          {articles.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-brav-muted text-lg font-semibold">No articles published yet.</p>
              <p className="text-brav-muted text-sm mt-2">Check back soon.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {rest.map((article: (typeof articles)[number]) => (
                <Link key={article.id} href={`/blog/${article.slug}`} className="group">
                  <article className="flex flex-col bg-white border border-brav-sand-mid group-hover:border-brav-teal/40 group-hover:shadow-sm transition-all h-full">
                    <div className="h-1 bg-brav-teal w-0 group-hover:w-full transition-all duration-300" />
                    {article.image && (
                      <Image
                        src={`/api/article-images/${article.image.id}`}
                        alt={article.image.alt}
                        width={1600}
                        height={900}
                        sizes="(min-width: 1024px) 21rem, (min-width: 640px) 50vw, 100vw"
                        className="w-full aspect-video object-cover"
                      />
                    )}
                    <div className="p-6 flex flex-col gap-3 flex-1">
                      <CategoryBadge label={categoryLabels[article.category]} />
                      <h3 className="text-brav-text font-bold text-base leading-snug group-hover:text-brav-teal-ink transition-colors">
                        {article.title}
                      </h3>
                      {article.excerpt && (
                        <p className="text-brav-muted text-base leading-relaxed flex-1">{article.excerpt}</p>
                      )}
                      <div className="flex items-center justify-between pt-3 border-t border-brav-sand-mid mt-auto">
                        <span className="text-brav-muted text-xs">
                          {article.publishedAt ? formatDate(article.publishedAt) : formatDate(article.createdAt)}
                        </span>
                        <span className="text-brav-muted text-xs">
                          {[article.author.firstName, article.author.lastName].filter(Boolean).join(" ") || "Brāv Editorial"}
                        </span>
                      </div>
                    </div>
                  </article>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brav-navy-deep py-16 px-6">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="type-eyebrow mb-2">Join the Conversation</p>
            <h2 className="text-2xl font-extrabold text-white uppercase tracking-wide leading-tight">
              Have a Story to Share?
            </h2>
            <p className="text-brav-on-dark text-base mt-2 max-w-md">
              Brāv is built by its community. If you have a conflict management story, insight, or perspective — we want to hear it.
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <Link
              href="/contact"
              className="btn btn-primary"
            >
              Contact Us
            </Link>
            <Link
              href="/discussion"
              className="btn btn-outline"
            >
              Enter Discussion
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
