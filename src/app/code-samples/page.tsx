import type { Metadata } from "next";
import text from "@/content/site-text.json";
import CodeSamplesClient from "./CodeSamplesClient";

export const metadata: Metadata = {
    title: text.site.pages.codeSamples.title,
    description: text.site.pages.codeSamples.description,
};

export default function CodeSamplesPage() {
    return <CodeSamplesClient />;
}
