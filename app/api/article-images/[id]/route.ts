import { liveArticles } from "@/lib/articles";
import { prisma } from "@/lib/prisma";

const allowedTypes = ["image/png", "image/jpeg", "image/webp"];

/** Serves an article picture from the database. Pictures of drafts and future articles stay hidden. */
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const image = await prisma.articleImage.findFirst({
    where: { id, article: liveArticles() },
    select: { data: true, mimeType: true },
  });
  if (!image || !allowedTypes.includes(image.mimeType)) return new Response(null, { status: 404 });

  return new Response(new Uint8Array(image.data), {
    headers: {
      "Content-Type": image.mimeType,
      "Cache-Control": "public, max-age=31536000, immutable",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
