import Link from "next/link";
import text from "@/content/site-text.json";

export default function Nav() {
    const linkClass = "block border-b-[5px] border-white pb-[3px] pt-[5px] text-lg text-brand-blue no-underline transition-colors hover:border-black";

    return (
        <nav aria-label={text.site.navigation.label}>
            <ul className="flex flex-wrap justify-center gap-x-2 md:justify-end">
                {text.site.navigation.links.map((link) => (
                    <li key={link.href}><Link href={link.href} className={linkClass}>{link.label}</Link></li>
                ))}
            </ul>
        </nav>
    );
}