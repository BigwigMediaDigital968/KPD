"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import {
  ArrowRight,
  ArrowLeft,
  Target,
  Building2,
  MessagesSquare,
  FileCheck2,
  Route,
} from "lucide-react";
import Nav from "./Nav";
import Hero from "./Hero";
import LatestLaunches from "./LatestLaunches";
import NewLaunches from "./NewLaunches";
import FeaturedProjects from "./FeaturedProjects";
import Testimonials from "./Testimonial";
import FAQSection from "./Faq";
import Footer from "./Footer";
import ContactSidebar from "./ContactSidebar";
import PopupForm from "./PopUpForm";
import { useReveal } from "./useReveal";

import storyMain from "../assets/WhatsApp Image 2025-08-16 at 1.10.32 PM (2).jpeg";
import storyA from "../assets/C-829a_Elevation_View (1).jpg";
import storyB from "../assets/b3deed47-828c-4629-b6d5-acf5e4b88dbd.jpeg";
import svcResidential from "../assets/WhatsApp Image 2025-08-16 at 1.10.32 PM (9).jpeg";
import svcCommercial from "../assets/stock/commercial.jpg";
import svcBuy from "../assets/WhatsApp Image 2025-08-16 at 1.10.31 PM (6).jpeg";
import svcSell from "../assets/7bc4232d-4d39-4869-97ff-543208aa7894.png";
import svcCollab from "../assets/IMG-20211025-WA0006 (1).jpg";
import ctaImage from "../assets/J-3-10_Elevation_View_2nd_Option (1).jpg";

const H2 =
  "text-3xl md:text-[42px] font-semibold tracking-tight leading-[1.1] text-gray-900";

const whyKpd = [
  { icon: Target, title: "Need-based suggestions", text: "We shortlist options that fit your budget, location, and purpose." },
  { icon: Building2, title: "Homes and business spaces under one roof", text: "One team handles both." },
  { icon: MessagesSquare, title: "Clear communication", text: "We explain the price, terms, and next steps in simple words." },
  { icon: FileCheck2, title: "Paperwork guidance", text: "We help you understand which documents to check before you pay." },
  { icon: Route, title: "Start-to-finish support", text: "We stay with you from the first site visit to the handover." },
];

// Figures already published on the site (footer / former About block).
const stats = [
  { value: "24+", label: "Years of experience" },
  { value: "65+", label: "Projects completed" },
  { value: "2,000+", label: "Happy clients" },
  { value: "1,000+", label: "Properties sold" },
];

const services = [
  {
    img: svcResidential,
    title: "Residential Properties",
    text: "Find flats, builder floors, and plots that suit your family. As your property dealer in Delhi, we help you compare location, size, floor, parking, road width and access to schools, markets and metro stations.",
    href: "/buy-properties",
  },
  {
    img: svcCommercial,
    title: "Commercial Properties",
    text: "The right address can support your business. As a property dealer in Delhi, we deal in shops, offices, and showrooms. Before you finalise, we help you check footfall, frontage, access, parking, and permitted use.",
    href: "/buy-properties",
  },
  {
    img: svcBuy,
    title: "Buy Property",
    text: "Share your budget and preferred location, and our property dealer in Delhi team will shortlist suitable options for you.",
    href: "/buy-properties",
  },
  {
    img: svcSell,
    title: "Sell Property",
    text: "Planning to sell? As your property dealer in Delhi, we help you set a sensible asking price, speak to interested buyers, and prepare the paperwork.",
    href: "/sell-properties",
  },
  {
    img: svcCollab,
    title: "Builder Collaboration",
    text: "A collaboration can turn your old house or vacant plot into a new building without you managing the construction. As a property dealer, KPD helps owners and builders discuss floor sharing, payments, timelines, and construction quality. Always have a property lawyer check the final agreement.",
    href: "/contact",
  },
];

const steps = [
  { title: "Share your need.", text: "Tell us whether you want to buy, sell, collaborate or invest." },
  { title: "See suitable options.", text: "We shortlist properties or connect you with interested parties." },
  { title: "Visit and compare.", text: "Check the site, the surroundings, and the documents." },
  { title: "Finalise with confidence.", text: "Agree on terms in writing and complete the formalities." },
];

/** "2,000+" counts up from 0 the first time it scrolls into view. */
function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [text, setText] = useState(value);
  useEffect(() => {
    const el = ref.current;
    const match = value.match(/^([\d,]+)(.*)$/);
    if (!el || !match || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const target = Number(match[1].replace(/,/g, ""));
    const suffix = match[2];
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - start) / 1600, 1);
        const eased = 1 - Math.pow(1 - t, 4);
        setText(Math.round(target * eased).toLocaleString("en-IN") + suffix);
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    }, { threshold: 0.6 });
    io.observe(el);
    return () => io.disconnect();
  }, [value]);
  return (
    <span ref={ref} className="tabular-nums">
      {text}
    </span>
  );
}

function PillCall({ light = false }: { light?: boolean }) {
  return (
    <a
      href="tel:+919212717362"
      className={`inline-flex items-center justify-center gap-2 font-semibold px-6 py-3.5 rounded-full transition ${
        light ? "bg-white text-[#0b2a5e] hover:bg-blue-50" : "bg-[#0b2a5e] text-white hover:bg-[var(--primary-color)]"
      }`}
    >
      <FaPhoneAlt size={14} /> Call Now
    </a>
  );
}

function PillWhatsApp() {
  return (
    <a
      href="https://wa.me/919212717362"
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center gap-2 font-semibold px-6 py-3.5 rounded-full bg-[#25D366] text-white hover:bg-[#1ebe5b] transition"
    >
      <FaWhatsapp size={18} /> WhatsApp Us
    </a>
  );
}

export default function HomePage() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const openEnquiry = () => setIsPopupOpen(true);
  const catalogRef = useRef<HTMLDivElement>(null);
  const mainRef = useRef<HTMLElement>(null);
  useReveal(mainRef);

  useEffect(() => {
    const timer = setTimeout(() => setIsPopupOpen(true), 10000); // 10 seconds
    return () => clearTimeout(timer);
  }, []);

  const scrollCatalog = (dir: number) => {
    const el = catalogRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <div>
      <Nav />

      <main ref={mainRef} className="font-[family-name:var(--font-geist-sans)] text-gray-900">
        <Hero onEnquire={openEnquiry} />

        {/* ── Our Story — photo mosaic + statement ───────────────────── */}
        <section className="py-10 md:py-14 bg-white">
          <div className="w-11/12 max-w-[88rem] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10">
            <div>
              <h2 className={H2}>Our Story at Khalsa Property Dealers</h2>
              <div className="relative mt-6 md:mt-8 h-[200px] md:h-[380px] overflow-hidden rounded-[28px] bg-gray-100">
                <Image
                  src={storyMain}
                  alt="Living room in a home sold through Khalsa Property Dealers"
                  fill
                  sizes="(min-width: 1024px) 42vw, 92vw"
                  className="object-cover"
                />
              </div>
            </div>

            <div className="flex flex-col">
              <div className="hidden sm:grid grid-cols-2 gap-4">
                <div className="relative h-[180px] md:h-[220px] overflow-hidden rounded-[24px] bg-gray-100">
                  <Image src={storyA} alt="Builder floor elevation by KPD" fill sizes="(min-width: 1024px) 20vw, 45vw" className="object-cover object-top" />
                </div>
                <div className="relative h-[180px] md:h-[220px] overflow-hidden rounded-[24px] bg-gray-100">
                  <Image src={storyB} alt="Bright hallway in a finished home" fill sizes="(min-width: 1024px) 20vw, 45vw" className="object-cover" />
                </div>
              </div>

              <div className="sm:mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 text-[15px] text-gray-600 leading-relaxed">
                <p>
                  Khalsa Property Dealers started in Delhi, and with more than 24
                  years of experience, KPD has served buyers, sellers, investors,
                  and plot owners in Delhi &amp; Gurgaon.
                </p>
                <p>
                  We also guide investors who want to plan their real estate
                  purchases carefully. As a real estate consultant in Delhi, we
                  first understand your purpose and then suggest a property.
                </p>
              </div>

              <p className="mt-5 md:mt-8 text-xl md:text-[32px] font-medium tracking-tight leading-[1.2] text-gray-900">
                Our work is simple: we help you buy, sell, and collaborate.
              </p>
              <Link
                href="/about"
                className="group mt-5 md:mt-6 self-start inline-flex items-center gap-2 font-semibold text-gray-900 rounded-full ring-1 ring-gray-200 px-5 py-2.5 hover:bg-gray-50 transition"
              >
                Know more about us
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </section>

        {/* ── Why Choose KPD — about + big numbers ───────────────────── */}
        <section className="pt-10 md:pt-12 pb-4 bg-[#f4f6fa]">
          <div className="w-11/12 max-w-[88rem] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
              <div>
                <h2 className={H2}>Why Choose KPD as Your Property Dealer in Delhi</h2>
                <p className="mt-5 text-gray-600 leading-relaxed">
                  The right property dealer in Delhi can save you time, money,
                  and stress. A good property dealer in Delhi answers every
                  question honestly, including the difficult ones. Ask us about
                  ownership, approvals, loan eligibility, and extra charges
                  before you decide. Here is how KPD works with you:
                </p>
              </div>
              <dl className="grid grid-cols-2 gap-x-8 gap-y-6 self-center">
                {stats.map((s) => (
                  <div key={s.label}>
                    <dt className="sr-only">{s.label}</dt>
                    <dd className="text-4xl md:text-5xl font-semibold tracking-tight text-[#0b2a5e]"><CountUp value={s.value} /></dd>
                    <dd className="mt-1.5 text-sm text-gray-500">{s.label}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <ul className="mt-8 flex lg:grid lg:grid-cols-5 gap-3 overflow-x-auto snap-x snap-mandatory scrollbar-hide -mx-[4.1667%] px-[4.1667%] lg:mx-0 lg:px-0">
              {whyKpd.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.title} className="flex-none w-[64%] sm:w-[40%] lg:w-auto snap-start rounded-[20px] bg-white p-4 lg:p-5">
                    <Icon size={22} className="text-[var(--primary-color)]" />
                    <h3 className="mt-3 font-semibold text-gray-900 leading-snug">{item.title}</h3>
                    <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">{item.text}</p>
                  </li>
                );
              })}
            </ul>

          </div>
        </section>

        {/* Not Sure Where to Begin? */}
        <section className="bg-[#f4f6fa] pb-10 md:pb-12">
          <div className="w-11/12 max-w-[88rem] mx-auto">
            <div className="rounded-[24px] bg-[#0b2a5e] text-white p-6 md:px-8 md:py-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
              <div className="max-w-2xl">
                <h3 className="text-xl md:text-2xl font-semibold tracking-tight">Not Sure Where to Begin?</h3>
                <p className="mt-1.5 text-blue-50/80 leading-relaxed">
                  Share your budget and preferred area. A property dealer in
                  Delhi from our team will help you shortlist the right options.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3 flex-none">
                <PillCall light />
                <button
                  type="button"
                  onClick={openEnquiry}
                  className="inline-flex items-center justify-center gap-2 font-semibold px-6 py-3.5 rounded-full ring-1 ring-white/35 hover:bg-white/10 transition"
                >
                  Fill the Enquiry Form
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ── Our Property Services — catalog row ────────────────────── */}
        <section className="py-12 md:py-16 bg-white">
          <div className="w-11/12 max-w-[88rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
            <div className="lg:col-span-3 flex flex-col">
              <h2 className={H2}>Our Property Services</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                As a property dealer in Delhi, we serve families, business
                owners, investors, and plot owners.
              </p>
              <div className="mt-6 lg:mt-auto flex gap-3">
                <button
                  type="button"
                  onClick={() => scrollCatalog(-1)}
                  aria-label="Previous services"
                  className="w-12 h-12 rounded-full ring-1 ring-gray-200 flex items-center justify-center hover:bg-[#0b2a5e] hover:text-white hover:ring-[#0b2a5e] transition"
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollCatalog(1)}
                  aria-label="More services"
                  className="w-12 h-12 rounded-full bg-[#0b2a5e] text-white flex items-center justify-center hover:bg-[var(--primary-color)] transition"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>

            <div
              ref={catalogRef}
              className="lg:col-span-9 flex gap-4 md:gap-5 overflow-x-auto snap-x snap-mandatory scrollbar-hide -mx-[4.1667%] px-[4.1667%] lg:mx-0 lg:px-0"
            >
              {services.map((s) => (
                <Link
                  key={s.title}
                  href={s.href}
                  className="group flex-none w-[78%] sm:w-[44%] lg:w-[calc((100%-40px)/3)] snap-start"
                >
                  <div className="relative h-[220px] md:h-[280px] overflow-hidden rounded-[24px] bg-gray-100">
                    <Image
                      src={s.img}
                      alt={s.title}
                      fill
                      sizes="(min-width: 1024px) 22vw, (min-width: 640px) 44vw, 78vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-gray-900 flex items-center gap-2">
                    {s.title}
                    <ArrowRight size={16} className="opacity-0 -translate-x-1 transition-all group-hover:opacity-100 group-hover:translate-x-0" />
                  </h3>
                  <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">{s.text}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Flats, Plots and Shops */}
        <LatestLaunches />

        {/* New Property Launches in Delhi */}
        <NewLaunches onEnquire={openEnquiry} />

        {/* Delivered Projects */}
        <FeaturedProjects />

        {/* What Our Clients Say */}
        <Testimonials />

        {/* ── Take the Next Step with KPD ────────────────────────────── */}
        <section className="py-12 md:py-16 bg-white">
          <div className="w-11/12 max-w-[88rem] mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
              <div className="max-w-xl">
                <h2 className={H2}>Take the Next Step with KPD</h2>
                <p className="mt-3 text-gray-600 leading-relaxed">
                  Starting with a property dealer in Delhi is easy:
                </p>
              </div>
            </div>

            <ol className="mt-8 flex sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 lg:gap-x-8 gap-y-6 overflow-x-auto sm:overflow-visible snap-x snap-mandatory scrollbar-hide -mx-[4.1667%] px-[4.1667%] sm:mx-0 sm:px-0">
              {steps.map((s, i) => (
                <li key={s.title} className="flex-none w-[70%] sm:w-auto snap-start pt-5 border-t-2 border-gray-100 relative">
                  <span className="absolute -top-[2px] left-0 h-[2px] w-12 bg-[var(--primary-color)]" aria-hidden="true" />
                  <span className="text-sm font-semibold text-[var(--primary-color)] tabular-nums">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-lg font-semibold text-gray-900">{s.title}</h3>
                  <p className="mt-1.5 text-gray-600 leading-relaxed">{s.text}</p>
                </li>
              ))}
            </ol>

            <div className="mt-10 rounded-[24px] bg-[#f4f6fa] p-6 md:p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
              <p className="text-lg md:text-xl font-medium text-gray-900 max-w-xl">
                Your property goals deserve proper attention. Speak to your
                property dealer in Delhi today.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 flex-none">
                <PillCall />
                <PillWhatsApp />
              </div>
            </div>
          </div>
        </section>

        {/* Frequently Asked Questions */}
        <FAQSection />

        {/* ── Ready to Make Your Property Move? — dark banner ────────── */}
        <section className="bg-white pb-16 md:pb-20">
          <div className="w-11/12 max-w-[88rem] mx-auto relative overflow-hidden rounded-[28px] md:rounded-[36px] bg-[#0b2a5e] text-white grid grid-cols-1 lg:grid-cols-2">
            <div className="relative p-8 md:p-12 lg:p-14 flex flex-col justify-center">
              <h2 className="text-3xl md:text-[42px] font-semibold tracking-tight leading-[1.1]">
                Ready to Make Your Property Move?
              </h2>
              <p className="mt-4 text-blue-50/80 text-lg leading-relaxed max-w-md">
                Whether you want to buy, sell, collaborate, or invest, speak to
                your property dealer in Delhi today.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <PillCall light />
                <PillWhatsApp />
              </div>
            </div>
            <div className="relative h-[260px] lg:h-auto lg:min-h-[380px]">
              <Image
                src={ctaImage}
                alt="J-3/10, DLF Phase II, a builder floor delivered by KPD"
                fill
                sizes="(min-width: 1024px) 42vw, 92vw"
                className="object-cover object-[50%_30%]"
              />
              <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-[#0b2a5e] via-transparent to-transparent" />
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {isPopupOpen && <PopupForm onClose={() => setIsPopupOpen(false)} />}

      {/* Mobile call / WhatsApp bar */}
      <div className="fixed bottom-0 left-0 w-full flex md:hidden z-[9999]">
        <div className="w-1/2 bg-[var(--primary-color)] text-white text-center py-3">
          <a href="tel:+919212717362" className="w-full flex items-center justify-center gap-2">
            <FaPhoneAlt size={18} />
            Call Us
          </a>
        </div>
        <div className="w-1/2 bg-white text-green-500 text-center py-3 border-l border-white">
          <a
            href="https://wa.me/+919212717362"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2"
          >
            <FaWhatsapp size={18} />
            WhatsApp
          </a>
        </div>
      </div>

      <div className="hidden md:block">
        <ContactSidebar />
      </div>
    </div>
  );
}
