import Link from "next/link";
import Nav from "@/components/Nav";
import text from "@/content/site-text.json";

export default function Header() {
    return (
        <header className="border-b-[5px] border-legacy-border bg-white px-5 pb-5 pt-10 text-black">
            <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 md:flex-row">
                <div className="text-center md:text-left">
                    <h1 className="text-[1.8rem] font-normal text-brand-blue">
                        <Link href="/">{text.site.header.name}</Link>
                    </h1>
                    <p className="mt-1 font-body text-base font-light tracking-[1px]">
                        {text.site.header.tagline}
                    </p>
                </div>
                <Nav />
            </div>
        </header>
    );
}
