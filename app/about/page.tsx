import { site } from "@/lib/content";
export const metadata = { title: "About" };

export default function About() {
  return (
    <div className="max-w-2xl pt-14 text-lg leading-relaxed">
      <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">About this project</h1>
      <p className="mt-6">I am {site.author}, a Binghamton University student who studied abroad in South Korea at {site.hostUniversity} in the Spring 2026 semester.</p>
      <p className="mt-4">I built this site as my Gilman Scholarship service project. Study abroad can look out of reach, so I wrote down how the application, money, campus life, and daily life in Korea actually worked for me.</p>
      <p className="mt-4">Replace this page with your own story and a photo.</p>
    </div>
  );
}
