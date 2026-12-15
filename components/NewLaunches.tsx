"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { MapPin, ArrowRight, ArrowUpRight } from "lucide-react";
import { FaPhoneAlt } from "react-icons/fa";

interface Listing {
  _id: string;
  title: string;
  type?: string;
  location?: string;
  price?: number | null;
  images?: string[];
}

function formatPrice(p?: number | null) {
  if (!p) return "Price on request";
  if (p >= 1e7) return `₹ ${(p / 1e7).toLocaleString("en-IN", { maximumFractionDigits: 2 })} Cr`;
  if (p >= 1e5) return `₹ ${(p / 1e5).toLocaleString("en-IN", { maximumFractionDigits: 1 })} Lakh`;
  return `₹ ${p.toLocaleString("en-IN")}`;
}

/** New Property Launches in Delhi — the latest listings from the KPD admin. */
export default function NewLaunches({ onEnquire }: { onEnquire: () => void }) {
  const [items, setItems] = useState<Listing[] | null>(null);

  useEffect(() => {
    let alive = true;
    fetch(`${process.env.NEXT_PUBLIC_API_BASE}/property`)
      .then((r) => (r.ok ? r.json() : []))
      .then((data: Listing[]) => {
        if (alive) setItems(Array.isArray(data) ? [...data].reverse().slice(0, 3) : []);
      })
      .catch(() => alive && setItems([]));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <section className="py-6 md:py-8 bg-white">
      <div className="w-11/12 max-w-[88rem] mx-auto">
        <div className="relative overflow-hidden rounded-[28px] md:rounded-[36px] bg-[#0b2a5e] text-white p-5 md:p-12 lg:p-14">
          <div className="absolute -left-24 -bottom-32 w-80 h-80 rounded-full bg-white/[0.04]" aria-hidden="true" />
          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Text */}
            <div className="lg:col-span-5">
              <h2 className="text-3xl md:text-[42px] font-semibold tracking-[-0.015em] leading-[1.1]">
                New Property Launches in Delhi
              </h2>
              <p className="mt-5 text-blue-50/80 leading-relaxed">
                See the latest projects and builder floors shared by KPD, your
                property dealer in Delhi for new and resale options.
              </p>
              <p className="mt-3 text-blue-50/80 leading-relaxed">
                New options change quickly, so ask us for the current status
                before you book.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href="tel:+919212717362"
                  className="inline-flex items-center justify-center gap-2 bg-white text-[#0b2a5e] font-semibold px-6 py-3.5 rounded-full hover:bg-blue-50 transition"
                >
                  <FaPhoneAlt size={14} /> Call Now
                </a>
                <button
                  type="button"
                  onClick={onEnquire}
                  className="group inline-flex items-center justify-center gap-2 font-semibold px-6 py-3.5 rounded-full ring-1 ring-white/35 hover:bg-white/10 transition"
                >
                  Fill the Enquiry Form
                  <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </div>

            {/* Listings */}
            <div className="lg:col-span-7">
              {items === null ? (
                <ul className="space-y-3" aria-busy="true">
                  {[0, 1, 2].map((i) => (
                    <li key={i} className="h-[104px] rounded-2xl bg-white/[0.07] animate-pulse" />
                  ))}
                </ul>
              ) : items.length > 0 ? (
                <ul className="space-y-3">
                  {items.map((p) => (
                    <li key={p._id}>
                      <Link
                        href="/buy-properties"
                        className="group grid grid-cols-[96px_1fr_auto] md:grid-cols-[132px_1fr_auto] items-center gap-4 md:gap-5 rounded-2xl bg-white/[0.07] p-2.5 pr-4 md:pr-6 transition-colors hover:bg-white/[0.13]"
                      >
                        <div className="h-[84px] md:h-[88px] overflow-hidden rounded-xl bg-white/10">
                          {p.images?.[0] && (
                            // eslint-disable-next-line @next/next/no-img-element
                            <img
                              src={p.images[0]}
                              alt={p.title}
                              loading="lazy"
                              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />
                          )}
                        </div>
                        <div className="min-w-0">
                          <h3 className="font-semibold line-clamp-1">{p.title}</h3>
                          <p className="mt-1 flex items-center gap-1.5 text-sm text-blue-100/70 truncate">
                            {p.location && <MapPin size={13} className="flex-none" />}
                            {[p.location, p.type].filter(Boolean).join(" · ")}
                          </p>
                          <p className="mt-1.5 text-sm font-semibold">{formatPrice(p.price)}</p>
                        </div>
                        <span className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center transition-colors group-hover:bg-white group-hover:text-[#0b2a5e]">
                          <ArrowUpRight size={16} />
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="rounded-2xl bg-white/[0.07] p-7 text-lg leading-relaxed text-blue-50/90">
                  Our newest launches are shared on call first. Tell us your
                  budget and preferred area, and we will send you the current
                  list.
                </div>
              )}
              <Link
                href="/buy-properties"
                className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-blue-100 hover:text-white"
              >
                See all listings
                <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
