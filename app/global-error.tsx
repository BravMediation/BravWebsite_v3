"use client";

import ErrorBoundaryPage from "@/components/ui/ErrorBoundaryPage";
import "./globals.css";

// Last resort: replaces the root layout when the layout itself fails.
export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">
        <title>Sorry, we hit a problem | Brāv</title>
        <ErrorBoundaryPage error={error} />
      </body>
    </html>
  );
}
