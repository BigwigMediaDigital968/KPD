"use client";
import React, { useState } from "react";
import Image, { StaticImageData } from "next/image";
import { MapPin, ArrowRight } from "lucide-react";
import PopupForm from "./PopUpForm";
import img1 from "../assets/akashha.jpeg";
import img2 from "../assets/sushant lok.jpg";

interface Featured {
  img: StaticImageData;
  name: string;
  location: string;
  // Fill these in from the brief: "[Property type, size and price]".
  details?: string;
}

const featured: Featured[] = [
  { img: img1, name: "Akashha", location: "Gulabi Bagh, Delhi" },
  { img: img2, name: "B Block, Sushant Lok", location: "Gurugram" },
];

/** A photo framed to its own proportions, so nothing is cropped. */
function Photo({ p, className = "" }: { p: Featured; className?: string }) {
  return (
    <div
      className={`relative overflow-hidden rounded-[28px] bg-gray-100 aspect-[var(--ar)] ${className}`}
      style={{ ["--ar" as string]: `${p.img.width} / ${p.img.height}` }}
    >
      <Image
        src={p.img}
        alt={`${p.name}, ${p.location}`}
        fill
        sizes="(min-width: 1024px) 340px, 45vw"
        className="object-cover"
      />
    </div>
  );
}

const LatestLaunches: React.FC = () => {
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const [a, b] = featured;

  return (
    <section className="py-10 md:py-16 bg-white">
      <div className="w-11/12 max-w-[88rem] mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-[auto_1fr_auto] gap-4 lg:gap-12 items-start">
          {/* Left photo */}
          <Photo p={a} className="w-full lg:w-auto lg:h-[440px] justify-self-start" />

          {/* Centre statement */}
          <div className="col-span-2 lg:col-span-1 order-last lg:order-none text-center lg:self-center mt-4 lg:mt-0 max-w-xl mx-auto">
            <h2 className="text-3xl md:text-[42px] font-semibold tracking-[-0.015em] leading-[1.1] text-gray-900">
              Featured Flats, Plots and Shops
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              Explore selected properties from our current listings. Contact our
              property dealer in Delhi to confirm price and availability.
            </p>

            <ul className="mt-5 md:mt-7 grid grid-cols-2 gap-3 text-left">
              {featured.map((p) => (
                <li key={p.name} className="rounded-2xl bg-gray-50 p-4">
                  <h3 className="font-semibold text-gray-900 leading-snug">{p.name}</h3>
                  <p className="mt-1 flex items-center gap-1 text-sm text-gray-500">
                    <MapPin size={14} className="flex-none" /> {p.location}
                  </p>
                  <p className="mt-2 text-xs text-gray-500">
                    {p.details ?? "Ask for type, size and price"}
                  </p>
                </li>
              ))}
            </ul>

            <button
              type="button"
              onClick={() => setIsPopupOpen(true)}
              className="group mt-5 md:mt-7 inline-flex items-center gap-2 bg-[#0b2a5e] text-white font-semibold px-7 py-3.5 rounded-full hover:bg-[var(--primary-color)] transition"
            >
              Enquire Now
              <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          {/* Right photo, set lower for rhythm */}
          <Photo p={b} className="w-full lg:w-auto lg:h-[440px] justify-self-end lg:mt-16" />
        </div>
      </div>

      {isPopupOpen && <PopupForm onClose={() => setIsPopupOpen(false)} />}
    </section>
  );
};

export default LatestLaunches;
