import Link from "next/link";
import { sections, site } from "@/lib/content";

export default function Home() {
  return (
    <>
      <section className="pt-16 pb-12 md:pt-24">
        <p className="text-6xl font-extrabold leading-none tracking-tight text-bing md:text-8xl" lang="ko">한국으로</p>
        <h1 className="mt-6 max-w-2xl text-3xl font-bold leading-tight md:text-4xl">{site.tagline}</h1>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/apply" className="bg-bing px-5 py-3 font-semibold text-white hover:bg-bing-dark">Start with the application</Link>
          <Link href="/financials/budget" className="border-2 border-bing px-5 py-3 font-semibold text-bing hover:bg-bing hover:text-white">Try the budget calculator</Link>
        </div>
      </section>

      <section aria-label="Topics" className="border-t-2 border-ink">
        {sections.map((s) => (
          <Link key={s.slug} href={`/${s.slug}`} className="group grid gap-2 border-b border-line py-6 md:grid-cols-[1fr_2fr]">
            <h2 className="text-2xl font-bold group-hover:text-bing group-hover:underline underline-offset-4">{s.title}</h2>
            <div>
              <p className="text-lg">{s.blurb}</p>
              <p className="mt-1 text-sm text-ink/70">{s.pages.map((p) => p.title).join(", ")}</p>
            </div>
          </Link>
        ))}
      </section>

      <p className="mt-10 max-w-2xl text-lg">
        Worried about cost, language, or credits? Read the <Link href="/faq" className="font-semibold text-bing underline underline-offset-4">FAQ</Link>.
      </p>
    </>
  );
}
