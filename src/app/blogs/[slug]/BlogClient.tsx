"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Clock, Plus, UserRound } from "lucide-react";
import Navbar from "../../../../components/Nav";
import Footer from "../../../../components/Footer";
import PopupForm from "../../../../components/PopUpForm";
import ContactSidebar from "../../../../components/ContactSidebar";
import BlogSidebar from "../../../../components/BlogSidebar";
import MobileContactBar from "../../../../components/MobileContactBar";
import ClosingBanner from "../../../../components/ClosingBanner";
import ctaImage from "../../../../assets/b3deed47-828c-4629-b6d5-acf5e4b88dbd.jpeg";

interface Faq {
  question: string;
  answer: string;
}

interface Blog {
  title: string;
  author: string;
  datePublished: string;
  coverImage?: string;
  coverImageAlt?: string;
  content: string;
  faqs?: Faq[];
}

interface RelatedBlog {
  title: string;
  slug: string;
  coverImage: string;
  datePublished: string;
}

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export default function BlogClient({ blog, relatedBlogs }: { blog: Blog; relatedBlogs: RelatedBlog[] }) {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  // Buttons inside the article HTML (from the CMS) can open the enquiry popup
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.closest("[data-open-popup='true']")) setIsPopupOpen(true);
    };
    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  const readMinutes = useMemo(() => {
    const words = blog.content.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
    return Math.max(1, Math.round(words / 220));
  }, [blog.content]);

  return (
    <div className="bg-white text-gray-900 min-h-screen">
      <Navbar />

      <main>
        <div className="w-11/12 max-w-[88rem] mx-auto pt-[124px] md:pt-[136px] pb-12 md:pb-16 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          <article className="lg:col-span-8 min-w-0">
            {/* ── Header ──────────────────────────────────────────────── */}
            <header>
              <nav aria-label="Breadcrumb" className="text-sm text-gray-500 flex flex-wrap items-center gap-x-2">
                <Link href="/" className="hover:text-[var(--primary-color)]">Home</Link>
                <span aria-hidden="true">/</span>
                <Link href="/blogs" className="hover:text-[var(--primary-color)]">Blogs</Link>
                <span aria-hidden="true">/</span>
                <span className="text-gray-900 line-clamp-1 max-w-[40ch]">{blog.title}</span>
              </nav>
              <h1 className="mt-5 text-[30px] md:text-[44px] tracking-[-0.015em] leading-[1.12]">
                {blog.title}
              </h1>
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-gray-600">
                <span className="inline-flex items-center gap-1.5">
                  <UserRound size={15} aria-hidden="true" /> {blog.author}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CalendarDays size={15} aria-hidden="true" />
                  <time dateTime={blog.datePublished}>{formatDate(blog.datePublished)}</time>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock size={15} aria-hidden="true" /> {readMinutes} min read
                </span>
              </div>

              {blog.coverImage && (
                <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[24px] md:rounded-[28px] bg-gray-100">
                  <Image
                    src={blog.coverImage}
                    alt={blog.coverImageAlt || blog.title}
                    fill
                    priority
                    sizes="(min-width: 1024px) 60vw, 92vw"
                    className="object-cover"
                  />
                </div>
              )}
            </header>

            {/* ── Body ────────────────────────────────────────────────── */}
            <div className="mt-10">
              <div className="blog-content" dangerouslySetInnerHTML={{ __html: blog.content }} />
            </div>

            {blog.faqs && blog.faqs.length > 0 && (
              <div className="mt-14">
                <h2 className="text-[28px] md:text-[36px] tracking-[-0.015em] leading-[1.1]">
                  Frequently Asked Questions
                </h2>
                <ul className="mt-6 space-y-3">
                  {blog.faqs.map((faq, index) => {
                    const open = openFaq === index;
                    return (
                      <li key={index} className="rounded-[20px] bg-[#f4f6fa]">
                        <h3 className="text-lg md:text-xl">
                          <button
                            type="button"
                            onClick={() => setOpenFaq(open ? null : index)}
                            aria-expanded={open}
                            aria-controls={`faq-${index}`}
                            className="w-full text-left px-5 md:px-6 py-4 md:py-5 flex justify-between items-center gap-4"
                          >
                            {faq.question}
                            <span
                              className={`flex-none w-9 h-9 rounded-full flex items-center justify-center transition ${
                                open ? "bg-[#0b2a5e] text-white rotate-45" : "bg-white text-[#0b2a5e]"
                              }`}
                              aria-hidden="true"
                            >
                              <Plus size={16} />
                            </span>
                          </button>
                        </h3>
                        <div
                          id={`faq-${index}`}
                          className={`grid transition-[grid-template-rows] duration-300 ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
                        >
                          <div className="overflow-hidden">
                            <p className="px-5 md:px-6 pb-5 text-gray-700 leading-relaxed">{faq.answer}</p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </article>

          <div className="lg:col-span-4 lg:pt-10">
            <BlogSidebar relatedBlogs={relatedBlogs} />
          </div>
        </div>

        <ClosingBanner
          title="Ready to Make Your Property Move?"
          text="Whether you want to buy, sell, collaborate, or invest, speak to your property dealer in Delhi today."
          image={ctaImage}
          imageAlt="Bright hallway in a finished KPD home"
          onEnquire={() => setIsPopupOpen(true)}
        />
      </main>

      {isPopupOpen && <PopupForm onClose={() => setIsPopupOpen(false)} />}
      <div className="hidden md:block">
        <ContactSidebar />
      </div>
      <Footer />
      <MobileContactBar />
    </div>
  );
}
