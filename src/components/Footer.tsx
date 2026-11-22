import text from "@/content/site-text.json";

export default async function Footer() {
    "use cache";
    return (
        <footer className="border-t-[5px] border-site-border bg-white px-5 py-5">
            <div className="mx-auto flex max-w-6xl flex-col text-center md:justify-end sm:flex-row">
                <p className="font-body font-light tracking-[1px]"><span className="text-xl">©</span> {String(new Date().getFullYear())} Ryan Koskela</p>
            </div>
        </footer>
    );
}
