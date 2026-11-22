import text from "@/content/site-text.json";

export default async function Footer() {
    "use cache";

    return (
        <footer className="border-t-[5px] border-legacy-border bg-white px-5 py-5">
            <div className="mx-auto flex max-w-6xl flex-col justify-between gap-2 text-sm sm:flex-row">
                <p className="font-body font-light tracking-[1px]">{text.site.footer.credits}</p>
                <p>{text.site.footer.copyright.replace("{year}", String(new Date().getFullYear()))}</p>
            </div>
        </footer>
    );
}
