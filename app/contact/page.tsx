import { site } from "@/lib/content";
export const metadata = { title: "Contact" };

export default function Contact() {
  return (
    <div className="max-w-2xl pt-14 text-lg leading-relaxed">
      <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">Contact</h1>
      <p className="mt-6">Thinking about studying abroad and have a question I did not answer? Email me.</p>
      <p className="mt-4">
        <a href={`mailto:${site.email}`} className="text-2xl font-bold text-bing underline underline-offset-4">{site.email}</a>
      </p>
      <p className="mt-6">Or contact me through Instagram at <a href="https://www.instagram.com/alvinlaii_/" className="text-2xl font-bold text-bing underline underline-offset-4">@alvinlaii_</a>
      </p>
    </div>
  );
}
