import { faq } from "@/lib/content";
export const metadata = { title: "FAQ" };

export default function FAQ() {
  return (
    <div className="max-w-2xl pt-14">
      <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">FAQ</h1>
      <div className="mt-8 border-t-2 border-ink">
        {faq.map((f) => (
          <details key={f.q} className="group border-b border-line py-4">
            <summary className="cursor-pointer text-xl font-bold marker:text-bing">{f.q}</summary>
            <p className="mt-3 text-lg leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
