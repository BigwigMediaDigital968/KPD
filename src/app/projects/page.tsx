"use client";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Expand, MapPin, X } from "lucide-react";
import ContactSidebar from "../../../components/ContactSidebar";
import Footer from "../../../components/Footer";
import Navbar from "../../../components/Nav";
import PopupForm from "../../../components/PopUpForm";
import ClosingBanner from "../../../components/ClosingBanner";
import MobileContactBar from "../../../components/MobileContactBar";
import { useReveal } from "../../../components/useReveal";
import img1 from "../../../assets/IMG-20211025-WA0004 (1).jpg";
import img2 from "../../../assets/IMG-20211025-WA0005.jpg";
import img3 from "../../../assets/IMG-20211025-WA0006 (1).jpg";
import img4 from "../../../assets/J-3-10_Elevation_View_2nd_Option (1).jpg";
import sushant from "../../../assets/sushant lok.jpg";
import l41 from "../../../assets/L-4-1_DLF-Phase-2_corner.jpg";
import l41Front from "../../../assets/L-4-1_DLF-Phase-2_front.jpg";
import { useHoverCarousel, CarouselImages, CarouselDots } from "../../../components/HoverCarousel";
import ctaImage from "../../../assets/b3deed47-828c-4629-b6d5-acf5e4b88dbd.jpeg";

/** `img` may hold several views; the card cycles them on hover and the lightbox shows them with dots. */
type Project = { img: StaticImageData | StaticImageData[]; title: string; area: string; city: "Delhi" | "Gurugram" };

const views = (p: Project) => (Array.isArray(p.img) ? p.img : [p.img]);

/** One gallery card: opens the lightbox on click, cycles its views on hover. */
function ProjectCard({ p, onOpen }: { p: Project; onOpen: (e: React.MouseEvent<HTMLButtonElement>) => void }) {
  const imgs = views(p);
  const { index, pick, hoverProps } = useHoverCarousel(imgs.length);
  return (
    <li>
      <div className="group relative" {...hoverProps}>
        <button
          type="button"
          onClick={onOpen}
          aria-label={`View ${p.title}, ${p.area}, full size`}
          className="relative block w-full aspect-[4/5] overflow-hidden rounded-[18px] bg-gray-100"
        >
          {/* Anchored top-right so the KPD logo on each render stays in frame */}
          <CarouselImages
            images={imgs}
            index={index}
            alt={`${p.title}, ${p.area}`}
            sizes="(min-width: 1024px) 22vw, (min-width: 768px) 30vw, 46vw"
            className="object-[100%_0%] origin-top-right"
            placeholder="blur"
          />
          <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/95 text-[#0b2a5e] flex items-center justify-center opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity" aria-hidden="true">
            <Expand size={15} />
          </span>
        </button>
        <CarouselDots count={imgs.length} index={index} onPick={pick} label={p.title} className="absolute bottom-4 inset-x-0 pointer-events-none [&>button]:pointer-events-auto" />
      </div>
      <h3 className="mt-3 text-base md:text-lg text-gray-900 leading-snug">{p.title}</h3>
      <p className="mt-0.5 flex items-center gap-1 text-[13px] text-gray-500">
        <MapPin size={13} aria-hidden="true" /> {p.area}
      </p>
    </li>
  );
}

const projects: Project[] = [
  { img: [l41, l41Front], title: "L-4/1", area: "DLF Phase II, Gurugram · 357 sq. yd", city: "Gurugram" },
  { img: sushant, title: "B Block", area: "Sushant Lok, Gurugram", city: "Gurugram" },
  { img: img1, title: "3, Sanjay Nagar", area: "Gulabi Bagh, Delhi", city: "Delhi" },
  { img: img2, title: "4, Sanjay Nagar", area: "Gulabi Bagh, Delhi", city: "Delhi" },
  { img: img3, title: "P-3/15", area: "DLF Phase II, Gurugram", city: "Gurugram" },
  { img: img4, title: "J-3/10", area: "DLF Phase II, Gurugram", city: "Gurugram" },
];

const filters = ["All", "Delhi", "Gurugram"] as const;

function Projects() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [open, setOpen] = useState<number | null>(null);
  const [view, setView] = useState(0);
  const mainRef = useRef<HTMLElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);
  useReveal(mainRef);

  const shown = useMemo(
    () => (filter === "All" ? projects : projects.filter((p) => p.city === filter)),
    [filter]
  );

  const close = useCallback(() => {
    setOpen(null);
    lastTrigger.current?.focus();
  }, []);
  const step = useCallback(
    (d: number) => {
      setView(0);
      setOpen((i) => (i === null ? i : (i + d + shown.length) % shown.length));
    },
    [shown.length]
  );

  // Lightbox keys, focus and scroll lock
  useEffect(() => {
    if (open === null) return;
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const current = open !== null ? shown[open] : null;
  const currentViews = current ? views(current) : [];

  return (
    <div>
      {/* <!-- Open Graph Meta Tags --> */}
      <meta property="og:title" content="Top Residential & Commercial Projects in Delhi" />
      <meta
        property="og:description"
        content="Explore a range of verified residential and
commercial projects with top builders in Delhi NCR. Get complete property details and
expert advice."
      />
      <meta
        property="og:image"
        content="https://res.cloudinary.com/dyum0r6gf/image/upload/v1770033376/logo_9_pdtnjp.webp"
      />
      <meta property="og:url" content="https://www.khalsapropertydealers.com/projects" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Khalsa Property Dealers" />
      <meta property="og:locale" content="en_IN" />

      <title>Top Residential & Commercial Projects in Delhi & Dubai</title>

      <meta name="title" content="Top Residential & Commercial Projects in Delhi" />
      <meta
        name="description"
        content="Explore a range of verified residential and commercial projects with top builders in Delhi NCR. Get complete property details and expert advice."
      />
      <link rel="canonical" href="https://www.khalsapropertydealers.com/projects" />
      <Navbar />

      <main ref={mainRef} className="bg-white text-gray-900">
        {/* ── Page header ─────────────────────────────────────────── */}
        <section className="pt-[124px] md:pt-[136px] pb-8 md:pb-10">
          <div className="w-11/12 max-w-[88rem] mx-auto flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="max-w-2xl">
              <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
                <Link href="/" className="hover:text-[var(--primary-color)]">Home</Link>
                <span className="mx-2" aria-hidden="true">/</span>
                <span className="text-gray-900">Projects</span>
              </nav>
              <h1 className="hero-rise mt-5 text-[38px] md:text-6xl tracking-[-0.015em] leading-[1.05]">
                Our Projects
              </h1>
              <p
                className="hero-rise mt-4 text-lg text-gray-600 leading-relaxed"
                style={{ "--i": 1 } as React.CSSProperties}
              >
                Explore our exclusive developments: builder floors KPD has
                completed and handed over across Delhi and Gurugram.
              </p>
            </div>

            <div
              className="hero-rise flex gap-2"
              role="group"
              aria-label="Filter projects by city"
              style={{ "--i": 2 } as React.CSSProperties}
            >
              {filters.map((f) => {
                const count = f === "All" ? projects.length : projects.filter((p) => p.city === f).length;
                return (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setFilter(f)}
                    aria-pressed={filter === f}
                    className={`px-5 py-2.5 rounded-full text-sm font-semibold transition ${
                      filter === f ? "bg-[#0b2a5e] text-white" : "bg-[#f4f6fa] text-gray-700 hover:bg-[#eef3fb]"
                    }`}
                  >
                    {f} <span className={filter === f ? "text-white/60" : "text-gray-400"}>{count}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Gallery: each photo at its own proportions ──────────── */}
        <section className="pb-14 md:pb-20" data-no-reveal>
          <div className="w-11/12 max-w-[88rem] mx-auto">
            <h2 className="sr-only">Delivered projects</h2>
            <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-8 md:gap-x-5">
              {shown.map((p, i) => (
                <ProjectCard
                  key={p.title}
                  p={p}
                  onOpen={(e) => {
                    lastTrigger.current = e.currentTarget;
                    setView(0);
                    setOpen(i);
                  }}
                />
              ))}
            </ul>
          </div>
        </section>

        <ClosingBanner
          title="Ready to Start Your Dream Project?"
          text="Let’s bring your vision to life with our expert team. Get in touch today and take the first step toward your future."
          image={ctaImage}
          imageAlt="Bright hallway in a finished KPD home"
          onEnquire={() => setIsPopupOpen(true)}
        />
      </main>

      {/* ── Lightbox ──────────────────────────────────────────────── */}
      {current && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${current.title}, ${current.area}`}
          className="fixed inset-0 z-[10000] bg-[#06173a]/95 flex flex-col"
          onClick={close}
        >
          <div className="flex items-center justify-between gap-4 p-4 md:p-6 text-white" onClick={(e) => e.stopPropagation()}>
            <div>
              <p className="text-lg md:text-xl font-[family-name:var(--font-noto-serif)]">{current.title}</p>
              <p className="text-sm text-blue-100/70">{current.area}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm text-blue-100/70 tabular-nums">
                {open! + 1} / {shown.length}
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={close}
                aria-label="Close"
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center"
              >
                <X size={20} />
              </button>
            </div>
          </div>

          <div className="relative flex-1 min-h-0 px-4 md:px-24 pb-6 md:pb-10">
            <Image
              key={`${current.title}-${view}`}
              src={currentViews[view] ?? currentViews[0]}
              alt={`${current.title}, ${current.area}${currentViews.length > 1 ? ` (view ${view + 1} of ${currentViews.length})` : ""}`}
              sizes="100vw"
              className="h-full w-auto max-w-full mx-auto object-contain rounded-[16px] animate-[fadeIn_250ms_ease-out]"
              onClick={(e) => e.stopPropagation()}
            />
            <CarouselDots
              count={currentViews.length}
              index={view}
              onPick={setView}
              label={current.title}
              className="absolute bottom-9 md:bottom-14 inset-x-0 pointer-events-none [&>button]:pointer-events-auto"
            />
            {shown.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(-1);
                  }}
                  aria-label="Previous project"
                  className="absolute left-4 md:left-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white text-[#0b2a5e] flex items-center justify-center hover:bg-blue-50"
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    step(1);
                  }}
                  aria-label="Next project"
                  className="absolute right-4 md:right-6 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white text-[#0b2a5e] flex items-center justify-center hover:bg-blue-50"
                >
                  <ArrowRight size={18} />
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {isPopupOpen && <PopupForm onClose={() => setIsPopupOpen(false)} />}
      <MobileContactBar />
      <div className="hidden md:block">
        <ContactSidebar />
      </div>
      <Footer />
    </div>
  );
}

export default Projects;
