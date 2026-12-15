"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, Quote } from "lucide-react";

// Existing testimonials from the site. The content brief asks for genuine
// client reviews with locality: replace these with verified ones.
const testimonials = [
  {
    name: "Pulkit",
    message:
      "Khalsa Property Dealers helped me find the right residential property after months of searching. Truly the best property dealer in Delhi when it comes to genuine listings and honest advice.",
  },
  {
    name: "Kirti Bedi",
    message:
      "I had been looking for reliable property dealers in Delhi to purchase a family home, and their team guided me perfectly. Very professional and patient throughout the entire process.",
  },
  {
    name: "Saurav Sharma",
    message:
      "One of the most trustworthy real estate dealers in Delhi. They showed only verified homes and made sure I understood all the details before finalizing anything.",
  },
  {
    name: "Anita Desai",
    message:
      "Their team acted as a genuine real estate consultant in Delhi and helped me choose the right builder floor. I really appreciate their transparent approach.",
  },
  {
    name: "Rahul Verma",
    message:
      "Khalsa Property Dealers is definitely the best property dealer in Delhi. They helped me buy my first home and made the entire experience easy and comfortable.",
  },
  {
    name: "Priya Kapoor",
    message:
      "I contacted several property dealers in Delhi, but none were as helpful as Khalsa Property Dealers. They understood exactly what I needed and suggested the perfect residential options.",
  },
  {
    name: "Raj Singh",
    message:
      "What I liked most is that they worked like a dedicated real estate consultant in Delhi. They guided me on area advantages, pricing, and future value without any pressure.",
  },
  {
    name: "Neha Gupta",
    message:
      "Highly recommended for anyone buying a home. These are truly reliable real estate dealers in Delhi who focus on customer needs rather than just closing a deal.",
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase();

const DURATION = 5000; // ms per review

export default function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLSpanElement>(null);
  const elapsed = useRef(0);
  const n = testimonials.length;
  const go = (d: number) => {
    elapsed.current = 0;
    setI((v) => (v + d + n) % n);
  };
  const jump = (idx: number) => {
    elapsed.current = 0;
    setI(idx);
  };

  // Only play while the section is on screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Autoplay: advance every DURATION ms, fill the active dot as a timer,
  // hold while hovered, and keep the time already spent when resuming.
  useEffect(() => {
    if (paused || !visible) return;
    let last = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      elapsed.current += now - last;
      last = now;
      if (elapsed.current >= DURATION) {
        elapsed.current = 0;
        setI((v) => (v + 1) % n);
      }
      if (barRef.current) barRef.current.style.width = `${(elapsed.current / DURATION) * 100}%`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused, visible, n]);

  const t = testimonials[i];

  return (
    <section ref={sectionRef} className="py-12 md:py-16 bg-white">
      <div className="w-11/12 max-w-[88rem] mx-auto rounded-[28px] md:rounded-[36px] bg-[#f4f6fa] p-6 md:p-12 lg:p-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left */}
          <div className="lg:col-span-5">
            <h2 className="text-3xl md:text-[42px] font-semibold tracking-[-0.015em] leading-[1.1] text-gray-900">
              What Our Clients Say
            </h2>
            <p className="mt-4 text-gray-600 leading-relaxed max-w-md">
              Read what buyers, sellers and investors say about working with
              their property dealer in Delhi.
            </p>

            <div className="mt-6 md:mt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous review"
                className="w-12 h-12 rounded-full bg-white text-gray-900 flex items-center justify-center ring-1 ring-gray-200 hover:bg-[#0b2a5e] hover:text-white hover:ring-[#0b2a5e] transition"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next review"
                className="w-12 h-12 rounded-full bg-[#0b2a5e] text-white flex items-center justify-center hover:bg-[var(--primary-color)] transition"
              >
                <ArrowRight size={18} />
              </button>
              <p className="ml-2 text-sm text-gray-500 tabular-nums" aria-live="polite">
                {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
              </p>
            </div>
          </div>

          {/* Right — quote card */}
          <figure
            className="lg:col-span-7 rounded-[24px] bg-white p-6 md:p-10 min-h-[260px] md:min-h-[290px] flex flex-col"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <Quote size={36} className="text-[var(--primary-color)] opacity-20" aria-hidden="true" />
            <blockquote
              key={i}
              className="mt-3 text-lg md:text-2xl font-medium leading-snug text-gray-900 animate-[fadeIn_500ms_ease-out]"
            >
              “{t.message}”
            </blockquote>
            <figcaption className="mt-auto pt-8 flex items-center gap-3">
              <span className="w-11 h-11 rounded-full bg-[#0b2a5e] text-white flex items-center justify-center text-sm font-semibold">
                {initials(t.name)}
              </span>
              <span className="font-semibold text-gray-900">{t.name}</span>
            </figcaption>
          </figure>
        </div>

        {/* Progress dots */}
        <div className="mt-6 md:mt-8 flex justify-center lg:justify-end gap-2">
          {testimonials.map((r, idx) => (
            <button
              key={r.name}
              type="button"
              onClick={() => jump(idx)}
              aria-label={`Show review ${idx + 1}`}
              aria-current={idx === i ? "true" : undefined}
              className={`relative h-2 overflow-hidden rounded-full transition-all duration-300 ${
                idx === i ? "w-10 bg-[#0b2a5e]/20" : "w-2 bg-gray-300 hover:bg-gray-400"
              }`}
            >
              {idx === i && (
                <span ref={barRef} className="absolute inset-y-0 left-0 w-0 rounded-full bg-[#0b2a5e]" />
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
