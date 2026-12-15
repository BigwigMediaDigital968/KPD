"use client";
import React, { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { ArrowRight, MapPin } from "lucide-react";
import Navbar from "../../../components/Nav";
import Footer from "../../../components/Footer";
import ContactSidebar from "../../../components/ContactSidebar";
import PopupForm from "../../../components/PopUpForm";
import CountUp from "../../../components/CountUp";
import { useReveal } from "../../../components/useReveal";

import owner from "../../../assets/owner.png";
import heroImg from "../../../assets/J-3-10_Elevation_View_2nd_Option (1).jpg";
import storyA from "../../../assets/C-829a_Elevation_View (1).jpg";
import storyB from "../../../assets/WhatsApp Image 2025-08-16 at 1.10.32 PM (2).jpeg";
import ctaImage from "../../../assets/b3deed47-828c-4629-b6d5-acf5e4b88dbd.jpeg";
import { WHATSAPP_URL } from "../../../components/whatsapp";

const H2 = "text-[28px] md:text-[42px] tracking-[-0.015em] leading-[1.1] text-gray-900";

// Figures from the existing About copy.
const stats = [
  { value: "24+", label: "Years of industry expertise" },
  { value: "65", label: "Projects completed" },
  { value: "2,000+", label: "Clients served" },
  { value: "3", label: "Offices" },
];

const locations = [
  { place: "Gulabi Bagh, Delhi", text: "Our home since the start. Plot 2, Sanjay Nagar, Gulabi Bagh, Delhi 110007." },
  { place: "Gurugram", text: "Builder floors and homes across DLF Phase II and nearby sectors." },
  { place: "Goa", text: "An emerging market where we help families and investors find the right property." },
];

// Drawn from the founder's statement below.
const values = [
  { title: "Honesty", text: "Straight answers on price, ownership and paperwork, including the difficult ones." },
  { title: "Transparency", text: "Every term explained in simple words before you decide anything." },
  { title: "Commitment", text: "Every client becomes part of our extended family, from first visit to handover." },
  { title: "Dependable guidance", text: "Timely delivery and investments that secure a brighter future." },
];

const PHONE = "+919212717362";

const About: React.FC = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  useReveal(mainRef);

  return (
    <div>
      {/* <!-- Open Graph Meta Tags --> */}
      <meta property="og:title" content="Know More About Khalsa Property Dealers" />
      <meta
        property="og:description"
        content="Trusted real estate consultants in Delhi NCR
offering transparent property solutions, expert guidance, and reliable market insights."
      />
      <meta
        property="og:image"
        content="https://res.cloudinary.com/dyum0r6gf/image/upload/v1770033376/logo_9_pdtnjp.webp"
      />
      <meta property="og:url" content="https://www.khalsapropertydealers.com/about" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Khalsa Property Dealers" />
      <meta property="og:locale" content="en_IN" />

      <title>Know more about Khalsa Property Dealers</title>

      <meta name="title" content="Know more about Khalsa Property Dealers" />
      <meta name="description" content="Trusted Real Estate Consultants in Delhi NCR" />
      <link rel="canonical" href="https://www.khalsapropertydealers.com/about" />

      <Navbar />

      <main ref={mainRef} className="text-gray-900 bg-white">
        {/* ── Page header ─────────────────────────────────────────── */}
        <section className="pt-[124px] md:pt-[136px] pb-8 md:pb-12">
          <div className="w-11/12 max-w-[88rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
            <div className="lg:col-span-6 lg:pb-6">
              <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
                <Link href="/" className="hover:text-[var(--primary-color)]">Home</Link>
                <span className="mx-2" aria-hidden="true">/</span>
                <span className="text-gray-900">About Us</span>
              </nav>
              <h1 className="hero-rise mt-5 text-[38px] md:text-6xl tracking-[-0.015em] leading-[1.05] text-gray-900">
                About Khalsa Property Dealers
              </h1>
              <p
                className="hero-rise mt-5 text-lg text-gray-600 leading-relaxed max-w-xl"
                style={{ "--i": 1 } as React.CSSProperties}
              >
                A trusted name in Delhi&rsquo;s real estate market, delivering
                homes that combine value, vision, and reliability.
              </p>
              <div
                className="hero-rise mt-8 flex flex-col sm:flex-row gap-3"
                style={{ "--i": 2 } as React.CSSProperties}
              >
                <button
                  type="button"
                  onClick={() => setIsPopupOpen(true)}
                  className="group inline-flex items-center justify-center gap-2 bg-[#0b2a5e] text-white font-semibold px-7 py-3.5 rounded-full hover:bg-[var(--primary-color)] transition"
                >
                  Enquire Now
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </button>
                <a
                  href={`tel:${PHONE}`}
                  className="inline-flex items-center justify-center gap-2 font-semibold px-7 py-3.5 rounded-full ring-1 ring-gray-200 hover:bg-gray-50 transition"
                >
                  <FaPhoneAlt size={14} /> +91 92127 17362
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 relative h-[280px] md:h-[460px] overflow-hidden rounded-[28px] md:rounded-[36px] bg-gray-100">
              <Image
                src={heroImg}
                alt="J-3/10, DLF Phase II, a builder floor delivered by KPD"
                fill
                priority
                sizes="(min-width: 1024px) 46vw, 92vw"
                className="object-cover object-[50%_30%]"
              />
            </div>
          </div>
        </section>

        {/* ── Figures ─────────────────────────────────────────────── */}
        <section className="pb-12 md:pb-16">
          <div className="w-11/12 max-w-[88rem] mx-auto">
            <h2 className="sr-only">KPD in numbers</h2>
            <dl className="rounded-[24px] bg-[#f4f6fa] px-6 py-8 md:px-12 md:py-10 grid grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-4xl md:text-5xl font-semibold tracking-[-0.015em] text-[#0b2a5e]">
                    <CountUp value={s.value} />
                  </dd>
                  <dd className="mt-2 text-sm md:text-base text-gray-600">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ── Who we are ──────────────────────────────────────────── */}
        <section className="py-12 md:py-16">
          <div className="w-11/12 max-w-[88rem] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h2 className={H2}>Who We Are</h2>
              <p className="mt-6 text-gray-700 leading-relaxed">
                Khalsa Property Dealers has been a trusted name in Delhi&rsquo;s
                Real Estate market since 2008, delivering homes that combine
                value, vision, and reliability. With 24+ years of industry
                expertise and a strong presence through 3 offices, we have
                completed 65 successful projects and proudly served more than
                2,000 clients.
              </p>
              <p className="mt-4 text-gray-700 leading-relaxed">
                From Gulabi Bagh, Delhi, to emerging markets in Goa and Gurugram,
                we continue to expand our footprint while helping families and
                investors discover properties that truly match their goals.
              </p>
              <p className="mt-8 text-xl md:text-[26px] leading-snug text-gray-900 font-[family-name:var(--font-noto-serif)]">
                For us, real estate is not just about property dealing. It&rsquo;s
                about creating meaningful spaces and high-value investment
                opportunities that deliver maximum returns in minimum time.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-[260px] md:h-[440px] overflow-hidden rounded-[24px] bg-gray-100">
                <Image
                  src={storyA}
                  alt="C-829a, a builder floor elevation by KPD"
                  fill
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="relative h-[260px] md:h-[440px] mt-10 md:mt-16 overflow-hidden rounded-[24px] bg-gray-100">
                <Image
                  src={storyB}
                  alt="Living room in a home sold through KPD"
                  fill
                  sizes="(min-width: 1024px) 22vw, 45vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        {/* ── Where we work ───────────────────────────────────────── */}
        <section className="py-12 md:py-16 bg-[#f4f6fa]">
          <div className="w-11/12 max-w-[88rem] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12">
              <div className="lg:col-span-4">
                <h2 className={H2}>Where We Work</h2>
                <p className="mt-4 text-gray-600 leading-relaxed">
                  Three offices, one team, and the same honest approach in every
                  market we serve.
                </p>
              </div>
              <ul className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-4">
                {locations.map((l) => (
                  <li key={l.place} className="rounded-[20px] bg-white p-6">
                    <MapPin size={20} className="text-[var(--primary-color)]" aria-hidden="true" />
                    <h3 className="mt-4 text-xl text-gray-900">{l.place}</h3>
                    <p className="mt-2 text-sm text-gray-600 leading-relaxed">{l.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ── Our founder ─────────────────────────────────────────── */}
        <section className="py-12 md:py-20">
          <div className="w-11/12 max-w-[88rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            <div className="lg:col-span-4">
              <div className="relative aspect-[4/5] max-w-[300px] md:max-w-[340px] overflow-hidden rounded-[28px] bg-gray-100">
                <Image
                  src={owner}
                  alt="Mr. Amandeep Singh, Founder of Khalsa Property Dealers"
                  fill
                  sizes="340px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            <figure className="lg:col-span-8">
              <h2 className={H2}>Our Founder</h2>
              <blockquote className="mt-6 text-lg md:text-[22px] leading-relaxed text-gray-800">
                <p>
                  &ldquo;At Khalsa Property Dealers, my vision has always been
                  simple: to bring honesty, transparency, and commitment back
                  into real estate. Since the day we began, I&rsquo;ve believed
                  that a home is more than four walls. It&rsquo;s a foundation
                  for dreams, memories, and financial growth.
                </p>
                <p className="mt-4">
                  Every client who walks through our doors becomes a part of our
                  extended family, and their trust drives us to deliver nothing
                  but the best. As we continue to grow across India, our promise
                  remains unchanged: to provide dependable guidance, timely
                  delivery, and investments that secure a brighter future for
                  you and your family.&rdquo;
                </p>
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4">
                <span className="h-px w-10 bg-[var(--secondary-color)]" aria-hidden="true" />
                <span>
                  <span className="block text-lg font-semibold text-gray-900">Mr. Amandeep Singh</span>
                  <span className="block text-sm text-gray-500">Founder, Khalsa Property Dealers</span>
                </span>
              </figcaption>
            </figure>
          </div>
        </section>

        {/* ── What we stand for ───────────────────────────────────── */}
        <section className="pb-12 md:pb-16">
          <div className="w-11/12 max-w-[88rem] mx-auto">
            <h2 className={H2}>What We Stand For</h2>
            <ul className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
              {values.map((v) => (
                <li key={v.title} className="pt-5 border-t-2 border-gray-100 relative">
                  <span className="absolute -top-[2px] left-0 h-[2px] w-12 bg-[var(--primary-color)]" aria-hidden="true" />
                  <h3 className="text-xl text-gray-900">{v.title}</h3>
                  <p className="mt-2 text-gray-600 leading-relaxed">{v.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Closing banner ──────────────────────────────────────── */}
        <section className="pt-4 pb-16 md:pb-20">
          <div className="w-11/12 max-w-[88rem] mx-auto relative overflow-hidden rounded-[28px] md:rounded-[36px] bg-[#0b2a5e] text-white grid grid-cols-1 lg:grid-cols-2">
            <div className="relative p-8 md:p-12 lg:p-14 flex flex-col justify-center">
              <h2 className="text-[28px] md:text-[42px] tracking-[-0.015em] leading-[1.1]">
                Ready to Start Your Dream Project?
              </h2>
              <p className="mt-4 text-blue-50/80 text-lg leading-relaxed max-w-md">
                Let&rsquo;s bring your vision to life with our expert team. Get in
                touch today and take the first step toward your future.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={() => setIsPopupOpen(true)}
                  className="inline-flex items-center justify-center gap-2 bg-white text-[#0b2a5e] font-semibold px-6 py-3.5 rounded-full hover:bg-blue-50 transition"
                >
                  Enquire Now
                </button>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 font-semibold px-6 py-3.5 rounded-full bg-[#25D366] text-white hover:bg-[#1ebe5b] transition"
                >
                  <FaWhatsapp size={18} /> WhatsApp Us
                </a>
              </div>
            </div>
            <div className="relative h-[240px] lg:h-auto lg:min-h-[360px]">
              <Image
                src={ctaImage}
                alt="Bright hallway in a finished KPD home"
                fill
                sizes="(min-width: 1024px) 42vw, 92vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-[#0b2a5e] via-transparent to-transparent" />
            </div>
          </div>
        </section>
      </main>

      {isPopupOpen && <PopupForm onClose={() => setIsPopupOpen(false)} />}
      <Footer />

      <div className="fixed bottom-0 left-0 w-full flex md:hidden z-[9999]">
        <div className="w-1/2 bg-[var(--primary-color)] text-white text-center py-3">
          <a href={`tel:${PHONE}`} className="w-full flex items-center justify-center gap-2">
            <FaPhoneAlt size={18} />
            Call Us
          </a>
        </div>
        <div className="w-1/2 bg-white text-green-500 text-center py-3 border-l border-white">
          <a
            href={WHATSAPP_URL}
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
};

export default About;
