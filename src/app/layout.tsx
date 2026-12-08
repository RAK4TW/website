import type { Metadata } from "next";
import "animate.css";
import "./globals.css";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import text from "@/content/site-text.json";
import GoogleAnalytics from "@/components/GoogleAnalytics";

export const metadata: Metadata = {
  title: text.site.metadata.title,
  description: text.site.metadata.description,
};

interface RootLayoutProps {
  children: React.ReactNode;
}

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className="h-full antialiased">
      <GoogleAnalytics />
      <body className="min-h-full flex flex-col">
        <Header />
        <main className="site-main flex-1"><div className="mx-auto w-full max-w-6xl px-4 sm:px-6 md:px-4 xl:px-0">{children}</div></main>
        <Footer />
      </body>
    </html>
  );
}