import { site } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto max-w-5xl px-5 py-8 text-sm text-ink/70">
        <p>A Gilman Scholarship service project by {site.author}, Binghamton University.</p>
        <p className="mt-1">Program rules and costs change. Confirm details with official sources.</p>
      </div>
    </footer>
  );
}
