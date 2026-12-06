import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import text from "@/content/site-text.json";

export const metadata: Metadata = {
    title: text.site.pages.portfolio.title,
    description: text.site.pages.portfolio.description,
};

export default function PortfolioPage() {
    return (
        <section className="detail-panel">
            <div className="mb-6 flex items-start justify-between">
                <h1 className="text-[1.5em] text-brand-blue">{text.portfolio.title}</h1>
                <Link href="/" className="text-brand-blue no-underline">{text.portfolio.closeLabel}</Link>
            </div>
            <p className="mb-6 max-w-3xl font-body text-[1.1rem] font-light tracking-[1px]">
                {text.portfolio.description}
            </p>
            <div className="mb-8 flex flex-wrap gap-3">
                <Link href="/code-samples" className="border border-brand-blue px-4 py-2 text-brand-blue no-underline hover:bg-brand-blue hover:text-white">
                    {text.portfolio.codeSamplesLabel}
                </Link>
                <a href={text.portfolio.github.href} target="_blank" rel="noreferrer" className="border border-brand-blue px-4 py-2 text-brand-blue no-underline hover:bg-brand-blue hover:text-white">
                    {text.portfolio.github.label}
                </a>
            </div>
            <h2 className="mb-4 text-xl text-brand-blue">{text.portfolio.productionComponents.title}</h2>
            <p className="mb-4 font-body font-light tracking-[1px]">
                {text.portfolio.productionComponents.description}
                {" "}
                <Link href="/code-samples" className="text-brand-blue">View all Code Samples</Link>
            </p>
            <div className="mb-10 grid gap-6 sm:grid-cols-2">
                {text.portfolio.productionComponents.items.map((component) => (
                    <Link key={component.title} href={component.href} className="block text-brand-blue no-underline">
                        <Image
                            src={component.image}
                            alt={component.alt}
                            width={700}
                            height={400}
                            className="h-auto w-full border border-site-border object-cover"
                            loading="lazy"
                        />
                    </Link>
                ))}
            </div>
            <h2 className="mb-6 text-xl text-brand-blue">{text.portfolio.productionTitle}</h2>
            <div className="grid gap-6 sm:grid-cols-2">
                {text.portfolio.projects.map((project) => (
                    <article key={project.title} className="border-site-border pb-6">
                        <a href={project.href} target="_blank" rel="noreferrer" className="block text-brand-blue no-underline">
                            <Image
                                src={project.image}
                                alt={project.title}
                                width={700}
                                height={400}
                                className="mb-4 h-auto w-full border border-site-border object-cover"
                                loading="lazy"
                            />
                            <h2 className="font-body text-[1.5rem] font-normal">{project.title}</h2>
                        </a>
                        <p className="mt-2 font-body text-base font-light tracking-[1px]">{project.description}</p>
                    </article>
                ))}
            </div>
            <h2 className="mb-4 mt-10 text-xl text-brand-blue">{text.portfolio.uiux.title}</h2>
            <p className="mb-4 font-body font-light tracking-[1px]">{text.portfolio.uiux.description}</p>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
                {text.portfolio.uiux.items.map((design) => (
                    <a key={design.alt} href={design.href} target="_blank" rel="noreferrer">
                        <Image
                            src={design.image}
                            alt={design.alt}
                            width={350}
                            height={500}
                            className="h-auto w-full border border-site-border object-cover"
                            loading="lazy"
                        />
                    </a>
                ))}
            </div>
        </section>
    );
}