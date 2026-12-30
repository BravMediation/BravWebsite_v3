"use client";

import Link from "next/link";
import { SERVICE_ERROR } from "@/lib/messages";

const content = {
  error: { title: "Sorry, we hit a problem", message: SERVICE_ERROR },
  notFound: {
    title: "Page not found",
    message: "This page doesn't exist or may have moved.",
  },
};

/** The one error screen used across the site. Technical details are never shown to visitors. */
export default function ErrorPage({ kind = "error" }: { kind?: keyof typeof content }) {
  const { title, message } = content[kind];

  return (
    <section className="flex-1 w-full bg-brav-sand py-28 px-6">
      <div className="max-w-md mx-auto text-center">
        <h1 className="text-2xl font-extrabold text-brav-text uppercase tracking-wide">{title}</h1>
        <p className="text-brav-muted text-base mt-3 mb-8 leading-relaxed">{message}</p>
        <div className="flex flex-wrap justify-center gap-3">
          {kind === "error" && (
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-brav-teal text-brav-on-teal text-sm font-bold uppercase tracking-widest hover:bg-brav-teal-dark transition-colors"
            >
              Try Again
            </button>
          )}
          <Link
            href="/"
            className="px-6 py-3 border border-brav-sand-mid text-brav-text text-sm font-bold uppercase tracking-widest hover:border-brav-teal hover:text-brav-teal-ink transition-colors"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  );
}
