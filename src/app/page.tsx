import type { Metadata } from "next";
import Link from "next/link";
import text from "@/content/site-text.json";

export const metadata: Metadata = {
  title: text.site.pages.home.title,
  description: text.site.pages.home.description,
};

export default function Home() {
  return (
    <div className="home-content grid gap-x-5 md:grid-cols-2">
      {text.home.cards.map((card) => (
        <Link key={card.href} href={card.href} className="block no-underline">
          <article className="project-card">
            <h2 className="text-[1.5em] text-brand-blue">{card.title}</h2>
            <p className="mt-3 font-body text-base font-light tracking-[1px]">{card.tagline}</p>
            <ul className="mt-3">
              {card.preview.map((item) => (
                <li key={item} className="mb-3 border-l-[3px] border-site-border pl-2 font-body text-base">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        </Link>
      ))}
    </div>
  );
}
