import Link from "next/link";
import { Mail, Phone, MapPin, Clock, ArrowUpRight } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";

import Footer from "../../../components/Footer";
import Navbar from "../../../components/Nav";
import ContactSidebar from "../../../components/ContactSidebar";
import MobileContactBar from "../../../components/MobileContactBar";
import ContactForm from "../../../components/ContactForm";
import { WHATSAPP_URL } from "../../../components/whatsapp";

const offices = [
  {
    label: "Head Office",
    city: "Delhi",
    address: "Plot # 2, Sanjay Nagar, Gulabi Bagh, Delhi-110007, India",
  },
  {
    label: "Branch Office",
    city: "Gurugram",
    address: "26 JCM DLF Phase-2 Gurugram - 122008, India",
  },
  {
    label: "Branch Office",
    city: "Goa",
    address: "Office No FF-15, 5th Floor, Prabhu Chambers, Mapusa Bardez Goa - 403507, India",
  },
];

const directions = (address: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;

export default function ContactPage() {
  return (
    <div className="bg-white min-h-screen text-gray-900">
      {/* <!-- Open Graph Meta Tags --> */}
      <meta
        property="og:title"
        content="Contact Khalsa Property Dealers | Real Estate Experts in
Delhi NCR"
      />
      <meta
        property="og:description"
        content="Get in touch with Khalsa Property Dealers for
expert guidance on buying or selling properties in Delhi. Trusted advice and transparent
support."
      />
      <meta
        property="og:image"
        content="https://res.cloudinary.com/dyum0r6gf/image/upload/v1770033376/logo_9_pdtnjp.webp"
      />
      <meta property="og:url" content="https://www.khalsapropertydealers.com/contact" />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Khalsa Property Dealers" />
      <meta property="og:locale" content="en_IN" />

      <title>Contact Khalsa Property Dealers | Real Estate Experts in Delhi NCR</title>

      <meta
        name="title"
        content="Contact Khalsa Property Dealers | Real Estate Experts in Delhi NCR"
      />
      <meta
        name="description"
        content="Get in touch with Khalsa Property Dealers for expert guidance on buying or selling properties in Delhi. Reach out today for transparent advice and trusted real estate support."
      />
      <link rel="canonical" href="https://www.khalsapropertydealers.com/contact" />
      <Navbar />

      <main>
        {/* ── Page header + ways to reach us ──────────────────────── */}
        <section className="pt-[124px] md:pt-[136px] pb-10 md:pb-14">
          <div className="w-11/12 max-w-[88rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-6">
              <nav aria-label="Breadcrumb" className="text-sm text-gray-500">
                <Link href="/" className="hover:text-[var(--primary-color)]">Home</Link>
                <span className="mx-2" aria-hidden="true">/</span>
                <span className="text-gray-900">Contact Us</span>
              </nav>
              <h1 className="hero-rise mt-5 text-[38px] md:text-6xl tracking-[-0.015em] leading-[1.05]">
                Get in Touch
              </h1>
              <p className="hero-rise mt-4 text-lg text-gray-600 leading-relaxed" style={{ "--i": 1 } as React.CSSProperties}>
                Please contact us via phone or email below or visit us at our
                office.
              </p>
              <p
                className="hero-rise mt-5 inline-flex items-center gap-2 text-sm font-medium text-gray-700 rounded-full bg-[#f4f6fa] px-4 py-2"
                style={{ "--i": 2 } as React.CSSProperties}
              >
                <Clock size={15} className="text-[var(--primary-color)]" aria-hidden="true" />
                Monday to Saturday, 10:00 am – 7:45 pm
              </p>
            <ul className="hero-rise mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3" style={{ "--i": 3 } as React.CSSProperties}>
              <li>
                <a
                  href="tel:+919212717362"
                  className="group flex h-full flex-col justify-between gap-6 rounded-[20px] bg-[#0b2a5e] p-6 text-white hover:bg-[#14469d] transition"
                >
                  <span className="flex items-center justify-between">
                    <span className="w-11 h-11 rounded-full bg-white/15 flex items-center justify-center">
                      <Phone size={18} aria-hidden="true" />
                    </span>
                    <ArrowUpRight size={18} className="opacity-60 transition group-hover:opacity-100" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm text-blue-100/80">Call us</span>
                    <span className="block mt-1 text-lg font-semibold">+91 92127 17362</span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex h-full flex-col justify-between gap-6 rounded-[20px] bg-[#25D366] p-6 text-white hover:bg-[#1ebe5b] transition"
                >
                  <span className="flex items-center justify-between">
                    <span className="w-11 h-11 rounded-full bg-white/20 flex items-center justify-center">
                      <FaWhatsapp size={20} aria-hidden="true" />
                    </span>
                    <ArrowUpRight size={18} className="opacity-70 transition group-hover:opacity-100" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm text-white/85">WhatsApp</span>
                    <span className="block mt-1 text-lg font-semibold">+91 92127 17362</span>
                  </span>
                </a>
              </li>
              <li className="sm:col-span-2">
                <a
                  href="mailto:info@khalsaproperty.in"
                  className="group flex h-full flex-col justify-between gap-6 rounded-[20px] bg-[#f4f6fa] p-6 text-gray-900 hover:bg-[#eef3fb] transition"
                >
                  <span className="flex items-center justify-between">
                    <span className="w-11 h-11 rounded-full bg-white text-[#0b2a5e] flex items-center justify-center">
                      <Mail size={18} aria-hidden="true" />
                    </span>
                    <ArrowUpRight size={18} className="text-[#0b2a5e] opacity-50 transition group-hover:opacity-100" aria-hidden="true" />
                  </span>
                  <span>
                    <span className="block text-sm text-gray-500">Email</span>
                    <span className="block mt-1 text-lg font-semibold ">info@khalsaproperty.in</span>
                  </span>
                </a>
              </li>
            </ul>
            </div>

            <div className="lg:col-span-6 rounded-[28px] bg-white ring-1 ring-gray-100 shadow-[0_24px_48px_-24px_rgba(11,42,94,0.18)] p-6 md:p-10">
              <h2 className="text-[26px] md:text-[34px] tracking-[-0.015em] leading-[1.1]">Send Us a Message</h2>
              <p className="mt-2 mb-6 text-gray-600">Tell us what you are looking for and we will call you back.</p>
              <ContactForm />
            </div>
          </div>
        </section>

        {/* ── Offices ─────────────────────────────────────────────── */}
        <section className="pb-10 md:pb-14">
          <div className="w-11/12 max-w-[88rem] mx-auto">
            <h2 className="text-[28px] md:text-[42px] tracking-[-0.015em] leading-[1.1]">Our Offices</h2>
            <ul className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
              {offices.map((o) => (
                <li key={o.city} className="flex flex-col rounded-[24px] bg-[#f4f6fa] p-6 md:p-7">
                  <span className="text-sm font-semibold text-[var(--primary-color)]">{o.label}</span>
                  <h3 className="mt-2 text-2xl text-gray-900">{o.city}</h3>
                  <p className="mt-3 flex gap-2 text-gray-600 leading-relaxed">
                    <MapPin size={18} className="flex-none mt-0.5 text-gray-400" aria-hidden="true" />
                    {o.address}
                  </p>
                  <a
                    href={directions(o.address)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-6 self-start inline-flex items-center gap-1.5 text-sm font-semibold text-[#0b2a5e] rounded-full bg-white px-4 py-2 hover:bg-[#0b2a5e] hover:text-white transition"
                  >
                    Get directions
                    <ArrowUpRight size={15} aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ── Map ─────────────────────────────────────────────────── */}
        <section className="pb-16 md:pb-20">
          <div className="w-11/12 max-w-[88rem] mx-auto h-[360px] md:h-[440px] overflow-hidden rounded-[28px] bg-gray-100">
            <iframe
              title="Map of Khalsa Property Dealers head office, Gulabi Bagh, Delhi"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3500.456367506469!2d77.18617288098022!3d28.675992012833134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d0278ebc00fbb%3A0x64f8a1ecc1a04cb6!2sKhalsa%20Property%20Dealer!5e0!3m2!1sen!2sin!4v1748007332649!5m2!1sen!2sin"
              width="100%"
              height="100%"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full border-0"
            ></iframe>
          </div>
        </section>
      </main>

      <Footer />
      <MobileContactBar />
      <div className="hidden md:block">
        <ContactSidebar />
      </div>
    </div>
  );
}
