"use client";
import { useEffect, useState } from "react";
import axios from "axios";
import Nav from "../../../components/Nav";
import Footer from "../../../components/Footer";
import Fuse from "fuse.js";
import PopupForm from "../../../components/PopUpForm";
import Image from "next/image";
import ContactSidebar from "../../../components/ContactSidebar";
import Link from "next/link";
import ClosingBanner from "../../../components/ClosingBanner";
import MobileContactBar from "../../../components/MobileContactBar";
import ctaImage from "../../../assets/b3deed47-828c-4629-b6d5-acf5e4b88dbd.jpeg";
import {
  Search,
  X,
  CalendarDays,
  UserRound,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

function Meta({ blog }: { blog: BlogPost }) {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500">
      <span className="inline-flex items-center gap-1.5">
        <CalendarDays size={15} /> {formatDate(blog.datePublished)}
      </span>
      <span className="inline-flex items-center gap-1.5">
        <UserRound size={15} /> {blog.author}
      </span>
    </div>
  );
}

interface BlogPost {
  _id: string;
  title: string;
  slug: string;
  coverImage: string;
  author: string;
  datePublished: string;
}

const Blogs = () => {
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [filteredBlogs, setFilteredBlogs] = useState<BlogPost[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const blogsPerPage = 9;

  const fetchBlogs = async () => {
    setLoading(true);
    try {
      const res = await axios.get<BlogPost[]>(
        `${process.env.NEXT_PUBLIC_API_BASE}/blog/viewblog`,
      );
      setBlogs(res.data);
      setFilteredBlogs(res.data);
      setCurrentPage(1);
    } catch (err) {
      console.error("Failed to fetch blogs", err);
      setBlogs([]);
      setFilteredBlogs([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs();
  }, []);

  useEffect(() => {
    if (!searchTerm.trim()) {
      setFilteredBlogs(blogs);
    } else {
      const fuse = new Fuse(blogs, {
        keys: ["title", "author"],
        threshold: 0.4,
      });
      const results = fuse.search(searchTerm).map((res) => res.item);
      setFilteredBlogs(results);
      setCurrentPage(1);
    }
  }, [searchTerm, blogs]);

  // Without a search, page 1 shows the newest post large plus a full grid of
  // nine (10 posts); later pages show nine. Searching shows nine per page.
  const searching = searchTerm.trim() !== "";
  const firstPageSize = searching ? blogsPerPage : blogsPerPage + 1;
  const totalPages =
    filteredBlogs.length === 0
      ? 0
      : 1 + Math.ceil(Math.max(0, filteredBlogs.length - firstPageSize) / blogsPerPage);
  const start =
    currentPage === 1 ? 0 : firstPageSize + (currentPage - 2) * blogsPerPage;
  const currentBlogs = filteredBlogs.slice(
    start,
    start + (currentPage === 1 ? firstPageSize : blogsPerPage),
  );

  const showFeatured = currentPage === 1 && !searching;
  const featured = showFeatured ? currentBlogs[0] : undefined;
  const gridBlogs = showFeatured ? currentBlogs.slice(1) : currentBlogs;

  const goToPage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
    document.getElementById("blog-list")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white text-black">
      {/* <!-- Open Graph Meta Tags --> */}
      <meta
        property="og:title"
        content="Real Estate Insights & Property Market Trends 2025"
      />
      <meta
        property="og:description"
        content="Stay updated with property market trends, buying
tips, and investment insights from our expert real estate blogs."
      />
      <meta
        property="og:image"
        content="https://res.cloudinary.com/dyum0r6gf/image/upload/v1770033376/logo_9_pdtnjp.webp"
      />
      <meta
        property="og:url"
        content="https://www.khalsapropertydealers.com/blogs"
      />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Khalsa Property Dealers" />
      <meta property="og:locale" content="en_IN" />

      <title>Real Estate Insights & Property Market Trends 2025</title>

      <meta
        name="title"
        content="Real Estate Insights & Property Market Trends 2025"
      />
      <meta
        name="description"
        content="Stay updated with property market trends, buying tips, and investment insights from our expert real estate blogs. Perfect for home buyers and investors."
      />
      <link
        rel="canonical"
        href="https://www.khalsapropertydealers.com/blogs"
      />
      <Nav />

      {/* Page header */}
      <section className="pt-[124px] md:pt-[136px] pb-8 md:pb-10">
        <div className="w-11/12 max-w-[88rem] mx-auto">
          <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
            <Link href="/" className="hover:text-[var(--primary-color)]">Home</Link>
            <span className="mx-2" aria-hidden="true">/</span>
            <span className="text-gray-900">Blogs</span>
          </nav>
          <div className="mt-5 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <h1 className="hero-rise text-[38px] md:text-6xl tracking-[-0.015em] leading-[1.05] text-gray-900">
                Real Estate Insights &amp; Guides
              </h1>
              <p className="hero-rise text-lg text-gray-600 leading-relaxed mt-4" style={{ "--i": 1 } as React.CSSProperties}>
                Property market trends, buying tips and investment insights from
                the Khalsa Property Dealers team.
              </p>
            </div>

            {/* Search */}
            <div className="relative w-full lg:w-[420px]">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
              />
              <input
                type="search"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search by title or author"
                aria-label="Search blogs by title or author"
                className="w-full h-[52px] pl-11 pr-11 rounded-full bg-[#f4f6fa] text-gray-900 placeholder-gray-500 outline-none focus:ring-2 focus:ring-[var(--primary-color)] transition [&::-webkit-search-cancel-button]:hidden"
              />
              {searchTerm && (
                <button
                  type="button"
                  onClick={() => setSearchTerm("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:bg-white"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>
          {!loading && searchTerm.trim() && (
            <p className="mt-4 text-sm text-gray-500" aria-live="polite">
              {filteredBlogs.length} result{filteredBlogs.length === 1 ? "" : "s"} for “{searchTerm.trim()}”
            </p>
          )}
        </div>
      </section>

      <div id="blog-list" className="w-11/12 max-w-[88rem] mx-auto scroll-mt-32">
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[16/9] rounded-[20px] bg-gray-100" />
                <div className="h-4 w-1/3 bg-gray-100 rounded mt-5" />
                <div className="h-5 w-full bg-gray-100 rounded mt-3" />
                <div className="h-5 w-2/3 bg-gray-100 rounded mt-2" />
              </div>
            ))}
          </div>
        ) : currentBlogs.length === 0 ? (
          <div className="text-center py-16 rounded-[28px] bg-[#f4f6fa]">
            <Search size={28} className="mx-auto text-gray-400" />
            <p className="mt-3 text-2xl text-gray-900 font-[family-name:var(--font-noto-serif)]">No blogs found</p>
            <p className="mt-1 text-gray-500">Try a different title or author name.</p>
            {searchTerm && (
              <button
                type="button"
                onClick={() => setSearchTerm("")}
                className="mt-6 inline-flex items-center gap-2 bg-[#0b2a5e] text-white font-semibold px-6 py-3 rounded-full hover:bg-[var(--primary-color)] transition"
              >
                Clear search
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Featured (latest) post */}
            {featured && (
              <Link
                href={`/blogs/${featured.slug}`}
                className="group grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-12 items-center rounded-[28px] bg-[#f4f6fa] p-4 md:p-5 mb-14 transition-colors hover:bg-[#eef3fb]"
              >
                <div className="relative aspect-[16/9] overflow-hidden rounded-[22px] bg-gray-100">
                  <Image
                    src={featured.coverImage}
                    alt={featured.title}
                    fill
                    priority
                    sizes="(min-width: 1024px) 42vw, 92vw"
                    className="object-cover"
                  />
                </div>
                <div className="px-2 pb-4 lg:pb-0 lg:pr-6">
                  <span className="inline-block bg-[#0b2a5e] text-white text-xs font-semibold px-3 py-1.5 rounded-full">
                    Latest article
                  </span>
                  <h2 className="mt-4 text-[26px] md:text-4xl tracking-[-0.015em] text-gray-900 leading-[1.15] group-hover:text-[var(--primary-color)] transition-colors">
                    {featured.title}
                  </h2>
                  <div className="mt-4">
                    <Meta blog={featured} />
                  </div>
                  <span className="mt-7 inline-flex items-center gap-2 font-semibold text-white bg-[#0b2a5e] rounded-full px-6 py-3 group-hover:bg-[var(--primary-color)] transition-colors">
                    Read article
                    <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            )}

            {/* Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 md:gap-x-8 gap-y-12">
              {gridBlogs.map((blog) => (
                <Link key={blog._id} href={`/blogs/${blog.slug}`} className="group flex flex-col">
                  <div className="relative aspect-[16/9] overflow-hidden rounded-[20px] bg-gray-100">
                    <Image
                      src={blog.coverImage}
                      alt={blog.title}
                      fill
                      sizes="(min-width: 1024px) 28vw, (min-width: 640px) 45vw, 92vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-4">
                    <Meta blog={blog} />
                  </div>
                  <h2 className="mt-2 text-xl md:text-[22px] text-gray-900 leading-snug line-clamp-2 group-hover:text-[var(--primary-color)] transition-colors">
                    {blog.title}
                  </h2>
                  <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--primary-color)]">
                    Read more
                    <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              ))}
            </div>
          </>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <nav aria-label="Blog pages" className="flex justify-center items-center gap-2 flex-wrap mt-16">
            <button
              type="button"
              onClick={() => goToPage(currentPage - 1)}
              disabled={currentPage === 1}
              aria-label="Previous page"
              className="w-11 h-11 rounded-full flex items-center justify-center text-gray-700 bg-[#f4f6fa] hover:bg-[#eef3fb] disabled:opacity-40 transition-colors"
            >
              <ArrowLeft size={18} />
            </button>
            {[...Array(totalPages)].map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => goToPage(idx + 1)}
                aria-current={currentPage === idx + 1 ? "page" : undefined}
                className={`w-11 h-11 rounded-full font-semibold transition-colors ${
                  currentPage === idx + 1
                    ? "bg-[#0b2a5e] text-white"
                    : "bg-[#f4f6fa] text-gray-700 hover:bg-[#eef3fb]"
                }`}
              >
                {idx + 1}
              </button>
            ))}
            <button
              type="button"
              onClick={() => goToPage(currentPage + 1)}
              disabled={currentPage === totalPages}
              aria-label="Next page"
              className="w-11 h-11 rounded-full flex items-center justify-center text-gray-700 bg-[#f4f6fa] hover:bg-[#eef3fb] disabled:opacity-40 transition-colors"
            >
              <ArrowRight size={18} />
            </button>
          </nav>
        )}
      </div>

      <div className="mt-16 md:mt-20">
        <ClosingBanner
          title="Ready to Start Your Dream Project?"
          text="Let’s bring your vision to life with our expert team. Get in touch today and take the first step toward your future."
          image={ctaImage}
          imageAlt="Bright hallway in a finished KPD home"
          onEnquire={() => setIsPopupOpen(true)}
        />
      </div>

      {isPopupOpen && <PopupForm onClose={() => setIsPopupOpen(false)} />}

      <MobileContactBar />

      <div className="hidden md:block">
        <ContactSidebar />
      </div>
      <Footer />
    </div>
  );
};

export default Blogs;
