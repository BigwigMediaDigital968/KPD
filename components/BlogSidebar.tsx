"use client";

import Image from "next/image";
import Link from "next/link";
import ContactForm from "./ContactForm";

interface RelatedBlog {
  title: string;
  slug: string;
  coverImage: string;
  datePublished: string;
}

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function BlogSidebar({ relatedBlogs }: { relatedBlogs: RelatedBlog[] }) {
  return (
    <aside className="space-y-6 lg:sticky lg:top-28">
      {/* Enquiry */}
      <div className="rounded-[24px] bg-white ring-1 ring-gray-100 shadow-[0_24px_48px_-28px_rgba(11,42,94,0.25)] p-6">
        <h2 className="text-2xl tracking-[-0.015em] leading-tight">Need Help?</h2>
        <p className="mt-1.5 mb-5 text-sm text-gray-600">Share your details and get expert assistance.</p>
        <ContactForm compact />
      </div>

      {/* Related */}
      {relatedBlogs?.length > 0 && (
        <div className="rounded-[24px] bg-[#f4f6fa] p-6">
          <h2 className="text-2xl tracking-[-0.015em] leading-tight">Related Blogs</h2>
          <ul className="mt-5 space-y-4">
            {relatedBlogs.slice(0, 4).map((b) => (
              <li key={b.slug}>
                <Link href={`/blogs/${b.slug}`} className="group flex gap-4 items-center">
                  <div className="relative w-24 h-16 rounded-xl overflow-hidden shrink-0 bg-gray-200">
                    <Image src={b.coverImage} alt="" fill sizes="96px" className="object-cover" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[15px] leading-snug line-clamp-2 text-gray-900 group-hover:text-[var(--primary-color)] transition-colors">
                      {b.title}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">{formatDate(b.datePublished)}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  );
}
