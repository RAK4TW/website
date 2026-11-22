import Image from "next/image";
import Link from "next/link";
import text from "@/content/site-text.json";

export default function AboutPage() {
    return (
        <section className="legacy-detail">
            <div className="mb-6 flex items-start justify-between">
                <h1 className="text-[1.5em] text-brand-blue">{text.about.title}</h1>
                <Link href="/" className="text-brand-blue no-underline">{text.about.closeLabel}</Link>
            </div>
            <div className="grid gap-8 md:grid-cols-[minmax(0,7fr)_minmax(220px,5fr)]">
                <div className="font-body text-[1.5rem] font-light leading-relaxed">
                    {text.about.paragraphs.map((paragraph, index) => (
                        <p key={paragraph} className={index > 0 ? "mt-5" : undefined}>{paragraph}</p>
                    ))}
                    <p className="mt-5">
                        <a
                            href={text.about.resume.href}
                            target="_blank"
                            rel="noreferrer"
                            className="text-brand-blue"
                        >
                            {text.about.resume.label}
                        </a>
                    </p>
                </div>
                <Image
                    src="/images/ryan.webp"
                    alt={text.about.portraitAlt}
                    width={250}
                    height={250}
                    className="h-auto max-w-full justify-self-center rounded border border-legacy-border md:justify-self-end"
                />
            </div>
        </section>
    );
}