import type { Metadata } from "next";
import Link from "next/link";
import text from "@/content/site-text.json";

export const metadata: Metadata = {
    title: text.site.pages.ideas.title,
    description: text.site.pages.ideas.description,
};

export default function IdeasPage() {
    return (
        <section className="detail-panel">
            <div className="mb-6 flex items-start justify-between">
                <h1 className="text-[1.5em] text-brand-blue">{text.ideas.title}</h1>
                <Link href="/" className="font-body text-brand-blue no-underline">{text.ideas.closeLabel}</Link>
            </div>
            <div className="space-y-4 font-body text-[1.1rem] font-light tracking-[1px]">
                {text.ideas.links.map((link) => (
                    <p key={link.href}>
                        <a href={link.href} target="_blank" rel="noreferrer" className="text-inherit">
                            {link.label}
                        </a>
                    </p>
                ))}
            </div>
        </section>
    );
}
