import Link from "next/link";
import text from "@/content/site-text.json";

export default function CodeSamplesPage() {
    return (
        <section className="legacy-detail">
            <div className="mb-6 flex items-start justify-between">
                <h1 className="text-[1.5em] text-brand-blue">{text.codeSamples.title}</h1>
                <Link href="/portfolio" className="text-brand-blue no-underline">{text.codeSamples.closeLabel}</Link>
            </div>
            <p className="max-w-3xl font-body text-[1.1rem] font-light tracking-[1px]">
                {text.codeSamples.description}
            </p>
            <p className="mt-4">
                <a
                    href="/legacy/code.zip"
                    download="code.zip"
                    className="text-brand-blue"
                >
                    {text.codeSamples.downloadLabel}
                </a>
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
                {text.codeSamples.samples.map((sample) => (
                    <article key={sample.title} className="border border-legacy-border bg-white p-4">
                        <img
                            src={sample.image}
                            alt={sample.title}
                            className="mb-4 aspect-[16/10] w-full border border-legacy-border object-cover"
                            loading="lazy"
                        />
                        <h2 className="font-body text-xl text-brand-blue">{sample.title}</h2>
                        <p className="mt-2 font-body text-base font-light tracking-[1px]">{sample.description}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}
