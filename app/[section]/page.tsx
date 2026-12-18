import Link from "next/link";
import { notFound } from "next/navigation";
import { sections } from "@/lib/content";

export const dynamicParams = false;
export function generateStaticParams() { return sections.map((s) => ({ section: s.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const s = sections.find((x) => x.slug === section);
  return { title: s?.title };
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  const s = sections.find((x) => x.slug === section);
  if (!s) notFound();
  return (
    <div className="pt-14">
      <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">{s.title}</h1>
      <p className="mt-3 max-w-2xl text-lg">{s.blurb}</p>
      <ul className="mt-10 border-t-2 border-ink">
        {s.pages.map((p) => (
          <li key={p.slug} className="border-b border-line">
            <Link href={`/${s.slug}/${p.slug}`} className="group block py-5">
              <span className="text-xl font-bold group-hover:text-bing group-hover:underline underline-offset-4">{p.title}</span>
              <span className="mt-1 block text-ink/70">{p.summary}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
