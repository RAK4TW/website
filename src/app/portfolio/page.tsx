import Image from "next/image";
import Link from "next/link";
import text from "@/content/site-text.json";

export default function PortfolioPage() {
    return (
        <section className="legacy-detail">
            <div className="mb-6 flex items-start justify-between">
                <h1 className="text-[1.5em] text-brand-blue">{text.portfolio.title}</h1>
                <Link href="/" className="text-brand-blue no-underline">{text.portfolio.closeLabel}</Link>
            </div>
            <p className="mb-6 max-w-3xl font-body text-[1.1rem] font-light tracking-[1px]">
                {text.portfolio.description}
            </p>
            <div className="mb-8 flex flex-wrap gap-3">
                <Link href="/code-samples" className="border border-brand-blue px-4 py-2 text-brand-blue no-underline">
                    {text.portfolio.codeSamplesLabel}
                </Link>
                <a href={text.portfolio.github.href} target="_blank" rel="noreferrer" className="border border-brand-blue px-4 py-2 text-brand-blue no-underline">
                    {text.portfolio.github.label}
                </a>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
                {text.portfolio.projects.map((project) => (
                    <article key={project.title} className="border-legacy-border pb-6">
                        <a href={project.href} target="_blank" rel="noreferrer" className="block text-brand-blue no-underline">
                            <Image
                                src={project.image}
                                alt={project.title}
                                width={700}
                                height={400}
                                className="mb-4 h-auto w-full border border-legacy-border object-cover"
                            />
                            <h2 className="font-body text-[1.5rem] font-normal">{project.title}</h2>
                        </a>
                        <p className="mt-2 font-body text-base font-light tracking-[1px]">{project.description}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}