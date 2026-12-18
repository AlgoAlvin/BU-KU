import Link from "next/link";
import { sections, site } from "@/lib/content";

const extra = [
  { href: "/faq", label: "FAQ" },
  { href: "/resources", label: "Resources" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const links = [...sections.map((s) => ({ href: `/${s.slug}`, label: s.title })), ...extra];
  return (
    <header className="sticky top-0 z-10 border-b border-line bg-paper/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3">
        <Link href="/" className="text-lg font-extrabold tracking-tight text-bing">{site.title}</Link>
        <nav aria-label="Main" className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-medium">
          {links.map((l) => (
            <Link key={l.href} href={l.href} className="py-1 hover:text-bing hover:underline underline-offset-4">{l.label}</Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
