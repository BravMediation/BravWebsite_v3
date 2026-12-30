import type { Metadata } from "next";
import ErrorPage from "@/components/ui/ErrorPage";
import PublicLayout from "./(public)/layout";

export const metadata: Metadata = {
  title: "Page Not Found | Brāv",
};

export default function NotFound() {
  return (
    <PublicLayout>
      <ErrorPage kind="notFound" />
    </PublicLayout>
  );
}
