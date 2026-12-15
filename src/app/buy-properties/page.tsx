"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { MapPin, Search, X, ArrowLeft, ArrowRight, Building2 } from "lucide-react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import banner from "../../../assets/4ee2091d-c684-402b-86ec-0b82632e1d50.jpeg";
import ctaImage from "../../../assets/akashha.jpeg";
import Navbar from "../../../components/Nav";
import Footer from "../../../components/Footer";
import PopupForm from "../../../components/PopUpForm";
import ContactSidebar from "../../../components/ContactSidebar";
import ClosingBanner from "../../../components/ClosingBanner";
import MobileContactBar from "../../../components/MobileContactBar";

interface Property {
  _id: string;
  title: string;
  slug: string;
  type?: string;
  location?: string;
  price?: number | null;
  images: string[];
  purpose?: string;
}

const PER_PAGE = 9;

function formatPrice(p?: number | null) {
  if (!p) return "Price on request";
  if (p >= 1e7) return `₹ ${(p / 1e7).toLocaleString("en-IN", { maximumFractionDigits: 2 })} Cr`;
  if (p >= 1e5) return `₹ ${(p / 1e5).toLocaleString("en-IN", { maximumFractionDigits: 1 })} Lakh`;
  return `₹ ${p.toLocaleString("en-IN")}`;
}

const waLink = (title: string) =>
  `https://wa.me/919212717362?text=${encodeURIComponent(`Hi, I'm interested in "${title}". Please share the details.`)}`;

export default function BuyPage() {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [type, setType] = useState("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetch(`${process.env.NEXT_PUBLIC_API_BASE}/property`)
      .then((res) => res.json())
      .then((data: Property[]) => {
        setProperties(Array.isArray(data) ? data.filter((p) => p.purpose?.toLowerCase() === "buy") : []);
      })
      .catch((err) => {
        console.error(err);
        setFailed(true);
      })
      .finally(() => setLoading(false));
  }, []);

  const types = useMemo(
    () => ["All", ...Array.from(new Set(properties.map((p) => p.type).filter(Boolean) as string[]))],
    [properties]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return properties.filter(
      (p) =>
        (type === "All" || p.type === type) &&
        (!q || p.title.toLowerCase().includes(q) || p.location?.toLowerCase().includes(q))
    );
  }, [properties, type, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const shown = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);

  const goToPage = (n: number) => {
    setPage(n);
    listRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="w-full min-h-screen flex flex-col">
      {/* <!-- Open Graph Meta Tags --> */}
      <meta property="og:title" content="Buy Property in Delhi NCR | Verified Listings" />
      <meta
        property="og:description"
        content="Explore verified residential and commercial
properties for sale in Delhi NCR. Find your dream home or investment property with trusted
experts."
      />
      <meta
        property="og:image"
        content="https://res.cloudinary.com/dyum0r6gf/image/upload/v1770033376/logo_9_pdtnjp.webp"
      />
      <meta property="og:url" content="https://www.khalsapropertydealers.com/buy-properties" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Khalsa Property Dealers" />
      <meta property="og:locale" content="en_IN" />

      <title>Buy Property in Delhi NCR, Gurgaon & Dubai | Verified Listings</title>

      <meta name="title" content="Buy Property in Delhi NCR | Verified Listings" />
      <meta
        name="description"
        content="Explore verified residential and commercial properties for sale in Delhi NCR. Find your dream home or investment property with trusted experts at Khalsa Property Dealers."
      />
      <link rel="canonical" href="https://www.khalsapropertydealers.com/buy-properties" />

      <Navbar />

      <main className="flex-1 bg-white text-gray-900">
        {/* ── Page header ─────────────────────────────────────────── */}
        <section className="pt-[112px] pb-4">
          <div className="w-11/12 max-w-[88rem] mx-auto">
            <div className="relative overflow-hidden rounded-[28px] md:rounded-[36px] bg-[#0b2a5e] min-h-[340px] md:h-[380px]">
              <Image
                src={banner}
                alt=""
                fill
                priority
                sizes="(min-width: 1408px) 1408px, 92vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0b2a5e] via-[#0b2a5e]/80 to-[#0b2a5e]/10" />
              <div className="relative h-full flex flex-col justify-end md:justify-center p-7 md:p-14 max-w-2xl text-white">
                <nav aria-label="Breadcrumb" className="hero-rise text-sm text-blue-100/80">
                  <Link href="/" className="hover:text-white">Home</Link>
                  <span className="mx-2" aria-hidden="true">/</span>
                  <span className="text-white">Buy Property</span>
                </nav>
                <h1
                  className="hero-rise mt-4 text-[34px] md:text-[52px] tracking-[-0.015em] leading-[1.05]"
                  style={{ "--i": 1 } as React.CSSProperties}
                >
                  Buy Your Dream Property
                </h1>
                <p
                  className="hero-rise mt-4 text-base md:text-lg text-blue-50/85 leading-relaxed"
                  style={{ "--i": 2 } as React.CSSProperties}
                >
                  Explore premium homes, apartments, and investment
                  opportunities. Find the perfect place to call your own today.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ── Listings ────────────────────────────────────────────── */}
        <section className="py-10 md:py-14">
          <div ref={listRef} className="w-11/12 max-w-[88rem] mx-auto scroll-mt-32">
            <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
              <div>
                <h2 className="text-[28px] md:text-[42px] tracking-[-0.015em] leading-[1.1]">
                  Properties for Sale
                </h2>
                <p className="mt-2 text-gray-600" aria-live="polite">
                  {loading
                    ? "Loading listings…"
                    : `${filtered.length} ${filtered.length === 1 ? "property" : "properties"} available`}
                </p>
              </div>

              <label className="relative w-full lg:w-96">
                <span className="sr-only">Search by name or location</span>
                <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setPage(1);
                  }}
                  placeholder="Search by name or location"
                  className="w-full rounded-full bg-[#f4f6fa] pl-11 pr-11 py-3.5 outline-none focus:ring-2 focus:ring-[var(--primary-color)]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery("")}
                    aria-label="Clear search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-gray-500 hover:bg-white"
                  >
                    <X size={16} />
                  </button>
                )}
              </label>
            </div>

            {types.length > 2 && (
              <div className="mt-6 flex gap-2 overflow-x-auto scrollbar-hide" role="group" aria-label="Filter by type">
                {types.map((t) => (
                  <button
                    key={t}
                    type="button"
                    onClick={() => {
                      setType(t);
                      setPage(1);
                    }}
                    aria-pressed={type === t}
                    className={`flex-none px-5 py-2.5 rounded-full text-sm font-semibold transition ${
                      type === t ? "bg-[#0b2a5e] text-white" : "bg-[#f4f6fa] text-gray-700 hover:bg-[#eef3fb]"
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            )}

            {/* Grid */}
            <div className="mt-8">
              {loading ? (
                <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10" aria-hidden="true">
                  {Array.from({ length: 6 }).map((_, i) => (
                    <li key={i} className="animate-pulse">
                      <div className="aspect-[4/3] rounded-[24px] bg-gray-100" />
                      <div className="mt-4 h-5 w-2/3 rounded bg-gray-100" />
                      <div className="mt-2 h-4 w-1/3 rounded bg-gray-100" />
                    </li>
                  ))}
                </ul>
              ) : shown.length === 0 ? (
                <div className="rounded-[28px] bg-[#f4f6fa] px-6 py-14 md:py-16 text-center">
                  <Building2 size={32} className="mx-auto text-[var(--primary-color)]" aria-hidden="true" />
                  <h3 className="mt-4 text-2xl text-gray-900">
                    {properties.length === 0 ? "New listings are shared on call first" : "No properties match your search"}
                  </h3>
                  <p className="mt-2 text-gray-600 max-w-lg mx-auto">
                    {properties.length === 0
                      ? failed
                        ? "We couldn't load listings right now. Tell us your budget and preferred area and we will share suitable options."
                        : "Tell us your budget and preferred area and we will share suitable options, including ones not listed online."
                      : "Try another name or location, or clear the filters."}
                  </p>
                  <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                    {properties.length === 0 ? (
                      <>
                        <a
                          href="tel:+919212717362"
                          className="inline-flex items-center justify-center gap-2 bg-[#0b2a5e] text-white font-semibold px-6 py-3.5 rounded-full hover:bg-[var(--primary-color)] transition"
                        >
                          <FaPhoneAlt size={14} /> Call Now
                        </a>
                        <button
                          type="button"
                          onClick={() => setIsPopupOpen(true)}
                          className="inline-flex items-center justify-center gap-2 font-semibold px-6 py-3.5 rounded-full ring-1 ring-gray-300 bg-white hover:bg-gray-50 transition"
                        >
                          Fill the Enquiry Form
                        </button>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => {
                          setQuery("");
                          setType("All");
                        }}
                        className="inline-flex items-center justify-center gap-2 font-semibold px-6 py-3.5 rounded-full ring-1 ring-gray-300 bg-white hover:bg-gray-50 transition"
                      >
                        Clear filters
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                  {shown.map((p) => (
                    <li key={p._id} className="group flex flex-col">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-[24px] bg-gray-100">
                        {p.images?.[0] ? (
                          <Image
                            src={p.images[0]}
                            alt={p.title}
                            fill
                            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                            className="object-cover"
                          />
                        ) : (
                          <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                            <Building2 size={36} aria-hidden="true" />
                          </div>
                        )}
                        {p.type && (
                          <span className="absolute top-4 left-4 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-[#0b2a5e]">
                            {p.type}
                          </span>
                        )}
                      </div>
                      <div className="mt-4 flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <h3 className="text-xl text-gray-900 line-clamp-1">{p.title}</h3>
                          {p.location && (
                            <p className="mt-1 flex items-center gap-1.5 text-sm text-gray-500">
                              <MapPin size={14} aria-hidden="true" /> <span className="line-clamp-1">{p.location}</span>
                            </p>
                          )}
                        </div>
                        <p className="flex-none text-base font-semibold text-[#0b2a5e]">{formatPrice(p.price)}</p>
                      </div>
                      <div className="mt-4 flex gap-2">
                        <button
                          type="button"
                          onClick={() => setIsPopupOpen(true)}
                          className="flex-1 inline-flex items-center justify-center gap-2 bg-[#0b2a5e] text-white text-sm font-semibold px-5 py-3 rounded-full hover:bg-[var(--primary-color)] transition"
                        >
                          Enquire
                        </button>
                        <a
                          href={waLink(p.title)}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Ask about ${p.title} on WhatsApp`}
                          className="w-12 inline-flex items-center justify-center rounded-full bg-[#25D366] text-white hover:bg-[#1ebe5b] transition"
                        >
                          <FaWhatsapp size={18} />
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Pagination */}
            {!loading && totalPages > 1 && (
              <nav aria-label="Pagination" className="mt-12 flex justify-center items-center gap-2">
                <button
                  type="button"
                  disabled={page === 1}
                  onClick={() => goToPage(page - 1)}
                  aria-label="Previous page"
                  className="w-11 h-11 rounded-full flex items-center justify-center bg-[#f4f6fa] hover:bg-[#eef3fb] disabled:opacity-40"
                >
                  <ArrowLeft size={18} />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter((n) => n === 1 || n === totalPages || Math.abs(n - page) <= 1)
                  .map((n, idx, arr) => (
                    <span key={n} className="flex items-center gap-2">
                      {idx > 0 && n - arr[idx - 1] > 1 && <span className="px-1 text-gray-400">…</span>}
                      <button
                        type="button"
                        onClick={() => goToPage(n)}
                        aria-current={page === n ? "page" : undefined}
                        className={`w-11 h-11 rounded-full text-sm font-semibold transition ${
                          page === n ? "bg-[#0b2a5e] text-white" : "bg-[#f4f6fa] hover:bg-[#eef3fb]"
                        }`}
                      >
                        {n}
                      </button>
                    </span>
                  ))}
                <button
                  type="button"
                  disabled={page === totalPages}
                  onClick={() => goToPage(page + 1)}
                  aria-label="Next page"
                  className="w-11 h-11 rounded-full flex items-center justify-center bg-[#f4f6fa] hover:bg-[#eef3fb] disabled:opacity-40"
                >
                  <ArrowRight size={18} />
                </button>
              </nav>
            )}
          </div>
        </section>

        <ClosingBanner
          title="Can't Find What You Need?"
          text="Share your budget and preferred area. Our team will shortlist suitable options for you, including ones not listed online."
          image={ctaImage}
          imageAlt="Akashha residential tower"
          onEnquire={() => setIsPopupOpen(true)}
        />
      </main>

      {isPopupOpen && <PopupForm onClose={() => setIsPopupOpen(false)} />}
      <MobileContactBar />
      <div className="hidden md:block">
        <ContactSidebar />
      </div>
      <Footer />
    </div>
  );
}
