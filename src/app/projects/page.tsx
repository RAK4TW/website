import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects",
  description: "This page has moved to the portfolio.",
};

export default function ProjectsRedirectPage() {
  return (
    <>
      <meta httpEquiv="refresh" content="0;url=/portfolio/" />
      <section className="detail-panel">
        <h1 className="text-[1.5em] text-brand-blue">This page has moved</h1>
        <p className="mt-4">
          Continue to the <Link href="/portfolio/">portfolio</Link>.
        </p>
      </section>
    </>
  );
}
