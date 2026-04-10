import type { Metadata } from "next";
import { Raleway } from "next/font/google";
import SessionProvider from "@/components/layout/SessionProvider";
import "./globals.css";

const raleway = Raleway({
  subsets: ["latin"],
  weight: ["300", "400", "800"],
  variable: "--font-raleway",
});

export const metadata: Metadata = {
  title: "Brāv",
  description: "Online conflict management platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${raleway.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-[family-name:var(--font-raleway)]">
        <SessionProvider>{children}</SessionProvider>
      </body>
    </html>
  );
}
