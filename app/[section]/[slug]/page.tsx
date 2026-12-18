import Link from "next/link";
import { notFound } from "next/navigation";
import { sections } from "@/lib/content";
import BudgetCalculator from "@/components/BudgetCalculator";

export const dynamicParams = false;
export function generateStaticParams() {
  return sections.flatMap((s) => s.pages.map((p) => ({ section: s.slug, slug: p.slug })));
}

type Params = Promise<{ section: string; slug: string }>;

export async function generateMetadata({ params }: { params: Params }) {
  const { section, slug } = await params;
  const page = sections.find((s) => s.slug === section)?.pages.find((p) => p.slug === slug);
  return { title: page?.title, description: page?.summary };
}

export default async function ContentPage({ params }: { params: Params }) {
  const { section, slug } = await params;
  const s = sections.find((x) => x.slug === section);
  const idx = s?.pages.findIndex((p) => p.slug === slug) ?? -1;
  if (!s || idx < 0) notFound();
  const page = s.pages[idx];
  const next = s.pages[idx + 1];

  return (
    <article className="pt-14">
      <Link href={`/${s.slug}`} className="text-sm font-medium text-bing underline underline-offset-4">Back to {s.title}</Link>
      <h1 className="mt-4 text-4xl font-extrabold tracking-tight md:text-5xl">{page.title}</h1>
      <div className="mt-6 max-w-2xl space-y-4 text-lg leading-relaxed">
        {page.body.map((para, i) => <p key={i}>{para}</p>)}
      </div>
      {s.slug === "financials" && page.slug === "budget" && <BudgetCalculator />}
      {next && (
        <p className="mt-12 border-t border-line pt-6">
          Next: <Link href={`/${s.slug}/${next.slug}`} className="font-semibold text-bing underline underline-offset-4">{next.title}</Link>
        </p>
      )}
    </article>
  );
}
