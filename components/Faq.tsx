"use client";
import { useEffect, useState } from "react";
import { Plus, ChevronDown } from "lucide-react";
import { FaPhoneAlt, FaWhatsapp } from "react-icons/fa";
import { faqs } from "./faqData";
import { WHATSAPP_URL } from "./whatsapp";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  // Open the first answer on larger screens; on phones keep all closed so the
  // section fits in one screen.
  useEffect(() => {
    if (window.matchMedia("(min-width: 768px)").matches) setOpenIndex(0);
  }, []);
  const [showAll, setShowAll] = useState(false);
  const INITIAL = 4;
  const visible = showAll ? faqs : faqs.slice(0, INITIAL);

  return (
    <section className="py-10 md:py-14 bg-white">
      <div className="w-11/12 max-w-[88rem] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-14">
        {/* Left — heading + contact card */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <h2 className="text-3xl md:text-[42px] font-semibold tracking-[-0.015em] leading-[1.1] text-gray-900">
              Frequently Asked Questions
            </h2>
            <p className="text-gray-600 leading-relaxed mt-3 md:mt-5 max-w-md">
              Straight answers to what buyers, sellers and plot owners ask us
              most. Can&apos;t find yours? Talk to our team directly.
            </p>

            <div className="hidden md:block mt-8 rounded-[24px] bg-[#0b2a5e] text-white p-7 relative overflow-hidden">
              <div className="absolute -right-10 -top-10 w-40 h-40 rounded-full bg-white/10" aria-hidden="true" />
              <p className="text-lg font-semibold relative">Still have a question?</p>
              <p className="text-white/80 mt-1 text-sm relative">
                Monday to Saturday, 10:00 am to 7:45 pm
              </p>
              <div className="mt-5 flex flex-wrap gap-3 relative">
                <a
                  href="tel:+919212717362"
                  className="inline-flex items-center gap-2 bg-white text-[#0b2a5e] font-semibold px-5 py-2.5 rounded-full hover:bg-blue-50 transition"
                >
                  <FaPhoneAlt size={14} /> Call Now
                </a>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-white/15 text-white font-semibold px-5 py-2.5 rounded-full hover:bg-white/25 transition"
                >
                  <FaWhatsapp size={16} /> WhatsApp Us
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right — accordion */}
        <div className="lg:col-span-7 space-y-2.5">
          {visible.map((item, index) => {
            const open = openIndex === index;
            return (
              <div
                key={item.q}
                className={`${!showAll && index >= 3 ? "hidden md:block " : ""}rounded-2xl transition-colors duration-300 ${
                  open ? "bg-[#f4f6fa]" : "bg-white ring-1 ring-gray-100 hover:bg-gray-50"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenIndex(open ? null : index)}
                    aria-expanded={open}
                    aria-controls={`faq-panel-${index}`}
                    id={`faq-button-${index}`}
                    className="w-full flex justify-between items-center gap-4 px-5 py-3.5 md:px-6 text-left"
                  >
                    <span
                      className={`text-base md:text-lg font-semibold transition-colors ${
                        open ? "text-gray-900" : "text-gray-800"
                      }`}
                    >
                      {item.q}
                    </span>
                    <span
                      className={`flex-none w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                        open
                          ? "bg-[#0b2a5e] text-white rotate-45"
                          : "bg-[#f4f6fa] text-[#0b2a5e]"
                      }`}
                    >
                      <Plus size={18} />
                    </span>
                  </button>
                </h3>

                <div
                  id={`faq-panel-${index}`}
                  role="region"
                  aria-labelledby={`faq-button-${index}`}
                  className={`grid transition-[grid-template-rows] duration-300 ease-out ${
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="text-gray-600 leading-relaxed px-5 md:px-6 pb-5 pr-14">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

          {faqs.length > INITIAL && (
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
              className="w-full flex items-center justify-center gap-2 rounded-full ring-1 ring-gray-200 py-3.5 font-semibold text-gray-900 hover:bg-gray-50 transition-colors"
            >
              {showAll ? "Show fewer questions" : `Show all ${faqs.length} questions`}
              <ChevronDown size={18} className={`transition-transform ${showAll ? "rotate-180" : ""}`} />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
