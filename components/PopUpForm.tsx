"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, Check } from "lucide-react";
import ContactForm from "./ContactForm";
import sideImage from "../assets/J-3-10_Elevation_View_2nd_Option (1).jpg";

interface PopupFormProps {
  onClose: () => void;
}

const points = ["24+ years in Delhi & Gurgaon", "2,000+ happy clients", "Homes, plots, shops and offices"];

/** Enquiry popup: same form and OTP flow as the Contact page. */
export default function PopupFormModern({ onClose }: PopupFormProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  // Only autofocus the first field where it won't open an on-screen keyboard
  const [wide] = useState(() => typeof window !== "undefined" && window.matchMedia("(min-width: 768px)").matches);
  const returnFocus = useRef<HTMLElement | null>(null);
  // Parents pass a new onClose each render; keep the latest without re-running the effect
  const closeRef = useRef(onClose);
  useEffect(() => {
    closeRef.current = onClose;
  }, [onClose]);

  // Escape to close, lock page scroll, return focus to the trigger
  useEffect(() => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    // On phones, focus the dialog itself so the keyboard does not pop up uninvited
    if (!window.matchMedia("(min-width: 768px)").matches) dialogRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeRef.current();
      // keep Tab inside the dialog
      if (e.key === "Tab" && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
      returnFocus.current?.focus?.();
    };
  }, []);

  return (
    <div
      className="fixed inset-0 z-[10000] flex items-end sm:items-center justify-center bg-[#06173a]/60 sm:p-6 animate-[fadeIn_200ms_ease-out]"
      onClick={onClose}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-title"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className="relative outline-none w-full sm:max-w-[880px] max-h-[92dvh] overflow-y-auto scrollbar-hide overscroll-contain rounded-t-[28px] sm:rounded-[28px] bg-white shadow-[0_32px_80px_-24px_rgba(6,23,58,0.55)] grid grid-cols-1 md:grid-cols-[0.85fr_1.15fr]"
      >
        {/* Left: brand panel (tablet and up) */}
        <div className="relative hidden md:flex flex-col justify-end overflow-hidden bg-[#0b2a5e] p-7 text-white">
          <Image
            src={sideImage}
            alt=""
            fill
            sizes="400px"
            className="object-cover object-[50%_25%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b2a5e] via-[#0b2a5e]/70 to-[#0b2a5e]/0" />
          <div className="relative">
            <p className="text-2xl leading-snug font-[family-name:var(--font-noto-serif)]">
              Your trusted property dealer in Delhi
            </p>
            <ul className="mt-5 space-y-2.5 text-sm text-blue-50/90">
              {points.map((p) => (
                <li key={p} className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-white/15 flex items-center justify-center flex-none" aria-hidden="true">
                    <Check size={12} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Right: form */}
        <div className="relative p-6 pt-7 sm:p-7 md:p-8">
          <span className="sm:hidden absolute top-2.5 left-1/2 -translate-x-1/2 h-1 w-10 rounded-full bg-gray-200" aria-hidden="true" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close enquiry form"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#f4f6fa] text-gray-700 flex items-center justify-center hover:bg-[#eef3fb] hover:text-[#0b2a5e] transition"
          >
            <X size={18} />
          </button>

          <h2 id="enquiry-title" className="pr-12 text-[24px] md:text-[28px] tracking-[-0.015em] leading-[1.1] text-gray-900">
            Get Expert Property Guidance
          </h2>
          <p className="mt-1.5 mb-5 text-[15px] text-gray-600">
            Share your details and our team will call you back with suitable options.
          </p>

          <ContactForm compact autoFocus={wide} onDone={() => setTimeout(onClose, 2500)} />
        </div>
      </div>
    </div>
  );
}
