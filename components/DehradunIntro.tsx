"use client";
import Image from "next/image";
import { ArrowRight, MapPin, Home, KeyRound, Handshake } from "lucide-react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import hillsImg from "../assets/stock/dehradun-hills.jpg";
import sunsetImg from "../assets/stock/dehradun.jpg";
import { whatsappLink } from "./whatsapp";

const DEHRADUN_WHATSAPP = whatsappLink(
  "Hi Khalsa Property Dealers. I'd like to know which properties are available in Dehradun. Please get in touch."
);
const services = [
  { icon: Home, title: "Buy in Dehradun", text: "Homes, plots and builder floors shortlisted to your budget and area." },
  { icon: KeyRound, title: "Sell your property", text: "List your Dehradun property with a team buyers already trust." },
  { icon: Handshake, title: "Build and collaborate", text: "The same builder-floor experience we bring to Delhi and Gurugram." },
];

/** KPD presence in Dehradun: intro and services on the left, tall photo with availability actions on the right. */
export default function DehradunIntro({ onEnquire }: { onEnquire: () => void }) {
  return (
    <section className="py-12 md:py-16 bg-white" aria-labelledby="dehradun-intro-heading">
      <div className="w-11/12 max-w-[88rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-stretch">
        {/* Left: intro, services, location */}
        <div className="lg:col-span-7 flex flex-col">
          <span className="self-start inline-flex items-center gap-2 rounded-full bg-[#0b2a5e] text-white text-xs font-semibold uppercase tracking-wider px-3 py-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" /> Now in Dehradun
          </span>

          <h2
            id="dehradun-intro-heading"
            className="mt-5 text-[34px] sm:text-5xl lg:text-[56px] font-semibold tracking-[-0.025em] leading-[1.08] text-gray-900"
          >
            KPD Presence in{" "}
            <span className="whitespace-nowrap">
              Dehradun
              <span
                className="relative inline-block align-middle ml-3 md:ml-4 w-[92px] h-[40px] sm:w-[120px] sm:h-[52px] lg:w-[140px] lg:h-[58px] overflow-hidden rounded-full -translate-y-[0.08em] group/pill"
                aria-hidden="true"
              >
                <Image src={sunsetImg} alt="" fill sizes="140px" className="object-cover object-[45%_60%] transition-transform duration-700 ease-out motion-safe:group-hover/pill:scale-110" />
              </span>
            </span>
          </h2>

          <p className="mt-5 max-w-2xl text-gray-600 leading-relaxed">
            After years of helping families buy, sell and build across Delhi and
            Gurugram, Khalsa Property Dealers is now in Dehradun. Whether you
            want a home in the hills, a second home or an investment, you get
            the same honest advice and the same team.
          </p>

          <ul className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {services.map(({ icon: Icon, title, text }) => (
              <li key={title} className="rounded-2xl bg-[#f4f6fa] p-5">
                <span className="w-10 h-10 rounded-full bg-white text-[#0b2a5e] flex items-center justify-center">
                  <Icon size={18} />
                </span>
                <h3 className="mt-4 font-semibold text-gray-900">{title}</h3>
                <p className="mt-1.5 text-sm text-gray-600 leading-relaxed">{text}</p>
              </li>
            ))}
          </ul>

          <div className="mt-8 lg:mt-auto lg:pt-8">
            <div className="flex items-center justify-between gap-4 rounded-full bg-[#f4f6fa] pl-6 pr-3 py-3">
              <p className="flex items-center gap-2 font-semibold text-gray-900">
                <MapPin size={16} className="text-[#0b2a5e]" aria-hidden="true" /> Dehradun, Uttarakhand
              </p>
              <button
                type="button"
                onClick={onEnquire}
                className="group flex-none inline-flex items-center gap-1.5 rounded-full bg-[#0b2a5e] text-white text-sm font-semibold px-5 py-2.5 hover:bg-[#0a2450] transition"
              >
                Enquire
                <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Right: tall photo with actions */}
        <div className="lg:col-span-5">
          <div className="group relative h-[520px] md:h-[600px] overflow-hidden rounded-[28px] bg-gray-200 [transform:translateZ(0)]">
            <Image
              src={hillsImg}
              alt="Green hills above Dehradun with homes along the slopes"
              fill
              sizes="(min-width: 1024px) 36vw, 92vw"
              className="object-cover object-center transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-safe:group-hover:scale-[1.06]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" aria-hidden="true" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />

            <div className="absolute inset-x-0 bottom-0 p-5 md:p-7 text-white">
              <h3 className="text-2xl md:text-[28px] font-medium tracking-[-0.01em]">Ask for availability</h3>
              <div className="mt-4 grid grid-cols-2 gap-3">
                <a
                  href="tel:+919212717362"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-white text-gray-900 text-sm font-semibold px-4 py-3 hover:bg-gray-100 transition"
                >
                  <FaPhoneAlt size={12} /> Call us
                </a>
                <a
                  href={DEHRADUN_WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] text-white text-sm font-semibold px-4 py-3 hover:bg-[#1ebe5a] transition"
                >
                  <FaWhatsapp size={16} /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
