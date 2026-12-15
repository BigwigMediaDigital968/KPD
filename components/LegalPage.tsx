import Link from "next/link";
import type { ReactNode } from "react";
import Navbar from "./Nav";
import Footer from "./Footer";
import ContactSidebar from "./ContactSidebar";
import MobileContactBar from "./MobileContactBar";

export type LegalSection = { id: string; heading: string; body: ReactNode };

interface LegalPageProps {
  title: string;
  updated: string;
  intro: ReactNode;
  sections: LegalSection[];
}

/** Shared layout for the Privacy Policy and Terms & Conditions pages. */
export default function LegalPage({ title, updated, intro, sections }: LegalPageProps) {
  return (
    <div className="bg-white min-h-screen text-gray-900">
      <Navbar />

      <main>
        <header className="pt-[124px] md:pt-[136px] pb-8 md:pb-12 bg-[#f4f6fa]">
          <div className="w-11/12 max-w-[88rem] mx-auto">
            <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
              <Link href="/" className="hover:text-[var(--primary-color)]">Home</Link>
              <span className="mx-2" aria-hidden="true">/</span>
              <span className="text-gray-900">{title}</span>
            </nav>
            <h1 className="mt-5 text-[38px] md:text-6xl tracking-[-0.015em] leading-[1.05]">{title}</h1>
            <p className="mt-4 text-sm text-gray-600">
              <span className="font-semibold text-gray-900">Last updated:</span> {updated}
            </p>
          </div>
        </header>

        <div className="w-11/12 max-w-[88rem] mx-auto py-10 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
          {/* On this page */}
          <aside className="hidden lg:block lg:col-span-3">
            <nav aria-label="On this page" className="sticky top-28">
              <p className="text-sm font-semibold text-gray-900">On this page</p>
              <ul className="mt-3 space-y-1 text-sm">
                {sections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="block rounded-lg px-3 py-1.5 text-gray-600 hover:bg-[#f4f6fa] hover:text-[#0b2a5e]"
                    >
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <article className="lg:col-span-8 max-w-3xl text-gray-700 leading-relaxed [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-2 [&_strong]:text-gray-900 [&_a]:text-[var(--primary-color)] [&_a]:underline [&_a]:underline-offset-4 [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:text-gray-900">
            <div className="text-lg [&>p:first-child]:mt-0">{intro}</div>
            {sections.map((s) => (
              <section key={s.id} id={s.id} className="mt-10 md:mt-12 scroll-mt-32">
                <h2 className="text-[24px] md:text-[28px] tracking-[-0.015em] leading-tight text-gray-900">{s.heading}</h2>
                {s.body}
              </section>
            ))}
          </article>
        </div>
      </main>

      <Footer />
      <MobileContactBar />
      <div className="hidden md:block">
        <ContactSidebar />
      </div>
    </div>
  );
}
