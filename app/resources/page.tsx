import { checklist } from "@/lib/content";
export const metadata = { title: "Resources" };

const links = [
  { href: "https://www.gilmanscholarship.org", label: "Gilman Scholarship Program" },
  { href: "https://www.binghamton.edu/offices/iegi/education-abroad/", label: "Binghamton University's Study Abroad Office" },
];

export default function Resources() {
  return (
    <div className="max-w-2xl pt-14 text-lg">
      <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">Resources</h1>
      <h2 className="mt-10 text-2xl font-bold">Official links</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6">
        {links.map((l) => (
          <li key={l.href}><a href={l.href} className="font-semibold text-bing underline underline-offset-4">{l.label}</a></li>
        ))}
      </ul>
      <h2 className="mt-10 text-2xl font-bold">Application checklist</h2>
      <ul className="mt-3 space-y-2">
        {checklist.map((c) => (
          <li key={c}><label className="flex gap-3"><input type="checkbox" className="mt-2 size-4 accent-bing" /> <span>{c}</span></label></li>
        ))}
      </ul>
    </div>
  );
}
