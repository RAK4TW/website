"use client";

import Link from "next/link";
import text from "@/content/site-text.json";
import Blockquote, { BlockquoteGroup } from "@/components/code-samples/Blockquote";
import CtaCalloutBanner from "@/components/code-samples/CtaCalloutBanner";
import Masonry from "@/components/code-samples/Masonry";
import PricingCard, { PricingCardGroup } from "@/components/code-samples/PricingCard";
import VideoReview from "@/components/code-samples/VideoReview";
import { testimonials } from "@/components/code-samples/VideoReview.testimonials";

export default function CodeSamplesClient() {
    return (
        <section className="detail-panel">
            <div className="mb-6 flex items-start justify-between">
                <h1 className="text-[1.5em] text-brand-blue">{text.codeSamples.title}</h1>
                <Link href="/portfolio" className="text-brand-blue no-underline">{text.codeSamples.closeLabel}</Link>
            </div>
            <p className="max-w-3xl font-body text-[1.1rem] font-light tracking-[1px]">
                {text.codeSamples.description}
            </p>
            <p className="mt-4">
                <a href="/assets/code.zip" download="code.zip" className="text-brand-blue">
                    {text.codeSamples.downloadLabel}
                </a>
            </p>
            <h2 className="mt-8 font-body text-xl font-semibold text-brand-blue">Pricing Cards</h2>
            <div className="mx-auto max-w-[1100px] p-6">
                <PricingCardGroup>
                    <PricingCard icon="sun" eyebrow="All-Day" title="Care System" accent="green" monthlyPrice="$94" oneTimePrice="$2,199" ctaLabel="Start Order" ctaHref="#" moreLabel="More about the All-Day Care System" moreHref="#" />
                    <PricingCard icon="moon" eyebrow="At-Night" title="Care System" accent="slate" monthlyPrice="$111" oneTimePrice="$2,599" ctaLabel="Start Order" ctaHref="#" moreLabel="More about At-Night Care System" moreHref="#" />
                    <PricingCard icon="chair" eyebrow="Total Care" title="with All-Day Care System" accent="dark" monthlyPrice="$128" oneTimePrice="$2,999" ctaLabel="Get Started for Free" ctaHref="#" moreLabel="More about Total Care" moreHref="#" />
                </PricingCardGroup>
            </div>
            <h2 className="mt-8 font-body text-xl font-semibold text-brand-blue">CTA Callout Banner</h2>
            <div className="mx-auto flex max-w-[1100px] flex-col gap-8 p-6">
                <CtaCalloutBanner heading="Prefer to start with a free consultation?" subheading="Discover Acme+" linkUrl="/code-samples" linkText="Learn more" imageSrc="https://picsum.photos/seed/acme-plus/600/500" />
                <CtaCalloutBanner heading="No link, no subheading — just a heading and an image" imageSrc="https://picsum.photos/seed/acme-plain/600/500" />
                <CtaCalloutBanner heading="Custom text with a click handler instead of a link" subheading="Great for opening a modal" linkText="Get started" imageSrc="https://picsum.photos/seed/acme-click/600/500" onClick={() => window.alert("Banner clicked!")} />
            </div>
            <h2 className="mt-8 font-body text-xl font-semibold text-brand-blue">Blockquotes</h2>
            <div className="mx-auto max-w-[1100px] p-6">
                <BlockquoteGroup>
                    <Blockquote quote="Hundreds of customers who have used (HFV) comment that they either feel less discomfort or don't feel pain when switching aligners every 5 to 7 days." attribution1="Orthodontic Practice Magazine" attribution2="November 2017" />
                    <Blockquote quote="It can be hypothesized that a vibration device operating in the high frequency range would likely be most effective in creating orthodontic tooth movement as well as offering shorter wear times impacting compliance." attribution1="Dental Tribute Magazine" attribution2="2016" />
                </BlockquoteGroup>
            </div>
            <h2 className="mt-8 font-body text-xl font-semibold text-brand-blue">Masonry</h2>
            <Masonry handle="instagram" message="Building responsive, accessible web experiences with modern technologies" />
            <h2 className="mt-8 font-body text-xl font-semibold text-brand-blue">Video Slider</h2>
            <div className="mx-auto mb-4 mt-2 max-w-[1100px] px-3">
                <VideoReview testimonials={testimonials} loop autoPlayInterval={0} />
            </div>
        </section>
    );
}
