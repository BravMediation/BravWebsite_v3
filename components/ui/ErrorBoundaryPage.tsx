"use client";

import { useEffect } from "react";
import ErrorPage from "./ErrorPage";

/** Used by every error.tsx: logs the error for developers, shows visitors the shared page. */
export default function ErrorBoundaryPage({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return <ErrorPage />;
}
