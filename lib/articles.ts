import type { Prisma } from "@prisma/client";

/** Articles visitors may see: published, and not dated in the future. */
export function liveArticles(): Prisma.ArticleWhereInput {
  return {
    status: "PUBLISHED",
    OR: [{ publishedAt: null }, { publishedAt: { lte: new Date() } }],
  };
}
