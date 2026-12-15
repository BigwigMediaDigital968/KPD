"use client";
import Image, { type StaticImageData } from "next/image";
import { FaWhatsapp } from "react-icons/fa";
import { WHATSAPP_URL } from "./whatsapp";

interface ClosingBannerProps {
  title: string;
  text: string;
  image: StaticImageData;
  imageAlt: string;
  onEnquire: () => void;
}

/** Navy closing banner used at the foot of inner pages. */
export default function ClosingBanner({ title, text, image, imageAlt, onEnquire }: ClosingBannerProps) {
  return (
    <section className="pt-4 pb-16 md:pb-20">
      <div className="w-11/12 max-w-[88rem] mx-auto relative overflow-hidden rounded-[28px] md:rounded-[36px] bg-[#0b2a5e] text-white grid grid-cols-1 lg:grid-cols-2">
        <div className="relative p-8 md:p-12 lg:p-14 flex flex-col justify-center">
          <h2 className="text-[28px] md:text-[42px] tracking-[-0.015em] leading-[1.1]">{title}</h2>
          <p className="mt-4 text-blue-50/80 text-lg leading-relaxed max-w-md">{text}</p>
          <div className="mt-8 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onEnquire}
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
          <Image src={image} alt={imageAlt} fill sizes="(min-width: 1024px) 42vw, 92vw" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b lg:bg-gradient-to-r from-[#0b2a5e] via-transparent to-transparent" />
        </div>
      </div>
    </section>
  );
}
