"use client";
import React from "react";
import { FaPhoneAlt } from "react-icons/fa";
import { ArrowRight } from "lucide-react";

interface HeroProps {
  onEnquire?: () => void;
}

/** Home hero: a rounded navy banner over KPD's own film. */
const Hero: React.FC<HeroProps> = ({ onEnquire }) => {
  return (
    <section className="pt-[112px] pb-4 bg-white">
      <div className="w-11/12 max-w-[88rem] mx-auto">
        <div className="relative overflow-hidden rounded-[28px] md:rounded-[36px] bg-[#0b2a5e] h-[560px] md:h-[520px] hero-open">
          <video
            autoPlay
            loop
            muted
            playsInline
            aria-hidden="true"
            className="absolute inset-0 w-full h-full object-cover hero-drift"
          >
            <source src="/hero.mp4" type="video/mp4" />
          </video>
          {/* Navy wash so the text reads; the film stays clear on the right */}
          <div className="absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r from-[#0b2a5e] via-[#0b2a5e]/85 md:via-[#0b2a5e]/70 to-[#0b2a5e]/10" />

          <div className="relative h-full flex flex-col justify-end md:justify-center p-7 md:p-14 lg:p-16 max-w-3xl text-white">
            <p className="hero-rise text-sm md:text-base text-blue-100/90" style={{ "--i": 0 } as React.CSSProperties}>
              Khalsa Property Dealers · 24+ years in Delhi &amp; Gurgaon
            </p>
            <h1 style={{ "--i": 1 } as React.CSSProperties} className="hero-rise mt-4 text-[30px] md:text-4xl lg:text-[50px] font-semibold tracking-tight leading-[1.05]">
              Find Your Perfect Space with a Trusted Property Dealer in Delhi
            </h1>
            <p style={{ "--i": 2 } as React.CSSProperties} className="hero-rise mt-5 text-base md:text-lg text-blue-50/85 leading-relaxed max-w-xl">
              Khalsa Property Dealers (KPD) is a property dealer in Delhi and
              real estate consultant in Delhi for homes, shops, and offices.
              Tell us your needs and budget, and we will help you buy, sell, or
              collaborate with confidence.
            </p>
            <div style={{ "--i": 3 } as React.CSSProperties} className="hero-rise mt-8 flex flex-col sm:flex-row gap-3">
              <a
                href="tel:+919212717362"
                className="inline-flex items-center justify-center gap-2 bg-white text-[#0b2a5e] font-semibold px-7 py-3.5 rounded-full hover:bg-blue-50 transition"
              >
                <FaPhoneAlt size={14} /> Call Now
              </a>
              <button
                type="button"
                onClick={onEnquire}
                className="group inline-flex items-center justify-center gap-2 text-white font-semibold px-7 py-3.5 rounded-full ring-1 ring-white/40 hover:bg-white/10 transition"
              >
                Fill the Enquiry Form
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
