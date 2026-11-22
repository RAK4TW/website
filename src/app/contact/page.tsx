import type { Metadata } from "next";
import Link from "next/link";
import text from "@/content/site-text.json";

export const metadata: Metadata = {
    title: text.site.pages.contact.title,
    description: text.site.pages.contact.description,
};

export default function ContactPage() {
    return (
        <section className="detail-panel">
            <div className="mb-6 flex items-start justify-between">
                <h1 className="text-[1.5em] text-brand-blue">{text.contact.title}</h1>
                <Link href="/" className="text-brand-blue no-underline">{text.contact.closeLabel}</Link>
            </div>
            <p className="max-w-3xl font-body text-[1.1rem] font-light tracking-[1px]">
                {text.contact.emailPrefix}{" "}
                <a href={text.contact.emailHref} className="text-brand-blue">{text.contact.emailLabel}</a>
                <br />
                {text.contact.instagramPrefix}{" "}
                <a
                    href={text.contact.instagramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brand-blue"
                >
                    {text.contact.instagramLabel}
                </a>
            </p>
        </section>
    );
}