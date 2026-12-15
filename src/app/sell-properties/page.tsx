"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone, Mail, ArrowDown, Check } from "lucide-react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";

import Footer from "../../../components/Footer";
import Navbar from "../../../components/Nav";
import PopupForm from "../../../components/PopUpForm";
import SellForm from "../../../components/SellForm";
import ContactSidebar from "../../../components/ContactSidebar";
import ClosingBanner from "../../../components/ClosingBanner";
import MobileContactBar from "../../../components/MobileContactBar";
import { useReveal } from "../../../components/useReveal";
import banner from "../../../assets/sell.jpg";
import ctaImage from "../../../assets/J-3-10_Elevation_View_2nd_Option (1).jpg";

const H2 = "text-[28px] md:text-[42px] tracking-[-0.015em] leading-[1.1] text-gray-900";

const steps = [
  {
    title: "Share your details",
    text: "Fill out our form or call us directly to provide basic information about your property.",
  },
  {
    title: "Property evaluation",
    text: "Our experts will evaluate your property and suggest the best market price.",
  },
  {
    title: "Close the deal",
    text: "We connect you with genuine buyers and ensure a hassle-free closing process.",
  },
];

const reasons = [
  { title: "Trusted network", text: "Access to genuine buyers and investors." },
  { title: "Best market price", text: "Get an accurate valuation and maximum returns." },
  { title: "Hassle-free process", text: "We handle the legal and documentation work." },
];

function Sell() {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const formRef = useRef<HTMLElement | null>(null);
  const mainRef = useRef<HTMLElement>(null);
  useReveal(mainRef);

  const toForm = () => formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div>
      {/* <!-- Open Graph Meta Tags --> */}
      <meta property="og:title" content="Sell Your Property Quickly at Best Price in Delhi NCR" />
      <meta
        property="og:description"
        content="Sell your property faster at the right market value
with expert assistance. We connect you with verified buyers for smooth transactions."
      />
      <meta
        property="og:image"
        content="https://res.cloudinary.com/dyum0r6gf/image/upload/v1770033376/logo_9_pdtnjp.webp"
      />
      <meta property="og:url" content="https://www.khalsapropertydealers.com/sell-properties" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Khalsa Property Dealers" />
      <meta property="og:locale" content="en_IN" />

      <title>Sell Your Property Quickly at Best Price in Delhi NCR</title>

      <meta name="title" content="Sell Your Property Quickly at Best Price in Delhi NCR" />
      <meta
        name="description"
        content="Get expert help to sell your property faster and at the right market value. We connect you with verified buyers for a smooth and secure transaction."
      />
      <link rel="canonical" href="https://www.khalsapropertydealers.com/sell-properties" />

      <Navbar />

      <main ref={mainRef} className="bg-white text-gray-900">
        {/* ── Page header ─────────────────────────────────────────── */}
        <section className="pt-[124px] md:pt-[136px] pb-10 md:pb-14">
          <div className="w-11/12 max-w-[88rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
                <Link href="/" className="hover:text-[var(--primary-color)]">Home</Link>
                <span className="mx-2" aria-hidden="true">/</span>
                <span className="text-gray-900">Sell Property</span>
              </nav>
              <h1 className="hero-rise mt-5 text-[36px] md:text-[56px] tracking-[-0.015em] leading-[1.05]">
                Get the Best Value for Your Property
              </h1>
              <p
                className="hero-rise mt-5 text-lg text-gray-600 leading-relaxed max-w-xl"
                style={{ "--i": 1 } as React.CSSProperties}
              >
                Partner with us to sell faster, smarter, and at the right price.
                Our expert team ensures maximum exposure and trusted buyers.
              </p>
              <div
                className="hero-rise mt-8 flex flex-col sm:flex-row gap-3"
                style={{ "--i": 2 } as React.CSSProperties}
              >
                <button
                  type="button"
                  onClick={toForm}
                  className="group inline-flex items-center justify-center gap-2 bg-[#0b2a5e] text-white font-semibold px-7 py-3.5 rounded-full hover:bg-[var(--primary-color)] transition"
                >
                  List Your Property
                  <ArrowDown size={16} className="transition-transform group-hover:translate-y-0.5" />
                </button>
                <a
                  href="tel:+919212717362"
                  className="inline-flex items-center justify-center gap-2 font-semibold px-7 py-3.5 rounded-full ring-1 ring-gray-200 hover:bg-gray-50 transition"
                >
                  <FaPhoneAlt size={14} /> +91 92127 17362
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative h-[280px] md:h-[440px] overflow-hidden rounded-[28px] md:rounded-[36px] bg-gray-100">
              <Image
                src={banner}
                alt="A home ready to sell"
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 92vw"
                className="object-cover"
              />
            </div>
          </div>
        </section>

        {/* ── Selling process ─────────────────────────────────────── */}
        <section className="py-10 md:py-14 bg-[#f4f6fa]">
          <div className="w-11/12 max-w-[88rem] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
              <div className="lg:col-span-4">
                <h2 className={H2}>Our Selling Process</h2>
                <p className="mt-4 text-gray-600 leading-relaxed">
                  Three simple steps from your first call to the final handover.
                </p>
              </div>
              <ol className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                {steps.map((s, i) => (
                  <li key={s.title} className="rounded-[20px] bg-white p-6">
                    <span className="w-10 h-10 rounded-full bg-[#eef3fb] text-[#0b2a5e] font-semibold flex items-center justify-center" aria-hidden="true">
                      {i + 1}
                    </span>
                    <h3 className="mt-4 text-xl text-gray-900">{s.title}</h3>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* ── Why sell with us ────────────────────────────────────── */}
        <section className="py-12 md:py-16">
          <div className="w-11/12 max-w-[88rem] mx-auto">
            <h2 className={H2}>Why Sell With Us?</h2>
            <ul className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-x-8 gap-y-6">
              {reasons.map((r) => (
                <li key={r.title} className="flex gap-4">
                  <span className="flex-none mt-1 w-8 h-8 rounded-full bg-[#0b2a5e] text-white flex items-center justify-center" aria-hidden="true">
                    <Check size={16} />
                  </span>
                  <div>
                    <h3 className="text-xl text-gray-900">{r.title}</h3>
                    <p className="mt-1.5 text-gray-600 leading-relaxed">{r.text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── List your property (form) ───────────────────────────── */}
        <section ref={formRef} className="pb-12 md:pb-16 scroll-mt-28">
          <div className="w-11/12 max-w-[88rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            <div className="lg:col-span-4">
              <h2 className={H2}>List Your Property</h2>
              <p className="mt-4 text-gray-600 leading-relaxed">
                Want to sell your property quickly and easily? Fill out the form
                or contact us directly.
              </p>
              <ul className="mt-8 space-y-3">
                <li>
                  <a href="tel:+919212717362" className="group flex items-center gap-3 font-semibold text-gray-900">
                    <span className="w-11 h-11 rounded-full bg-[#eef3fb] text-[#0b2a5e] flex items-center justify-center group-hover:bg-[#0b2a5e] group-hover:text-white transition">
                      <Phone size={18} aria-hidden="true" />
                    </span>
                    +91 92127 17362
                  </a>
                </li>
                <li>
                  <a href="mailto:info@khalsaproperty.in" className="group flex items-center gap-3 font-semibold text-gray-900">
                    <span className="w-11 h-11 rounded-full bg-[#eef3fb] text-[#0b2a5e] flex items-center justify-center group-hover:bg-[#0b2a5e] group-hover:text-white transition">
                      <Mail size={18} aria-hidden="true" />
                    </span>
                    info@khalsaproperty.in
                  </a>
                </li>
                <li>
                  <a
                    href="https://wa.me/919212717362?text=Hi%2C%20I%20want%20to%20sell%20my%20property."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-3 font-semibold text-gray-900"
                  >
                    <span className="w-11 h-11 rounded-full bg-[#e9f9ef] text-[#1ebe5b] flex items-center justify-center group-hover:bg-[#25D366] group-hover:text-white transition">
                      <FaWhatsapp size={18} aria-hidden="true" />
                    </span>
                    WhatsApp us
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-8 rounded-[28px] ring-1 ring-gray-100 bg-white p-6 md:p-10">
              <SellForm />
            </div>
          </div>
        </section>

        <ClosingBanner
          title="Ready to Start Your Dream Project?"
          text="Let’s bring your vision to life with our expert team. Get in touch today and take the first step toward your future."
          image={ctaImage}
          imageAlt="J-3/10, DLF Phase II, a builder floor delivered by KPD"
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

export default Sell;
