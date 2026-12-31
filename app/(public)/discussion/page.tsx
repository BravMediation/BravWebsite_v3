import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Discussions | Brāv",
};

export default function DiscussionPage() {
  return (
    <section className="min-h-[calc(100vh-10rem)] flex items-center justify-center px-6 bg-brav-sand">
      <div className="text-center max-w-md">
        <Image src="/img/brav-logo.png" alt="Brāv" width={100} height={40} className="object-contain mx-auto mb-8 brightness-0" />
        <span className="inline-block px-4 py-1.5 bg-brav-sand-light border border-brav-sand-mid text-brav-teal-ink text-[10px] font-[800] uppercase tracking-[0.2em] mb-8">
          Coming Soon
        </span>
        <h1 className="font-[800] text-brav-text leading-tight mb-4"
          style={{ fontSize: "clamp(2.2rem, 5vw, 3.5rem)" }}>
          Community Discussions
        </h1>
        <p className="font-[300] text-brav-muted text-lg leading-relaxed mb-10">
          A space to share real conflict stories, vote on outcomes, and learn from the community. Launching soon.
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-[11px] font-[800] uppercase tracking-widest text-brav-teal-ink hover:gap-3 transition-all"
        >
          Back to Home <span aria-hidden>→</span>
        </Link>
      </div>
    </section>
  );
}
